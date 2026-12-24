// Post-build prerender: snapshots every route of dist/ into static HTML (for search engines, link previews and
// no-JS visitors) and writes sitemap.xml. Run after `vite build` (npm run build does both).
//
//   /                 -> dist/index.html
//   /pricing          -> dist/pricing.html          (.htaccess maps /pricing to pricing.html)
//   /journal/<slug>   -> dist/journal/<slug>.html
//   unknown paths     -> dist/404.html               (served with a real 404 status)
//
// Needs Google Chrome or Microsoft Edge installed (set CHROME_PATH to override).
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer as createViteServer } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// Route list and site URL straight from the app's own SEO module.
const vite = await createViteServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } })
const { allRoutes, SITE_URL } = await vite.ssrLoadModule('/resources/js/seo.js')
const routes = allRoutes()
await vite.close()

const chromePath = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((p) => p && fs.existsSync(p))
if (!chromePath) {
  console.warn('[prerender] Chrome/Edge not found: skipped (the site still works as a normal single-page app).')
  process.exit(0)
}

// Static server for dist/, with the untouched app shell for every non-file path.
const shell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const types = { '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.txt': 'text/plain' }
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  const file = path.join(dist, p)
  if (p !== '/' && file.startsWith(dist) && fs.existsSync(file) && fs.statSync(file).isFile()) {
    res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' })
    return fs.createReadStream(file).pipe(res)
  }
  res.writeHead(200, { 'content-type': 'text/html' })
  res.end(shell)
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const origin = `http://127.0.0.1:${server.address().port}`

// Headless Chrome over the DevTools protocol.
const port = 9300 + Math.floor(Math.random() * 600)
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'metax-prerender-'))
const chrome = spawn(chromePath, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--hide-scrollbars', '--no-first-run', 'about:blank'])
let tabs
for (let i = 0; i < 80 && !tabs; i++) {
  try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json() } catch { await sleep(250) }
}
const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl)
await new Promise((r) => ws.addEventListener('open', r))
let id = 0
const pending = new Map()
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data)
  if (pending.has(m.id)) { pending.get(m.id)(m.result ?? m.error); pending.delete(m.id) }
})
const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })) })
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }))?.result?.value
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
// Keep analytics out of the build: no hits from the prerender browser, and none of the scripts the Google tag
// injects at runtime end up baked into the static HTML (the page source keeps only its own <script> tag).
await send('Network.enable')
await send('Network.setBlockedURLs', { urls: ['*googletagmanager.com*', '*google-analytics.com*', '*analytics.google.com*', '*doubleclick.net*'] })

const SNAPSHOT = `(async () => {
  for (let i = 0; i < 200 && !document.querySelector('#app h1'); i++) await new Promise(r => setTimeout(r, 50))
  // Scroll through once so every entrance animation has played, then return to the top.
  for (let y = 0; y < document.documentElement.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 30)) }
  scrollTo(0, 0); await new Promise(r => setTimeout(r, 1200))
  document.documentElement.classList.remove('js')
  // the snapshot must start with the loading overlay visible (the live app fades it out after mount)
  const loader = document.getElementById('mx-loader')
  if (loader) {
    loader.classList.remove('is-done')
    loader.removeAttribute('aria-hidden')
  }
  // drop anything the Google tag injected (it is blocked above, this is a second guard)
  document.querySelectorAll('script[src*="googletagmanager.com"]').forEach((el) => { if (el.src.includes('&')) el.remove() })
  document.getElementById('app').setAttribute('data-prerendered', '')
  return '<!doctype html>\\n' + document.documentElement.outerHTML
})()`

const outFile = (route) => (route === '/' ? 'index.html' : `${route.slice(1)}.html`)
const pages = []
for (const route of [...routes, '/__not-found__']) {
  await send('Page.navigate', { url: origin + route })
  await sleep(600)
  const html = await evaluate(SNAPSHOT)
  if (!html || !html.includes('data-prerendered')) throw new Error(`[prerender] failed to render ${route}`)
  pages.push([route === '/__not-found__' ? '404.html' : outFile(route), html])
  console.log(`[prerender] ${route}`)
}
ws.close()
chrome.kill()
server.close()
// Chrome can hold its profile files for a moment after exit: retry, and never fail the build over cleanup.
await new Promise((r) => (chrome.exitCode !== null ? r() : chrome.once('exit', r)))
for (let i = 0; i < 10; i++) {
  try { fs.rmSync(profile, { recursive: true, force: true }); break } catch { await sleep(500) }
}

for (const [file, html] of pages) {
  const target = path.join(dist, file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, html)
}

const today = new Date().toISOString().slice(0, 10)
const priority = (r) => (r === '/' ? '1.0' : r.startsWith('/journal/') ? '0.6' : ['/pricing', '/contact', '/about'].includes(r) ? '0.8' : r === '/journal' ? '0.7' : '0.3')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${SITE_URL}${r}</loc><lastmod>${today}</lastmod><priority>${priority(r)}</priority></url>`).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
console.log(`[prerender] ${pages.length} pages and sitemap.xml (${routes.length} URLs) written`)
