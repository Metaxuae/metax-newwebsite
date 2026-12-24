<script setup>
// Template "Nav" component: floating, sticky (top 16px) glass bar.
// Desktop >= 1200: brand / links / Sign in + Open an account. Hovering (or focusing) "Product" opens a
// full-width product menu under the bar: six products that scroll to their home-page sections
// (data-anchor targets) and a photo preview that follows the hovered item.
// Tablet 810-1199: brand / Open an account + menu toggle. Phone <= 809: brand / menu toggle.
// Toggle opens the template's "Open" variant: bar shrinks to 56px, nav height springs open
// (spring bounce .2, duration .4), bars rotate into an X. Closing snaps shut (as the template does).
// The mobile menu lists the same six products under "Product".
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import MetaxLogo from './MetaxLogo.vue'
import { currentPage, navigate } from '@/pages/LandingPages/nav'
import { PORTAL_LOGIN, PORTAL_REGISTER } from '@/config/links'
import { animate, prefersReducedMotion } from '@/motion'

const links = [
  { path: '/', page: 'product', label: 'Product', mega: true },
  { path: '/pricing', page: 'pricing', label: 'Pricing' },
  { path: '/journal', page: 'journal', label: 'Journal' },
  { path: '/about', page: 'about', label: 'About' },
  { path: '/contact', page: 'contact', label: 'Contact' },
]

// Product menu: each item scrolls to its section on the home page.
const productItems = [
  {
    anchor: 'business',
    title: 'Business Accounts',
    desc: 'GBP, EUR, USD and AED accounts, open in 24 hours*.',
    icon: 'business',
    photo: '/menu/business.webp',
    lead: 'A business account in just 24 hours*.',
    text: 'Faster Payments, SEPA Instant, ACH, Fedwire and SWIFT from one platform.',
  },
  {
    anchor: 'personal',
    title: 'Personal Accounts',
    desc: '£0 monthly service fee, forever.',
    icon: 'personal',
    photo: '/menu/personal.webp',
    lead: 'Everyday payments, fully in your control.',
    text: 'Send and receive in seconds and track every balance in real time.',
  },
  {
    anchor: 'multi-currency',
    title: 'Multi-Currency',
    desc: 'Hold, convert and pay in four currencies.',
    icon: 'currency',
    photo: '/menu/multi-currency.webp',
    lead: 'One account for every currency you trade in.',
    text: 'GBP, EUR, USD and AED with transparent exchange rates.',
  },
  {
    anchor: 'mass-payouts',
    title: 'Mass Payouts',
    desc: 'Upload a CSV or Excel template, confirm with 2FA.',
    icon: 'payouts',
    photo: '/menu/mass-payouts.webp',
    lead: 'Upload one file. Pay everyone.',
    text: 'Payroll, vendors and partners in one run, released only after 2FA.',
  },
  {
    anchor: 'affiliates',
    title: 'Affiliates',
    desc: 'Refer businesses and clients, earn commission.',
    icon: 'affiliates',
    photo: '/menu/affiliates.webp',
    lead: 'Refer and earn with Metax.',
    text: 'Track referrals, commissions and performance in your affiliate dashboard.',
  },
  {
    anchor: 'debit-cards',
    title: 'Debit Cards',
    desc: 'Coming soon to Metax accounts.',
    icon: 'card',
    soon: true,
    lead: 'Metax debit cards are on the way.',
    text: 'Talk to our team and we will let you know when they launch.',
  },
]

const PRODUCT_ICONS = {
  business: '<path d="M3.75 20.25h16.5M5.25 20.25V5.25a1.5 1.5 0 0 1 1.5-1.5h6a1.5 1.5 0 0 1 1.5 1.5v15M14.25 9.75h3a1.5 1.5 0 0 1 1.5 1.5v9M8.25 7.5h3M8.25 11.25h3M8.25 15h3"/>',
  personal: '<circle cx="12" cy="8.25" r="3.75"/><path d="M4.5 20.25a7.5 7.5 0 0 1 15 0"/>',
  currency: '<path d="M7.5 7.5h12m0 0-3.75-3.75M19.5 7.5l-3.75 3.75M16.5 16.5h-12m0 0 3.75 3.75M4.5 16.5l3.75-3.75"/>',
  payouts: '<path d="M12 15V3.75M7.5 8.25 12 3.75l4.5 4.5"/><path d="M20.25 14.25v4.5a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5v-4.5"/>',
  affiliates: '<circle cx="7.5" cy="12" r="2.25"/><circle cx="16.5" cy="6" r="2.25"/><circle cx="16.5" cy="18" r="2.25"/><path d="m9.5 10.9 5-3.8M9.5 13.1l5 3.8"/>',
  card: '<rect x="2.25" y="5.25" width="19.5" height="13.5" rx="2.25"/><path d="M2.25 9.75h19.5M6 15h3"/>',
}

