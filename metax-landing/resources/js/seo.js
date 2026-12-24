// Per-page SEO: title, meta description, canonical URL, Open Graph / Twitter tags and JSON-LD.
// Used at runtime (App.vue) and by scripts/prerender.mjs, which snapshots every route into static HTML.
import { LEGAL_PAGES } from '@/components/legal/legalPages.js'
import { journalPostBySlug, journalPosts } from '@/components/journal/posts.js'

export const SITE_URL = 'https://metaxpayments.com'
export const SITE_NAME = 'Metax Payments'
const OG_IMAGE = `${SITE_URL}/og-image.png`

const PAGES = {
  product: {
    path: '/',
    title: 'Metax Payments | Business & Personal Accounts in GBP, EUR, USD and AED',
    description:
      'Open an online business account in 24 hours. Hold, send and receive GBP, EUR, USD and AED with Faster Payments, SEPA Instant, ACH, Fedwire and SWIFT.',
  },
  pricing: {
    path: '/pricing',
    title: 'Pricing | Metax Payments',
    description:
      'Simple, transparent pricing. Personal accounts are free forever, and business pricing starts from £19, $19 or €19, or AED 59.',
  },
  journal: {
    path: '/journal',
    title: 'Journal | Metax Payments',
    description:
      'News, guides and insights from Metax Payments on business accounts, multi-currency payments, SEPA, SWIFT, mass payouts and digital finance.',
  },
  about: {
    path: '/about',
    title: 'About Us | Metax Payments',
    description:
      'Metax Payments delivers fast, secure and borderless payment solutions, backed by leading regulated payment institutions in the UK, Europe and the UAE.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Us | Metax Payments',
    description:
      'Talk to Metax Payments: 24/7 support on +1 (778) 745 3531, support@metaxpayments.com, WhatsApp in the UK, Europe, Middle East and North America.',
  },
  'not-found': {
    path: null,
    title: 'Page not found | Metax Payments',
    description: 'The page you are looking for does not exist or has moved.',
    noindex: true,
  },
}

const LEGAL_DESCRIPTIONS = {
  'legal-disclaimer': 'Legal disclaimer for the Metax Payments website and services.',
  'terms-and-conditions':
    'The agreements that apply when you send, hold or receive money with Metax Payments, including the personal and business payment services agreements.',
  'privacy-policy':
    'How Metax Payments collects, uses, shares and protects your personal information, and your privacy rights.',
  cookies: 'How Metax Payments uses cookies on its website and how you can manage them.',
}
for (const p of LEGAL_PAGES) {
  PAGES[p.key] = { path: p.path, title: `${p.title} | Metax Payments`, description: LEGAL_DESCRIPTIONS[p.key] }
}

const ORGANIZATION = {
  '@type': 'FinancialService',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: 'Metax Payments Ltd',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/metax-logo.png`,
  image: OG_IMAGE,
  email: 'support@metaxpayments.com',
  telephone: '+1-778-745-3531',
  description: PAGES.product.description,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Office #635, Suite 600, 777 Hornby Street',
    addressLocality: 'Vancouver',
    addressRegion: 'BC',
    postalCode: 'V6Z 1S4',
    addressCountry: 'CA',
  },
  areaServed: ['GB', 'EU', 'CA', 'US', 'AE'],
  sameAs: [
    'https://facebook.com/MetaXPayments',
    'https://twitter.com/MetaXPayments',
    'https://www.instagram.com/metaxpayments/',
    'https://www.linkedin.com/company/metaxpayments',
    'https://apps.apple.com/us/app/metax-payments/id6505099167',
    'https://play.google.com/store/apps/details?id=com.metaxpayments.bank',
  ],
}

const WEBSITE = { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: SITE_NAME, publisher: { '@id': ORGANIZATION['@id'] } }

const breadcrumb = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE_URL}${path}` })),
})

// "1 Mar 2025" -> "2025-03-01"
function isoDate(text) {
  const d = text ? new Date(`${text} UTC`) : null
  return d && !Number.isNaN(d.getTime()) ? d.toISOString().slice(0, 10) : null
}

