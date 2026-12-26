<script setup>
// Template section "Team Deck" (1440: 3527px, 810: 2112px, 390: 2096px).
// Motion (from the template bundle, re-measured live):
// - Eyebrow: appear x -40 -> 0, opacity 0 -> 1, .7s [.23,1,.32,1], threshold .1. H2: word split (SplitWords).
// - Desktop (>= 1200px): the three cards are sticky (top 96 / 116 / 136px, height 76vh).
//   Card 1 scales 1 -> .94 and fades 1 -> .55 while the page scrolls across "Range 1"
//   (an invisible 650px marker at deck offset 424px); card 2 does the same across "Range 2"
//   (deck offset 1608px). Framer's onScrollTarget: progress runs from scrollY = rangeTop - 1
//   to rangeTop - 1 + rangeHeight, linear, clamped. Tablet/phone: no stacking, no scale.
// - Every card photo: y 55 -> -55 while its frame travels from the viewport bottom until its
//   bottom edge reaches the viewport bottom (onScrollTarget, threshold 1 = one viewport).
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SplitWords from '@/motion/SplitWords.vue'
import OnboardingTracker from './OnboardingTracker.vue'
import PhoneFeed from './PhoneFeed.vue'
import GlobalOffers from './GlobalOffers.vue'
import StoreButtons from './StoreButtons.vue'
import { navigate } from '@/pages/LandingPages/nav'
import { PORTAL_REGISTER } from '@/config/links'
import { prefersReducedMotion, scroll } from '@/motion/index.js'

const cards = [
  {
    key: 'business',
    anchor: 'business',
    overlay: 'onboarding',
    eyebrow: 'Business Accounts',
    title: 'A business account in just 24 hours*.',
    body: 'GBP, EUR and USD business accounts with Faster Payments, SEPA Instant, ACH, Fedwire and SWIFT. No excessive paperwork.',
    points: [
      'Faster Payments, Bacs, CHAPS, SEPA Instant, ACH and Fedwire',
      'Mass payouts by CSV or Excel upload, confirmed with 2FA',
      'Business pricing from £19, $19, €19 or AED 59*',
    ],
    cta: { label: 'Open a business account', href: PORTAL_REGISTER },
    photo: '/team-photo.webp',
    alt: 'A team collaborating around a table',
  },
  {
    key: 'personal',
    anchor: 'personal',
    overlay: 'phone',
    eyebrow: 'Personal Accounts',
    title: 'Everyday payments, fully in your control.',
    body: 'Send and receive money in seconds, track balances in real time and manage it all from web or mobile.',
    points: [
      'No monthly service fee and no hidden charges',
      'No minimum balance requirements',
      '100% digital sign-up, on iOS, Android and web',
    ],
    cta: { label: 'Open a personal account', href: PORTAL_REGISTER },
    stores: true,
    photo: '/founder-spend-photo.webp',
    alt: 'Two founders working together on a laptop in a cafe',
  },
  {
    key: 'global',
    overlay: 'offers',
    eyebrow: 'Global Payments',
    title: 'Global payments, one platform.',
    body: 'Collect, convert and pay out across borders.',
    stats: [
      { value: 180, suffix: '+', label: 'countries', note: 'Pay out worldwide by SWIFT' },
      { value: 40, suffix: '+', label: 'currencies', note: 'GBP, EUR, USD and AED now. More coming soon.' },
    ],
    cta: { label: 'Open an account', href: PORTAL_REGISTER },
    talk: { label: 'Talk to our team', href: '/contact#contact-form' },
    footnote: 'Powered by a network of regulated payment partners. Availability depends on your country, business type and approval.',
  },
]

const cardEls = ref([])
const frameEls = ref([])
const photoEls = ref([])
const range1 = ref(null)
const range2 = ref(null)
let stopScroll = null