const SPRING = { type: 'spring', bounce: 0.2, duration: 0.4 }

const menuOpen = ref(false)
const navEl = ref(null)
const barTop = ref(null)
const barBottom = ref(null)
let heightAnim = null

function animateBars(open) {
  if (!barTop.value || !barBottom.value) return
  const opts = prefersReducedMotion() ? { duration: 0 } : SPRING
  animate(barTop.value, { y: open ? 4 : 0, rotate: open ? 45 : 0 }, opts)
  animate(barBottom.value, { y: open ? -4 : 0, rotate: open ? -45 : 0 }, opts)
}

async function openMenu() {
  const nav = navEl.value
  const from = nav ? nav.getBoundingClientRect().height : 0
  menuOpen.value = true
  animateBars(true)
  await nextTick()
  if (!nav || prefersReducedMotion()) return
  const to = nav.scrollHeight
  heightAnim?.stop()
  heightAnim = animate(nav, { height: [`${from}px`, `${to}px`] }, SPRING)
  heightAnim.then(() => {
    if (menuOpen.value) nav.style.height = ''
  })
}

function closeMenu() {
  if (!menuOpen.value) return
  heightAnim?.stop()
  if (navEl.value) navEl.value.style.height = ''
  menuOpen.value = false
  animateBars(false)
}

function toggleMenu() {
  if (menuOpen.value) closeMenu()
  else openMenu()
}

// ---- desktop product menu ----
const megaOpen = ref(false)
const activeItem = ref(0)
const productEl = ref(null)
const megaPanel = ref(null)
const megaSeen = ref(false) // preview photos load on first open only
let megaTimer = null

function openMega() {
  clearTimeout(megaTimer)
  megaSeen.value = true
  megaOpen.value = true
}
function closeMegaSoon() {
  clearTimeout(megaTimer)
  megaTimer = setTimeout(() => (megaOpen.value = false), 160)
}
function closeMega() {
  clearTimeout(megaTimer)
  megaOpen.value = false
}
function onProductFocusOut(e) {
  const to = e.relatedTarget
  if (!productEl.value?.contains(to) && !megaPanel.value?.contains(to)) closeMegaSoon()
}

function go(path) {
  closeMenu()
  closeMega()
  navigate(path)
}
function goProduct(item) {
  go(`/#${item.anchor}`)
}

function onKey(e) {
  if (e.key === 'Escape') {
    closeMenu()
    closeMega()
  }
}

let mq = null
const onMq = (e) => {
  if (e.matches) closeMenu()
  else closeMega()
}

onMounted(() => {
  mq = window.matchMedia('(min-width: 1200px)')
  mq.addEventListener('change', onMq)
  window.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  mq?.removeEventListener('change', onMq)
  window.removeEventListener('keydown', onKey)
  heightAnim?.stop()
  clearTimeout(megaTimer)
})

watch(currentPage, () => {
  closeMenu()
  closeMega()
})
</script>

