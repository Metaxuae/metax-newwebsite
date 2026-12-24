import { ref } from 'vue'
import { journalPostBySlug } from '@/components/journal/posts.js'

const pagePaths = {
  '/': 'product',
  '/pricing': 'pricing',
  '/journal': 'journal',
  '/about': 'about',
  '/contact': 'contact',
  '/legal-disclaimer': 'legal-disclaimer',
  '/terms-and-conditions': 'terms-and-conditions',
  '/privacy-policy': 'privacy-policy',
  '/cookies': 'cookies',
}

const JOURNAL_PREFIX = '/journal/'

const applicationUrl = (import.meta.env.VITE_APP_URL || '').replace(/\/+$/, '')

// Path without query/hash and without a trailing slash ("/journal/x/" -> "/journal/x").
const cleanPath = (path) => {
  const p = String(path).split(/[?#]/)[0] || '/'
  return p.length > 1 ? p.replace(/\/+$/, '') || '/' : p
}

// Page key for a path: the fixed pages, plus 'journal-article' for /journal/<slug> of a known post.
export function pageForPath(path) {
  const p = cleanPath(path)
  if (pagePaths[p]) return pagePaths[p]
  if (p.startsWith(JOURNAL_PREFIX) && journalPostBySlug(p.slice(JOURNAL_PREFIX.length))) return 'journal-article'
  return null
}

export const currentPath = ref(cleanPath(window.location.pathname))
export const currentPage = ref(pageForPath(window.location.pathname) ?? 'not-found')

// Set by app.js: resolves once a page's code is loaded (showing the loading overlay meanwhile), so a page
// switch never renders the header and footer around an empty page.
let prepare = () => Promise.resolve()
export function setPagePreparer(fn) {
  prepare = fn
}
// Only the latest navigation wins if the visitor clicks again while a page is still loading.
let navSeq = 0

export function applicationPath(path) {
  return applicationUrl ? `${applicationUrl}${path}` : path
}

// In-page anchors: elements carry data-anchor="<name>" (a section may have one marker per layout,
// e.g. a desktop marker inside a pinned section and the stacked card on phones, so the first
// *visible* match wins). Offsets honour html { scroll-padding-top } so the sticky nav never covers it.
function findAnchor(name) {
  return [...document.querySelectorAll(`[data-anchor="${CSS.escape(name)}"]`)].find((el) => el.getClientRects().length)
}
// Layout position (offsetTop chain), so entrance animations (v-appear translates) don't skew it.
function anchorTop(el) {
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  let y = 0
  for (let n = el; n instanceof HTMLElement; n = n.offsetParent) y += n.offsetTop
  return Math.max(0, y - pad)
}

export function scrollToAnchor(name, smooth = true) {
  if (!name) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let tries = 0
  const run = () => {
    const el = findAnchor(name)
    if (!el) {
      if (tries++ < 90) requestAnimationFrame(run) // wait for a page that is still loading
      return
    }
    const animated = smooth && !reduce
    window.scrollTo({ top: anchorTop(el), behavior: animated ? 'smooth' : 'auto' })
    // Images loading above the target can move it during the scroll: correct once the scroll has ended
    // ('scrollend', with a timeout fallback for browsers without it), and once more a moment later.
    let done = false
    const settle = () => {
      if (done) return
      done = true
      window.removeEventListener('scrollend', settle)
      const fix = () => {
        const target = findAnchor(name)
        if (!target) return
        const top = anchorTop(target)
        if (Math.abs(top - window.scrollY) > 2) window.scrollTo({ top, behavior: 'auto' })
      }
      fix()
      setTimeout(fix, 400)
    }
    if (animated) {
      window.addEventListener('scrollend', settle)
      setTimeout(settle, 1800)
    } else {
      requestAnimationFrame(settle)
    }
  }
  run()
}

// navigate('/pricing'), navigate('/#mass-payouts') or navigate('/journal/x').
export function navigate(path) {
  const [rawBase, hash = ''] = String(path).split('#')
  const base = rawBase || window.location.pathname
  const page = pageForPath(base)
  if (!page) {
    window.location.assign(applicationPath(path))
    return
  }

  const seq = ++navSeq
  prepare(page).then(() => {
    if (seq === navSeq) go(page, base, hash)
  })
}

function go(page, base, hash) {
  const url = cleanPath(base) + (hash ? `#${hash}` : '')
  if (window.location.pathname + window.location.hash !== url) {
    window.history.pushState({}, '', url)
  }

  const samePage = currentPage.value === page && currentPath.value === cleanPath(base)
  currentPath.value = cleanPath(base)
  currentPage.value = page

  if (hash) {
    if (!samePage) window.scrollTo(0, 0)
    scrollToAnchor(hash, samePage)
  } else {
    window.scrollTo(0, 0)
  }
}

window.addEventListener('popstate', () => {
  const page = pageForPath(window.location.pathname) ?? 'not-found'
  const seq = ++navSeq
  prepare(page).then(() => {
    if (seq !== navSeq) return
    currentPath.value = cleanPath(window.location.pathname)
    currentPage.value = page
    if (window.location.hash) scrollToAnchor(window.location.hash.slice(1), false)
  })
})