// Keep article titles within what search results show (~65 characters).
const articleTitle = (t) => [`${t} | Metax Payments`, `${t} | Metax`, t].find((x) => x.length <= 65) || t

const clip = (s, n = 160) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`)

/** SEO data for a page key and path. */
export function seoFor(page, path) {
  if (page === 'journal-article') {
    const post = journalPostBySlug(path.replace(/^\/journal\//, ''))
    if (post) {
      const url = `${SITE_URL}/journal/${post.slug}`
      const published = isoDate(post.date)
      const description = clip(post.excerpt || PAGES.journal.description)
      return {
        title: articleTitle(post.title),
        description,
        canonical: url,
        type: 'article',
        image: post.photo ? { url: `${SITE_URL}${post.photo.src}`, width: 1200, height: 750, alt: post.photo.alt } : null,
        jsonLd: [
          {
            '@type': 'Article',
            headline: post.title,
            description,
            url,
            mainEntityOfPage: url,
            image: post.photo ? `${SITE_URL}${post.photo.src}` : OG_IMAGE,
            articleSection: post.category,
            ...(published ? { datePublished: published, dateModified: published } : {}),
            author: { '@id': ORGANIZATION['@id'] },
            publisher: { '@id': ORGANIZATION['@id'] },
          },
          breadcrumb([['Home', '/'], ['Journal', '/journal'], [post.title, `/journal/${post.slug}`]]),
        ],
      }
    }
    page = 'journal'
  }
  const meta = PAGES[page] || PAGES.product
  const canonical = meta.path ? `${SITE_URL}${meta.path === '/' ? '/' : meta.path}` : null
  const jsonLd = []
  if (page === 'product') jsonLd.push(ORGANIZATION, WEBSITE)
  else if (meta.path) {
    const name = meta.title.replace(/ \| Metax Payments$/, '')
    jsonLd.push(breadcrumb([['Home', '/'], [name, meta.path]]))
    if (page === 'about' || page === 'contact') jsonLd.push(ORGANIZATION)
  }
  return { title: meta.title, description: meta.description, canonical, type: 'website', noindex: !!meta.noindex, jsonLd }
}

/** Every indexable URL path (for the prerenderer and the sitemap). */
export function allRoutes() {
  return [
    ...Object.values(PAGES).map((p) => p.path).filter(Boolean),
    ...journalPosts.map((p) => `/journal/${p.slug}`),
  ]
}

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (content == null) return el?.remove()
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Apply SEO data to document.head. */
export function applySeo(page, path) {
  const s = seoFor(page, path)
  document.title = s.title
  setMeta('name', 'description', s.description)
  setMeta('name', 'robots', s.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')

  let link = document.head.querySelector('link[rel="canonical"]')
  if (s.canonical) {
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = s.canonical
  } else link?.remove()

  setMeta('property', 'og:site_name', SITE_NAME)
  setMeta('property', 'og:type', s.type)
  setMeta('property', 'og:title', s.title)
  setMeta('property', 'og:description', s.description)
  setMeta('property', 'og:url', s.canonical || `${SITE_URL}/`)
  const img = s.image || { url: OG_IMAGE, width: 1200, height: 630, alt: 'Metax Payments' }
  setMeta('property', 'og:image', img.url)
  setMeta('property', 'og:image:width', String(img.width))
  setMeta('property', 'og:image:height', String(img.height))
  setMeta('property', 'og:image:alt', img.alt)
  setMeta('property', 'og:locale', 'en_GB')
  setMeta('name', 'twitter:card', 'summary_large_image')
  setMeta('name', 'twitter:site', '@MetaXPayments')
  setMeta('name', 'twitter:title', s.title)
  setMeta('name', 'twitter:description', s.description)
  setMeta('name', 'twitter:image', img.url)

  let ld = document.head.querySelector('script#mx-jsonld')
  if (!ld) {
    ld = document.createElement('script')
    ld.type = 'application/ld+json'
    ld.id = 'mx-jsonld'
    document.head.appendChild(ld)
  }
  ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': s.jsonLd })
}