<template>
  <div class="mx-navwrap">
    <nav ref="navEl" class="mx-nav" :class="{ 'is-open': menuOpen, 'is-mega': megaOpen }" aria-label="Main navigation">
      <div class="mx-nav__bar">
        <a class="mx-nav__brand" href="/" aria-label="Metax Payments home" @click.prevent="go('/')">
          <MetaxLogo />
        </a>

        <div class="mx-nav__links">
          <template v-for="link in links" :key="link.path">
            <span
              v-if="link.mega"
              :ref="(el) => (productEl = el)"
              class="mx-nav__item mx-nav__item--mega"
              @mouseenter="openMega"
              @mouseleave="closeMegaSoon"
              @focusin="openMega"
              @focusout="onProductFocusOut"
            >
              <a
                class="mx-nav__link"
                :class="{ 'is-active': currentPage === link.page, 'is-hover': megaOpen }"
                :href="link.path"
                :aria-current="currentPage === link.page ? 'page' : undefined"
                aria-haspopup="true"
                :aria-expanded="megaOpen"
                aria-controls="mx-mega"
                @click.prevent="go(link.path)"
              >{{ link.label }}<svg class="mx-nav__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6.75 9.75 5.25 5.25 5.25-5.25" /></svg></a>
            </span>
            <span v-else class="mx-nav__item">
              <a
                class="mx-nav__link"
                :class="{ 'is-active': currentPage === link.page }"
                :href="link.path"
                :aria-current="currentPage === link.page ? 'page' : undefined"
                @click.prevent="go(link.path)"
              >{{ link.label }}</a>
            </span>
          </template>
        </div>

        <div class="mx-nav__actions">
          <a class="mx-nav__ghost" :href="PORTAL_LOGIN">Sign in</a>
          <a class="mx-nav__cta" :href="PORTAL_REGISTER">
            <span>Open an account</span>
            <span class="mx-nav__cta-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3.75 12h9.75" />
                <path d="M13.5 5.25 20.25 12 13.5 18.75Z" />
              </svg>
            </span>
          </a>
          <button
            class="mx-nav__toggle"
            type="button"
            :aria-expanded="menuOpen"
            aria-controls="mx-nav-menu"
            :aria-label="menuOpen ? 'Close navigation' : 'Open navigation'"
            @click="toggleMenu"
          >
            <span ref="barTop" class="mx-nav__bar-line mx-nav__bar-line--top"></span>
            <span ref="barBottom" class="mx-nav__bar-line mx-nav__bar-line--bottom"></span>
          </button>
        </div>
      </div>

      <div v-if="menuOpen" id="mx-nav-menu" class="mx-nav__menu">
        <template v-for="link in links" :key="link.path">
          <a
            class="mx-nav__menu-link"
            :href="link.path"
            :aria-current="currentPage === link.page ? 'page' : undefined"
            @click.prevent="go(link.path)"
          >{{ link.label }}</a>
          <div v-if="link.mega" class="mx-nav__menu-products">
            <a
              v-for="item in productItems"
              :key="item.anchor"
              class="mx-nav__menu-product"
              :href="`/#${item.anchor}`"
              @click.prevent="goProduct(item)"
            >
              <span class="mx-mega__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" v-html="PRODUCT_ICONS[item.icon]"></svg>
              </span>
              <span class="mx-nav__menu-product-title">{{ item.title }}</span>
              <span v-if="item.soon" class="mx-mega__soon">Soon</span>
            </a>
          </div>
        </template>
        <a class="mx-nav__menu-link mx-nav__menu-link--small" :href="PORTAL_LOGIN">Sign in</a>
        <div class="mx-nav__menu-cta">
          <a class="mx-nav__block" :href="PORTAL_REGISTER">
            <span>Open an account</span>
            <span class="mx-nav__block-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3.75 12h9.75" />
                <path d="M13.5 5.25 20.25 12 13.5 18.75Z" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </nav>

    <!-- Desktop product menu: full width of the nav bar, opens under it -->
    <Transition name="mx-mega">
      <div
        v-show="megaOpen"
        id="mx-mega"
        ref="megaPanel"
        class="mx-mega"
        @mouseenter="openMega"
        @mouseleave="closeMegaSoon"
        @focusin="openMega"
        @focusout="onProductFocusOut"
      >
        <div class="mx-mega__panel">
          <div class="mx-mega__main">
            <p class="mx-mega__eyebrow">Products</p>
            <div class="mx-mega__grid">
              <a
                v-for="(item, i) in productItems"
                :key="item.anchor"
                class="mx-mega__item"
                :class="{ 'is-active': activeItem === i }"
                :style="{ '--i': i }"
                :href="`/#${item.anchor}`"
                @mouseenter="activeItem = i"
                @focus="activeItem = i"
                @click.prevent="goProduct(item)"
              >
                <span class="mx-mega__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" v-html="PRODUCT_ICONS[item.icon]"></svg>
                </span>
                <span class="mx-mega__text">
                  <span class="mx-mega__title">
                    {{ item.title }}
                    <span v-if="item.soon" class="mx-mega__soon">Soon</span>
                  </span>
                  <span class="mx-mega__desc">{{ item.desc }}</span>
                </span>
                <svg class="mx-mega__arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.25 12h13.5M12.75 6l6 6-6 6" /></svg>
              </a>
            </div>
            <div class="mx-mega__foot">
              <span>New to Metax? Business accounts can be ready in 24 hours*.</span>
              <a href="/pricing" @click.prevent="go('/pricing')">Compare Plans</a>
              <a href="/contact" @click.prevent="go('/contact')">Talk to Our Team</a>
            </div>
          </div>

          <a
            class="mx-mega__preview"
            :href="`/#${productItems[activeItem].anchor}`"
            tabindex="-1"
            aria-hidden="true"
            @click.prevent="goProduct(productItems[activeItem])"
          >
            <template v-for="(item, i) in productItems" :key="item.anchor">
              <img
                v-if="item.photo"
                class="mx-mega__photo"
                :class="{ 'is-on': activeItem === i }"
                :src="megaSeen ? item.photo : undefined"
                alt=""
                width="720"
                height="560"
                decoding="async"
              />
            </template>
            <div class="mx-mega__cardart" :class="{ 'is-on': productItems[activeItem].soon }">
              <div class="mx-mega__plastic">
                <span class="mx-mega__plastic-brand"><img src="/metax-mark-light.svg" alt="" width="20" height="20" />metax</span>
                <span class="mx-mega__plastic-chip"></span>
                <span class="mx-mega__plastic-foot">Debit</span>
              </div>
            </div>
            <div class="mx-mega__shade"></div>
            <Transition name="mx-mega-copy" mode="out-in">
              <div :key="activeItem" class="mx-mega__copy">
                <p class="mx-mega__copy-eyebrow">{{ productItems[activeItem].title }}</p>
                <p class="mx-mega__copy-title">{{ productItems[activeItem].lead }}</p>
                <p class="mx-mega__copy-text">{{ productItems[activeItem].text }}</p>
                <span class="mx-mega__copy-cta">
                  Explore
                  <svg viewBox="0 0 24 24"><path d="M5.25 12h13.5M12.75 6l6 6-6 6" /></svg>
                </span>
              </div>
            </Transition>
          </a>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.mx-navwrap {
  position: sticky;
  top: 16px;
  z-index: 50;
  display: flex;
  justify-content: center;
  width: 100%;
  margin-top: 16px;
  padding: 0 40px;
  box-sizing: border-box;
  font-family: var(--mx-font);
  font-feature-settings: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on;
  -webkit-font-smoothing: antialiased;
}

