// Page components by page key. Home ships in the main bundle; every other page is its own chunk.
// loadPage() resolves a page's chunk ahead of time (app.js awaits the first page before mounting,
// so the header and footer never render around an empty page and then jump).
import { defineAsyncComponent, markRaw, shallowReactive } from 'vue'
import Home from '@/pages/LandingPages/Home.vue'
import { LEGAL_PAGES } from '@/components/legal/legalPages.js'

const loaders = {
  pricing: () => import('@/pages/LandingPages/Pricing.vue'),
  journal: () => import('@/pages/LandingPages/Journal.vue'),
  'journal-article': () => import('@/pages/LandingPages/JournalArticle.vue'),
  about: () => import('@/pages/LandingPages/About.vue'),
  contact: () => import('@/pages/LandingPages/Contact.vue'),
  'not-found': () => import('@/pages/LandingPages/NotFound.vue'),
  ...Object.fromEntries(LEGAL_PAGES.map((p) => [p.key, () => import('@/pages/LandingPages/Legal.vue')])),
}

const resolved = shallowReactive({ product: markRaw(Home) })
const asyncComponents = {}

export async function loadPage(page) {
  if (resolved[page] || !loaders[page]) return
  const mod = await loaders[page]()
  resolved[page] = markRaw(mod.default)
}

export const isPageLoaded = (page) => !!resolved[page] || !loaders[page]

// Fetch every page's code in the background (after the first page is up), so later clicks switch instantly.
export function preloadAllPages() {
  for (const page of Object.keys(loaders)) loadPage(page).catch(() => {})
}

export function pageComponent(page) {
  if (resolved[page]) return resolved[page]
  if (!loaders[page]) return resolved.product
  return (asyncComponents[page] ||= defineAsyncComponent(() => loaders[page]().then((m) => (resolved[page] = markRaw(m.default)))))
}
