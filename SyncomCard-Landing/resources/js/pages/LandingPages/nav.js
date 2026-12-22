import { ref } from 'vue'

const pagePaths = {
  '/': 'product',
  '/pricing': 'pricing',
  '/journal': 'journal',
  '/about': 'about',
  '/contact': 'contact',
}

const applicationUrl = (import.meta.env.VITE_APP_URL || '').replace(/\/+$/, '')

export const currentPage = ref(pagePaths[window.location.pathname] ?? 'product')

export function applicationPath(path) {
  return applicationUrl ? `${applicationUrl}${path}` : path
}

export function navigate(path) {
  if (!pagePaths[path]) {
    window.location.assign(applicationPath(path))
    return
  }

  if (window.location.pathname !== path) {
    window.history.pushState({}, '', path)
  }

  currentPage.value = pagePaths[path]
  window.scrollTo(0, 0)
}

window.addEventListener('popstate', () => {
  currentPage.value = pagePaths[window.location.pathname] ?? 'product'
})