.mx-nav {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1200px;
  overflow: clip;
  border-radius: 30px;
  background-color: rgba(255, 255, 255, 0.82);
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
  box-shadow: 0 12px 40px -14px var(--mx-shadow-tint);
}
.mx-nav::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--mx-line);
  border-radius: inherit;
  pointer-events: none;
}
.mx-nav.is-open { border-radius: 28px; }

.mx-nav__bar {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  height: 60px;
  padding: 0 10px 0 20px;
  box-sizing: border-box;
}

.mx-nav__brand {
  display: flex;
  align-items: center;
  text-decoration: none;
}
.mx-nav__brand :deep(.brand-logo__wordmark) {
  height: 30px;
  width: auto;
}

/* ---- desktop links ---- */
.mx-nav__links {
  display: flex;
  align-items: center;
  gap: 4px;
}
.mx-nav__item {
  display: block;
  padding: 8px 14px;
  font-size: 14px;
  font-weight: 400;
  line-height: 19.6px;
  letter-spacing: -0.012em;
  white-space: pre;
}
.mx-nav__link {
  color: var(--mx-body);
  text-decoration: none;
  transition: color 0.24s var(--mx-ease);
}
.mx-nav__link:hover,
.mx-nav__link.is-hover { color: var(--mx-ink); }
.mx-nav__link.is-active {
  padding: 8px 14px;
  border-radius: 999px;
  background-color: var(--mx-surface);
  color: var(--mx-ink);
}
.mx-nav__item--mega .mx-nav__link { display: inline-flex; align-items: center; gap: 4px; }
.mx-nav__item--mega .mx-nav__link.is-active { padding: 8px 10px 8px 14px; }
.mx-nav__chev {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.3s var(--mx-ease);
}
.mx-nav__link.is-hover .mx-nav__chev { transform: rotate(180deg); }