// Framer onScrollTarget helpers (page offset via offsetTop chain, like the template runtime).
const pageTop = (el) => {
  let n = 0
  for (let r = el; r instanceof HTMLElement; r = r.offsetParent) n += r.offsetTop
  return n
}
const progress = (el, threshold) => {
  const c = pageTop(el) - 1 - threshold
  const a = Math.max(c, 0)
  const b = Math.max(c + el.clientHeight, 0)
  const y = window.scrollY
  if (b <= a) return y >= b ? 1 : 0
  return Math.min(1, Math.max(0, (y - a) / (b - a)))
}

function update() {
  const vh = window.innerHeight
  const desktop = window.matchMedia('(min-width: 1200px)').matches
  const ranges = [range1.value, range2.value]
  cardEls.value.forEach((card, i) => {
    if (!card) return
    if (i < 2 && desktop && ranges[i]) {
      const p = progress(ranges[i], 0)
      card.style.transform = p > 0 ? `scale(${1 - 0.06 * p})` : 'none'
      card.style.opacity = String(1 - 0.45 * p)
    } else {
      card.style.transform = 'none'
      card.style.opacity = '1'
    }
  })
  frameEls.value.forEach((frame, i) => {
    const photo = photoEls.value[i]
    if (!frame || !photo) return
    const p = progress(frame, vh)
    photo.style.transform = `translateY(${55 - 110 * p}px)`
  })
}

onMounted(() => {
  if (prefersReducedMotion()) return
  update()
  stopScroll = scroll(() => update())
})

onBeforeUnmount(() => stopScroll?.())

// Global card counters (180+, 40+): count up once when they scroll into view.
const statsEl = ref(null)
const globalStats = cards.find((c) => c.key === 'global').stats
const counts = ref(globalStats.map((s) => s.value))
let statsIo
onMounted(() => {
  const el = Array.isArray(statsEl.value) ? statsEl.value[0] : statsEl.value
  if (!el || prefersReducedMotion()) return
  counts.value = globalStats.map(() => 0)
  statsIo = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return
    statsIo.disconnect()
    const t0 = performance.now()
    const step = (t) => {
      const p = Math.min(1, (t - t0) / 1400)
      const k = 1 - Math.pow(1 - p, 3)
      counts.value = globalStats.map((s) => Math.round(s.value * k))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, { threshold: 0.4 })
  statsIo.observe(el)
})
onBeforeUnmount(() => statsIo?.disconnect())
</script>

