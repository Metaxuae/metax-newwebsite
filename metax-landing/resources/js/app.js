import { createApp } from 'vue'
import App from './App.vue'
import { vAppear } from './motion/index.js'
import { isPageLoaded, loadPage, preloadAllPages } from './pages/pageRegistry.js'
import { currentPage, scrollToAnchor, setPagePreparer } from './pages/LandingPages/nav'
import '../css/reset.css'

const root = document.getElementById('app')
const loader = document.getElementById('mx-loader')
const showLoader = () => {
  if (!loader) return
  loader.classList.remove('is-done')
  loader.removeAttribute('aria-hidden')
}
const hideLoader = () => {
  if (!loader) return
  loader.classList.add('is-done')
  loader.setAttribute('aria-hidden', 'true')
}

// Page switches: if the next page's code is not loaded yet, show the Metax loader until it is, then switch.
setPagePreparer(async (page) => {
  if (isPageLoaded(page)) return
  showLoader()
  try {
    await loadPage(page)
  } catch {
    // network error: fall through, the page's async component retries on render
  }
  requestAnimationFrame(() => requestAnimationFrame(hideLoader))
})
// Load the current page's chunk first so the first render is complete (no layout shift).
loadPage(currentPage.value)
  .catch(() => {})
  .then(() => {
    createApp(App).directive('appear', vAppear).mount(root)
    // The static snapshot (scripts/prerender.mjs) is hidden while JS runs; the app has now replaced it.
    root.removeAttribute('data-prerendered')
    // Fade the loading overlay out on the next frame (after the first app paint). It stays in the DOM,
    // hidden, so the prerender snapshot can reset it for the next visitor (scripts/prerender.mjs).
    requestAnimationFrame(hideLoader)
    // Then fetch the other pages quietly, so most later clicks need no loader at all.
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1500))
    window.addEventListener('load', () => idle(preloadAllPages), { once: true })
    if (document.readyState === 'complete') idle(preloadAllPages)
    // Deep link to a section (e.g. /#mass-payouts from the Product menu on another page or a shared link).
    if (window.location.hash) scrollToAnchor(decodeURIComponent(window.location.hash.slice(1)), false)
  })