/* ---- actions ---- */
.mx-nav__actions {
  display: flex;
  align-items: center;
  gap: 4px;
}
.mx-nav__ghost {
  display: flex;
  align-items: center;
  height: 40px;
  padding: 0 16px;
  border-radius: 999px;
  color: var(--mx-body);
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.01em;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.24s var(--mx-ease);
}
.mx-nav__ghost:hover { color: var(--mx-ink); }

.mx-nav__cta {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 40px;
  padding: 0 4px 0 20px;
  border-radius: 999px;
  background-color: var(--mx-brand);
  color: var(--mx-white);
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.01em;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.4s var(--mx-ease);
}
.mx-nav__cta:hover { background-color: var(--mx-brand-mid); }
.mx-nav__cta-icon,
.mx-nav__block-icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.18);
  transition: transform 0.24s var(--mx-ease);
}
.mx-nav__block-icon { width: 36px; height: 36px; }
.mx-nav__cta-icon svg,
.mx-nav__block-icon svg { width: 16px; height: 16px; }
.mx-nav__cta:hover .mx-nav__cta-icon,
.mx-nav__block:hover .mx-nav__block-icon { transform: rotate(-45deg); }

.mx-nav__toggle {
  position: relative;
  display: none;
  flex: none;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background-color: var(--mx-surface);
  cursor: pointer;
}
.mx-nav__bar-line {
  position: absolute;
  left: 12px;
  width: 16px;
  height: 2px;
  border-radius: 1px;
  background-color: var(--mx-ink);
}
.mx-nav__bar-line--top { top: 15px; }
.mx-nav__bar-line--bottom { top: 23px; }