<template>
  <section class="mx-team-deck" data-section="team-deck">
    <div class="mx-td__container">
      <div class="mx-td__header">
        <p v-appear="{ x: -40, y: 0, duration: 0.7, amount: 0.1 }" class="mx-eyebrow mx-td__ff">Built for how you pay</p>
        <h2 class="mx-h2 mx-td__ff"><SplitWords text="Whether business or personal, your money stays in view." /></h2>
      </div>

      <div class="mx-td__deck">
        <!-- Product-menu targets. Desktop: absolute markers at each sticky card's resting scroll position
             (the cards themselves are sticky, so their live position can't be used). Tablet/phone: the cards. -->
        <span class="mx-td__anchor mx-td__anchor--1" data-anchor="business" aria-hidden="true"></span>
        <span class="mx-td__anchor mx-td__anchor--2" data-anchor="personal" aria-hidden="true"></span>
        <article
          v-for="(card, i) in cards"
          :key="card.key"
          :ref="(el) => (cardEls[i] = el)"
          :data-anchor="card.anchor"
          class="mx-td__card"
          :class="`mx-td__card--${i + 1}`"
        >
          <div class="mx-td__copy">
            <p class="mx-eyebrow mx-td__ff mx-td__eyebrow">{{ card.eyebrow }}</p>
            <h3 class="mx-h2 mx-td__ff mx-td__title">{{ card.title }}</h3>
            <p class="mx-td__ff mx-td__body">{{ card.body }}</p>
            <ul v-if="card.points" class="mx-td__points">
              <li v-for="t in card.points" :key="t">
                <i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12.5 4 4 8-9" /></svg></i>{{ t }}
              </li>
            </ul>
            <!-- Global card: big counters with a note under each -->
            <div v-if="card.stats" ref="statsEl" class="mx-td__big">
              <div v-for="(stat, k) in card.stats" :key="stat.label" class="mx-td__bigstat">
                <p class="mx-td__bignum">{{ counts[k] }}<span>{{ stat.suffix }}</span></p>
                <p class="mx-td__biglabel">{{ stat.label }}</p>
                <p class="mx-td__bignote">{{ stat.note }}</p>
              </div>
            </div>
            <div v-if="card.cta" class="mx-td__actions">
              <a class="mx-td__btn" :class="{ 'mx-td__btn--light': i === 1 }" :href="card.cta.href" target="_blank" rel="noopener noreferrer">
                {{ card.cta.label }}
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12h15m0 0-5.25-5.25M19.5 12l-5.25 5.25" /></svg>
              </a>
              <a v-if="card.talk" class="mx-td__btn mx-td__btn--ghost" :href="card.talk.href" @click.prevent="navigate(card.talk.href)">{{ card.talk.label }}</a>
            </div>
            <StoreButtons v-if="card.stores" light />
            <p v-if="card.footnote" class="mx-td__foot">{{ card.footnote }}</p>
          </div>
          <div :ref="(el) => (frameEls[i] = el)" class="mx-td__frame" :class="{ 'mx-td__frame--plain': !card.photo }">
            <div v-if="card.photo" :ref="(el) => (photoEls[i] = el)" class="mx-td__photo">
              <img :src="card.photo" :alt="card.alt" loading="lazy" decoding="async" />
            </div>
            <!-- Business: the 24h onboarding tracker; Personal: the phone with a live feed; Global: what we offer -->
            <div v-if="card.overlay" class="mx-td__overlay" :class="`mx-td__overlay--${card.overlay}`">
              <OnboardingTracker v-if="card.overlay === 'onboarding'" variant="photo" />
              <PhoneFeed v-else-if="card.overlay === 'phone'" />
              <GlobalOffers v-else-if="card.overlay === 'offers'" />
            </div>
          </div>
        </article>
        <div ref="range1" class="mx-td__range mx-td__range--1" aria-hidden="true"></div>
        <div ref="range2" class="mx-td__range mx-td__range--2" aria-hidden="true"></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-team-deck {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 112px 40px 128px;
  box-sizing: border-box;
}
.mx-team-deck *,
.mx-team-deck *::before,
.mx-team-deck *::after {
  box-sizing: border-box;
}
.mx-td__container {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1200px;
}
/* Framer text presets carry these OpenType features (single-storey a, etc.). */
.mx-td__ff {
  font-feature-settings: 'blwf', 'cv03', 'cv04', 'cv09', 'cv11';
}

.mx-td__header {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 760px;
  padding-bottom: 56px;
}

.mx-td__deck {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 520px;
  width: 100%;
}

.mx-td__card {
  position: sticky;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  flex: none;
  width: 100%;
  height: 76vh;
  overflow: clip;
  border-radius: 30px;
  background: var(--mx-white);
  box-shadow: 0 1px 2px #34280a0d, 0 8px 24px -12px #34280a1a;
  will-change: transform;
}
.mx-td__card::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--mx-line);
  border-radius: inherit;
  pointer-events: none;
  z-index: 2;
}
.mx-td__card--1 { top: 96px; z-index: 1; }
.mx-td__card--2 { top: 116px; z-index: 2; background: var(--mx-dark); }
.mx-td__card--3 { top: 136px; z-index: 3; background: var(--mx-surface-2); }
.mx-td__card--2::after,
.mx-td__card--3::after { border-color: #ffffff24; }

.mx-td__copy {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 18px;
  flex: 1 0 0;
  width: 1px;
  height: 100%;
  padding: 48px;
}
.mx-td__eyebrow { color: var(--mx-body); }
.mx-td__title { width: 100%; }
.mx-td__body {
  margin: 0;
  width: 100%;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.55;
  letter-spacing: -0.015em;
  color: var(--mx-body);
}
.mx-td__points { display: flex; flex-direction: column; gap: 12px; width: 100%; margin: 4px 0 0; padding: 0; list-style: none; }
.mx-td__points li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 15px;
  line-height: 1.45;
  letter-spacing: -0.01em;
  color: var(--mx-body);
}
.mx-td__points i {
  display: grid;
  flex: none;
  place-items: center;
  width: 22px;
  height: 22px;
  margin-top: 0;
  border-radius: 999px;
  background: var(--mx-brand-tint-2);
  color: var(--mx-brand);
}
.mx-td__points svg { width: 13px; height: 13px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.mx-td__btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 46px;
  margin-top: 10px;
  padding: 0 8px 0 20px;
  border-radius: 999px;
  background: var(--mx-brand);
  font-size: 14.5px;
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.25s, transform 0.25s var(--mx-ease);
}
.mx-td__btn,
.site-shell .mx-td__btn { color: #fff; }
.mx-td__btn svg {
  width: 30px;
  height: 30px;
  padding: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.25s var(--mx-ease);
}
.mx-td__btn:hover { background: var(--mx-brand-hover); transform: translateY(-1px); }
.mx-td__btn:hover svg { transform: translateX(3px); }
.mx-td__btn:focus-visible { outline: 2px solid var(--mx-brand); outline-offset: 3px; }
/* on the dark (Personal) card */
.mx-td__btn--light,
.site-shell .mx-td__btn--light { background: var(--mx-accent); color: var(--mx-dark); }
.mx-td__btn--light svg { background: rgba(33, 16, 47, 0.12); }
.mx-td__btn--light:hover { background: #e6d6f7; }
.mx-td__card--2 .mx-td__points li { color: rgba(241, 234, 246, 0.85); }
.mx-td__card--2 .mx-td__points i { background: rgba(217, 196, 242, 0.18); color: var(--mx-accent); }

.mx-td__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.mx-td__btn--ghost,
.site-shell .mx-td__btn--ghost { padding: 0 20px; background: transparent; box-shadow: inset 0 0 0 1px var(--mx-brand); color: var(--mx-brand); }
.mx-td__btn--ghost:hover { background: rgba(84, 42, 116, 0.07); }

/* Global card: big counters */
.mx-td__big { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px; width: 100%; padding: 4px 0 2px; }
.mx-td__bigstat { display: flex; flex-direction: column; gap: 4px; min-width: 0; font-feature-settings: normal; }
.mx-td__bignum {
  margin: 0 0 6px;
  color: var(--mx-brand);
  font-size: clamp(56px, 6.4vw, 88px);
  font-weight: 650;
  line-height: 0.9;
  letter-spacing: -0.06em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.mx-td__bignum span { color: var(--mx-brand-2, #7e489b); }
.mx-td__biglabel { margin: 0; color: var(--mx-ink); font-size: 18px; font-weight: 600; letter-spacing: -0.02em; }
.mx-td__bignote { margin: 0; color: var(--mx-body); font-size: 13.5px; line-height: 1.45; }
.mx-td__foot { margin: 0; color: var(--mx-muted); font-size: 12px; line-height: 1.5; }
.mx-td__card--3 .mx-td__title { font-size: clamp(32px, 3.4vw, 44px); }

/* dark card (template #0b2a1e, text #eaf3ec) */
.mx-td__card--2 .mx-td__eyebrow,
.mx-td__card--2 .mx-td__body { color: rgba(241, 234, 246, 0.72); }
.mx-td__card--2 .mx-td__title { color: #f1eaf6; }

.mx-td__frame {
  position: relative;
  display: flex;
  flex: 1 0 0;
  width: 1px;
  height: 100%;
  overflow: clip;
}
.mx-td__photo {
  position: absolute;
  inset: -60px 0;
  transform: translateY(55px);
  will-change: transform;
}
.mx-td__photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.mx-td__overlay {
  position: absolute;
  left: 28px;
  right: 28px;
  bottom: 28px;
  z-index: 1;
  display: flex;
  justify-content: flex-start;
}
.mx-td__overlay > * { width: 100%; max-width: 440px; }
/* phone: centred in the photo */
.mx-td__overlay--phone { top: 28px; align-items: center; justify-content: center; }
.mx-td__overlay--phone > * { max-width: 330px; }
/* offers panel: centred vertically in the photo */
.mx-td__overlay--offers { top: 28px; align-items: center; }
.mx-td__overlay--offers > * { max-width: 460px; }
/* Global card: no photo, the offers panel sits on a brand gradient */
.mx-td__frame--plain {
  background:
    radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.07) 1px, transparent 0) 0 0 / 18px 18px,
    radial-gradient(90% 70% at 85% 10%, #6a3a8a 0%, transparent 60%),
    radial-gradient(80% 60% at 10% 100%, #4a2468 0%, transparent 60%),
    var(--mx-dark);
}
.mx-td__frame--plain .mx-td__overlay--offers { justify-content: center; }
.mx-td__frame--plain.mx-td__frame::after { display: none; }
/* soft shade at the bottom of the photo so the panel sits on it */
.mx-td__frame:has(.mx-td__overlay)::after {
  content: '';
  position: absolute;
  inset: 45% 0 0;
  background: linear-gradient(to bottom, transparent, rgba(20, 8, 30, 0.45));
  pointer-events: none;
}

/* scroll target = marker top - scroll-padding (92px), so: natural card top - sticky top + 92px */
.mx-td__anchor { position: absolute; left: 0; width: 1px; height: 1px; pointer-events: none; }
.mx-td__anchor--1 { top: -4px; }
.mx-td__anchor--2 { top: calc(76vh + 520px - 116px + 92px); }

/* short desktop windows: shrink the phone so it fits the 76vh photo */
@media (min-width: 1200px) and (max-height: 820px) {
  .mx-td__overlay--phone > * { transform: scale(0.84); transform-origin: center; }
  .mx-td__overlay--offers > * { transform: scale(0.9); transform-origin: left center; }
  .mx-td__card--3 .mx-td__copy { gap: 14px; }
}
@media (min-width: 1200px) and (max-height: 700px) {
  .mx-td__overlay--phone > * { transform: scale(0.72); }
  .mx-td__overlay--offers > * { transform: scale(0.78); }
}

.mx-td__range {
  position: absolute;
  left: 0;
  width: 10px;
  height: 650px;
  pointer-events: none;
}
.mx-td__range--1 { top: 424px; }
.mx-td__range--2 { top: 1608px; }

@media (max-width: 1199.98px) {
  .mx-team-deck { padding: 88px 32px 96px; }
  .mx-td__deck { gap: 24px; }
  .mx-td__anchor { display: none; }
  .mx-td__card {
    position: relative;
    top: auto;
    flex-direction: column;
    height: auto;
  }
  .mx-td__card--1,
  .mx-td__card--2,
  .mx-td__card--3 { top: auto; }
  .mx-td__copy {
    flex: none;
    width: 100%;
    height: auto;
    padding: 36px;
  }
  .mx-td__frame {
    flex: none;
    width: 100%;
    height: 260px;
  }
  .mx-td__frame:has(.mx-td__overlay) { height: 340px; }
  .mx-td__frame:has(.mx-td__overlay--phone) { height: 520px; }
  .mx-td__frame:has(.mx-td__overlay--offers) { height: 540px; }
  .mx-td__overlay { left: 20px; right: 20px; bottom: 20px; }
  .mx-td__range { height: 400px; }
  .mx-td__range--1 { top: 28px; }
  .mx-td__range--2 { top: 552px; }
}

@media (max-width: 809.98px) {
  .mx-team-deck { padding: 72px 20px 80px; }
  .mx-td__copy { padding: 28px 24px; }
  .mx-td__frame { height: 220px; }
  .mx-td__frame:has(.mx-td__overlay) { height: auto; min-height: 380px; align-items: flex-end; padding: 16px; }
  .mx-td__overlay { position: relative; top: auto; left: auto; right: auto; bottom: auto; }
  .mx-td__overlay > * { max-width: none; }
  .mx-td__frame:has(.mx-td__overlay--phone) { height: auto; justify-content: center; align-items: center; padding: 28px 20px; }
  .mx-td__overlay--phone { width: 100%; justify-content: center; }
  .mx-td__overlay--phone > * { max-width: 300px; }
}
</style>