/* ---- product menu (desktop) ---- */
.mx-mega {
  position: absolute;
  top: calc(100% + 10px);
  left: 40px;
  right: 40px;
  max-width: 1200px;
  margin: 0 auto;
  transform-origin: 50% 0;
}
/* hover bridge across the gap between the bar and the panel */
.mx-mega::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: -12px;
  height: 12px;
}
.mx-mega__panel {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 10px;
  padding: 10px;
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.94);
  -webkit-backdrop-filter: blur(20px);
  backdrop-filter: blur(20px);
  box-shadow: inset 0 0 0 1px var(--mx-line), 0 30px 80px -24px rgba(84, 42, 116, 0.35), 0 8px 24px -12px rgba(20, 18, 23, 0.12);
}
.mx-mega__main {
  display: flex;
  flex-direction: column;
  padding: 14px 10px 6px;
}
.mx-mega__eyebrow {
  margin: 0 0 8px 12px;
  color: var(--mx-muted);
  font-family: var(--mx-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.mx-mega__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
}
.mx-mega__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 40px 14px 12px;
  border-radius: 18px;
  color: inherit;
  text-decoration: none;
  transition: background-color 0.25s var(--mx-ease);
}
.mx-mega__item.is-active { background: var(--mx-offwhite); }
.mx-mega__item:focus-visible { outline: 2px solid var(--mx-brand); outline-offset: -2px; }
.mx-mega__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: linear-gradient(145deg, rgba(126, 72, 155, 0.14), rgba(84, 42, 116, 0.06));
  box-shadow: inset 0 0 0 1px rgba(84, 42, 116, 0.12);
  color: var(--mx-brand);
  transition: background 0.3s var(--mx-ease), color 0.3s var(--mx-ease), transform 0.3s var(--mx-ease), box-shadow 0.3s var(--mx-ease);
}
.mx-mega__icon svg {
  width: 21px;
  height: 21px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.mx-mega__item.is-active .mx-mega__icon {
  background: linear-gradient(145deg, #9b5fc0, #542a74);
  box-shadow: 0 8px 18px -8px rgba(84, 42, 116, 0.7);
  color: #fff;
  transform: translateY(-1px) rotate(-4deg);
}
.mx-mega__text { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.mx-mega__title {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--mx-ink);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.015em;
}
.mx-mega__desc {
  color: var(--mx-body);
  font-size: 13px;
  line-height: 1.4;
  letter-spacing: -0.01em;
}
.mx-mega__soon {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 7px;
  border-radius: 999px;
  background: #fdf0d2;
  color: #8a5a00;
  font-family: var(--mx-mono);
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.mx-mega__arrow {
  position: absolute;
  right: 14px;
  top: 50%;
  width: 16px;
  height: 16px;
  margin-top: -8px;
  fill: none;
  stroke: var(--mx-brand);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0;
  transform: translateX(-6px);
  transition: opacity 0.25s var(--mx-ease), transform 0.25s var(--mx-ease);
}
.mx-mega__item.is-active .mx-mega__arrow { opacity: 1; transform: none; }

.mx-mega__foot {
  display: flex;
  align-items: center;
  gap: 18px;
  margin: 10px 2px 0;
  padding: 14px 12px 6px;
  border-top: 1px solid var(--mx-line);
  color: var(--mx-body);
  font-size: 13px;
  letter-spacing: -0.01em;
}
.mx-mega__foot span { flex: 1 1 auto; }
.mx-mega__foot a {
  color: var(--mx-brand);
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}
.mx-mega__foot a:hover { text-decoration: underline; text-underline-offset: 3px; }

/* preview */
.mx-mega__preview {
  position: relative;
  display: block;
  min-height: 330px;
  overflow: clip;
  border-radius: 20px;
  background: #21102e;
  color: #fff;
  text-decoration: none;
  isolation: isolate;
}
.mx-mega__photo,
.mx-mega__cardart {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transform: scale(1.06);
  transition: opacity 0.5s var(--mx-ease), transform 0.9s var(--mx-ease);
}
.mx-mega__photo { object-fit: cover; }
.mx-mega__photo.is-on,
.mx-mega__cardart.is-on { opacity: 1; transform: none; }
.mx-mega__cardart {
  display: grid;
  place-items: center;
  padding-bottom: 170px;
  background: radial-gradient(90% 70% at 70% 20%, #5a2e7c 0%, #21102e 70%);
}
.mx-mega__plastic {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 190px;
  height: 120px;
  padding: 14px;
  box-sizing: border-box;
  border-radius: 14px;
  background:
    radial-gradient(90% 120% at 100% 0%, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0) 55%),
    linear-gradient(135deg, #9b5fc0 0%, #7e489b 45%, #542a74 100%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.18), 0 24px 40px -16px rgba(0, 0, 0, 0.7);
  transform: rotate(-8deg);
}
.mx-mega__plastic-brand { display: flex; align-items: center; gap: 5px; font-size: 14px; font-weight: 700; letter-spacing: -0.04em; }
.mx-mega__plastic-brand img { width: 18px; height: 18px; }
.mx-mega__plastic-chip {
  width: 28px;
  height: 21px;
  border-radius: 5px;
  background: linear-gradient(135deg, #f7d98b, #e2b453 50%, #f3d27a);
}
.mx-mega__plastic-foot { font-family: var(--mx-mono); font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; opacity: 0.85; }
.mx-mega__shade {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(180deg, rgba(23, 10, 33, 0) 30%, rgba(23, 10, 33, 0.55) 62%, rgba(23, 10, 33, 0.92) 100%);
}
.mx-mega__copy {
  position: absolute;
  left: 22px;
  right: 22px;
  bottom: 20px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}
.mx-mega__copy-eyebrow {
  margin: 0;
  color: rgba(241, 234, 246, 0.75);
  font-family: var(--mx-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.mx-mega__copy-title {
  margin: 0;
  font-size: 21px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.03em;
}
.mx-mega__copy-text {
  margin: 0;
  color: rgba(241, 234, 246, 0.8);
  font-size: 13px;
  line-height: 1.45;
}
.mx-mega__copy-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  height: 32px;
  padding: 0 14px;
  border-radius: 999px;
  background: #fff;
  color: var(--mx-brand);
  font-size: 13px;
  font-weight: 600;
}
.mx-mega__copy-cta svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.25s var(--mx-ease);
}
.mx-mega__preview:hover .mx-mega__copy-cta svg { transform: translateX(3px); }

/* open / close animation */
.mx-mega-enter-active { transition: opacity 0.28s var(--mx-ease), transform 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
.mx-mega-leave-active { transition: opacity 0.18s ease, transform 0.18s ease; }
.mx-mega-enter-from,
.mx-mega-leave-to { opacity: 0; transform: translateY(-10px) scale(0.985); }
.mx-mega-enter-active .mx-mega__item,
.mx-mega-enter-active .mx-mega__preview {
  animation: mx-mega-item 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(0.04s + var(--i, 0) * 0.035s);
}
.mx-mega-enter-active .mx-mega__preview { --i: 3; }
@keyframes mx-mega-item {
  from { opacity: 0; transform: translateY(8px); }
}
.mx-mega-copy-enter-active,
.mx-mega-copy-leave-active { transition: opacity 0.22s ease, transform 0.3s var(--mx-ease); }
.mx-mega-copy-enter-from { opacity: 0; transform: translateY(8px); }
.mx-mega-copy-leave-to { opacity: 0; transform: translateY(-4px); }

@media (prefers-reduced-motion: reduce) {
  .mx-mega-enter-active,
  .mx-mega-leave-active,
  .mx-mega-copy-enter-active,
  .mx-mega-copy-leave-active { transition: none; }
  .mx-mega-enter-active .mx-mega__item,
  .mx-mega-enter-active .mx-mega__preview { animation: none; }
  .mx-mega__photo, .mx-mega__cardart { transition: none; }
}

/* ---- open menu ---- */
.mx-nav__menu {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 16px 20px;
}
.mx-nav__menu-link {
  display: block;
  padding: 6px 0;
  color: var(--mx-ink);
  font-size: 32px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.04em;
  text-decoration: none;
  transition: color 0.24s var(--mx-ease);
}
.mx-nav__menu-link:hover { color: var(--mx-brand); }
.mx-nav__menu-link--small {
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--mx-body);
}
.mx-nav__menu-products {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  margin: 2px 0 10px;
}
.mx-nav__menu-product {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  padding: 8px;
  border-radius: 14px;
  background: var(--mx-offwhite);
  color: var(--mx-ink);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.01em;
  text-decoration: none;
}
.mx-nav__menu-product .mx-mega__icon { width: 34px; height: 34px; border-radius: 10px; }
.mx-nav__menu-product .mx-mega__icon svg { width: 17px; height: 17px; }
.mx-nav__menu-product-title { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mx-nav__menu-product .mx-mega__soon { margin-left: auto; }
.mx-nav__menu-cta { padding-top: 16px; }
.mx-nav__block {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 48px;
  padding: 0 6px 0 24px;
  border-radius: 999px;
  background-color: var(--mx-brand);
  color: var(--mx-white);
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.01em;
  text-decoration: none;
  transition: background-color 0.4s var(--mx-ease);
}
.mx-nav__block:hover { background-color: var(--mx-brand-mid); }

/* ---- tablet ---- */
@media (max-width: 1199.98px) {
  .mx-navwrap { padding: 0 32px; }
  .mx-nav__links,
  .mx-nav__ghost,
  .mx-mega { display: none !important; }
  .mx-nav__toggle { display: block; }
  .mx-nav.is-open .mx-nav__bar { height: 56px; padding: 0 8px 0 16px; }
  .mx-nav.is-open .mx-nav__cta { display: none; }
}

/* ---- phone ---- */
@media (max-width: 809.98px) {
  .mx-navwrap { padding: 0 20px; }
  .mx-nav__bar { height: 56px; padding: 0 8px 0 16px; }
  .mx-nav__cta { display: none; }
  .mx-nav__menu-products { grid-template-columns: 1fr; gap: 6px; }
  .mx-nav__menu-product { font-size: 15px; gap: 12px; padding: 8px 12px 8px 8px; }
  .mx-nav__menu-product-title { white-space: normal; overflow: visible; }
}
</style>
