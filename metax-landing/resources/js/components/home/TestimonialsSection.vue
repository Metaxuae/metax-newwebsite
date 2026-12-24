<script setup>
// Template section "Testimonials" (1440: 793px, 810: 903px, 390: 1057px).
// Motion (from the template bundle, re-measured live):
// - Eyebrow: appear x -40 -> 0, opacity 0 -> 1, .7s [.23,1,.32,1], threshold .1. H2: word split (SplitWords).
// - Quote Card Feature y 70 -> 0, the two Quote Cards y 120 -> 0 and 170 -> 0. All scrubbed (linear) against
//   the "Quotes" row: from its top meeting the viewport bottom (scrollY = top - 1 - vh) until its bottom
//   meets the viewport bottom (+ its height). Framer onScrollTarget, threshold 1.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SplitWords from '@/motion/SplitWords.vue'
import { prefersReducedMotion, scroll } from '@/motion/index.js'

// Service use cases (no customer names or companies: Metax has not supplied real customer quotes).
const feature = {
  quote:
    'Pay every supplier, contractor and employee from one upload. Fill in the predefined CSV or Excel template, every line is checked against your balance, and the batch only goes out once you confirm it with 2FA.',
  initials: 'MP',
  name: 'Mass Payouts',
  role: 'For finance and payroll teams',
  company: 'Business accounts',
}

const quotes = [
  {
    quote: 'Get paid in GBP, hold EUR and settle suppliers in AED or USD, each from its own account with its own details, all under one login.',
    initials: 'MC',
    name: 'Multi-Currency Accounts',
    role: 'For businesses trading across borders',
    tone: 'brand',
    from: 120,
  },
  {
    quote: 'Send pounds by Faster Payments, Bacs or CHAPS, euros by SEPA Instant and dollars by ACH, Fedwire or SWIFT, with an instant alert on every transaction.',
    initials: 'LT',
    name: 'Local and International Transfers',
    role: 'For teams paying worldwide',
    tone: 'blue',
    from: 170,
  },
]

const quotesEl = ref(null)
const featureEl = ref(null)
const cardEls = ref([])
let stopScroll = null

const pageTop = (el) => {
  let n = 0
  for (let r = el; r instanceof HTMLElement; r = r.offsetParent) n += r.offsetTop
  return n
}

function update() {
  const el = quotesEl.value
  if (!el) return
  const c = pageTop(el) - 1 - window.innerHeight
  const a = Math.max(c, 0)
  const b = Math.max(c + el.clientHeight, 0)
  const p = b <= a ? (window.scrollY >= b ? 1 : 0) : Math.min(1, Math.max(0, (window.scrollY - a) / (b - a)))
  if (featureEl.value) featureEl.value.style.transform = `translateY(${70 * (1 - p)}px)`
  cardEls.value.forEach((card, i) => {
    if (card) card.style.transform = `translateY(${quotes[i].from * (1 - p)}px)`
  })
}

onMounted(() => {
  if (prefersReducedMotion()) return
  update()
  stopScroll = scroll(() => update())
})

onBeforeUnmount(() => stopScroll?.())
</script>

<template>
  <section class="mx-testimonials" data-section="testimonials">
    <div class="mx-ts__container">
      <div class="mx-ts__header">
        <p v-appear="{ x: -40, y: 0, duration: 0.7, amount: 0.1 }" class="mx-eyebrow">How Businesses Use Metax</p>
        <h2 class="mx-h2"><SplitWords text="Built for how businesses move money." /></h2>
      </div>

      <div ref="quotesEl" class="mx-ts__quotes">
        <figure ref="featureEl" class="mx-ts__feature">
          <div class="mx-ts__decor" aria-hidden="true"></div>
          <div class="mx-ts__body">
            <svg class="mx-ts__mark" viewBox="0 0 24 24" aria-hidden="true">
              <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 15.75V3.75M7.5 8.25 12 3.75l4.5 4.5" />
                <path d="M3.75 15v3.75a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5V15" />
              </g>
            </svg>
            <blockquote class="mx-ts__feature-quote">{{ feature.quote }}</blockquote>
          </div>
          <div class="mx-ts__spacer"></div>
          <figcaption class="mx-ts__row">
            <div class="mx-ts__attribution mx-ts__attribution--grow">
              <span class="mx-ts__avatar mx-ts__avatar--amber" aria-hidden="true">{{ feature.initials }}</span>
              <span class="mx-ts__who">
                <span class="mx-ts__name mx-ts__name--light">{{ feature.name }}</span>
                <span class="mx-ts__role mx-ts__role--light">{{ feature.role }}</span>
              </span>
            </div>
            <div class="mx-ts__company">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  transform="translate(3 2.252)"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M 9.36 0.092 L 17.61 4.609 C 17.85 4.74 17.999 4.992 18 5.265 L 18 14.231 C 17.999 14.505 17.85 14.756 17.61 14.888 L 9.36 19.405 C 9.136 19.527 8.864 19.527 8.64 19.405 L 0.39 14.888 C 0.15 14.756 0.001 14.505 0 14.231 L 0 5.265 C 0.001 4.992 0.15 4.74 0.39 4.609 L 8.64 0.092 C 8.864 -0.031 9.136 -0.031 9.36 0.092 Z"
                />
              </svg>
              <span>{{ feature.company }}</span>
            </div>
          </figcaption>
        </figure>

        <div class="mx-ts__stack">
          <figure v-for="(item, i) in quotes" :key="item.name" :ref="(el) => (cardEls[i] = el)" class="mx-ts__card">
            <blockquote class="mx-ts__card-quote">{{ item.quote }}</blockquote>
            <div class="mx-ts__spacer"></div>
            <figcaption class="mx-ts__attribution">
              <span class="mx-ts__avatar" :class="`mx-ts__avatar--${item.tone}`" aria-hidden="true">{{ item.initials }}</span>
              <span class="mx-ts__who">
                <span class="mx-ts__name">{{ item.name }}</span>
                <span class="mx-ts__role">{{ item.role }}</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-testimonials {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 40px 128px;
  box-sizing: border-box;
}
.mx-testimonials *,
.mx-testimonials *::before,
.mx-testimonials *::after {
  box-sizing: border-box;
}
.mx-ts__container {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1200px;
}

.mx-ts__header {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 760px;
  padding-bottom: 64px;
}

.mx-ts__quotes {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  /* template: quotes/attributions are inline-styled text without the preset OpenType features */
  font-feature-settings: normal;
}

figure,
blockquote {
  margin: 0;
}

/* ---- feature card (template bg #0b2a1e) ---- */
.mx-ts__feature {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  align-self: stretch;
  flex: 7 0 0;
  width: 1px;
  padding: 48px;
  overflow: clip;
  border-radius: 18px;
  background: var(--mx-dark);
  will-change: transform;
}
.mx-ts__decor {
  position: absolute;
  top: -140px;
  right: -120px;
  z-index: 0;
  width: 380px;
  height: 380px;
  border-radius: 999px;
  background: rgba(217, 196, 242, 0.1);
  pointer-events: none;
}
.mx-ts__body {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  width: 100%;
}
.mx-ts__mark {
  display: block;
  width: 36px;
  height: 36px;
  color: var(--mx-accent);
}
.mx-ts__feature-quote {
  width: 100%;
  font-size: 32px;
  font-weight: 400;
  line-height: 1.25;
  letter-spacing: -0.03em;
  color: #ffffff;
}
.mx-ts__spacer {
  flex: none;
  width: 100%;
  height: 32px;
}
.mx-ts__row {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  width: 100%;
}
.mx-ts__attribution {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  width: 100%;
}
.mx-ts__attribution--grow {
  flex: 1 0 0;
  width: 1px;
}
.mx-ts__avatar {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  overflow: clip;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
}
.mx-ts__avatar--amber { background: var(--mx-amber-soft); color: var(--mx-brown); }
.mx-ts__avatar--brand { background: var(--mx-brand-tint-2); color: var(--mx-brand-hover); }
.mx-ts__avatar--blue { background: var(--mx-blue-soft); color: var(--mx-blue); }
.mx-ts__who {
  display: flex;
  flex: 1 0 0;
  flex-direction: column;
  width: 1px;
}
.mx-ts__name {
  font-size: 15px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.012em;
  color: var(--mx-ink);
}
.mx-ts__role {
  font-size: 14px;
  font-weight: 400;
  line-height: 1.3;
  letter-spacing: -0.012em;
  color: var(--mx-muted);
}
.mx-ts__name--light { color: #ffffff; }
.mx-ts__role--light { color: rgba(241, 234, 246, 0.65); }
.mx-ts__company {
  display: flex;
  flex: none;
  align-items: center;
  gap: 6px;
  font-size: 15px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.02em;
  color: rgba(241, 234, 246, 0.72);
  white-space: nowrap;
}
.mx-ts__company svg {
  display: block;
  width: 16px;
  height: 16px;
  color: #f1eaf6b8;
}

/* ---- quote stack ---- */
.mx-ts__stack {
  display: flex;
  flex: 5 0 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  width: 1px;
}
.mx-ts__card {
  position: relative;
  display: flex;
  flex: none;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  padding: 32px;
  border-radius: 18px;
  background: var(--mx-white);
  box-shadow: 0 1px 2px #34280a0d, 0 8px 24px -12px #34280a1a;
  will-change: transform;
}
.mx-ts__card::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--mx-line);
  border-radius: inherit;
  pointer-events: none;
}
.mx-ts__card-quote {
  width: 100%;
  font-size: 20px;
  font-weight: 400;
  line-height: 1.45;
  letter-spacing: -0.02em;
  color: var(--mx-ink);
}

@media (max-width: 1199.98px) {
  .mx-testimonials { padding: 0 32px 104px; }
  .mx-ts__quotes { flex-direction: column; }
  .mx-ts__feature {
    flex: none;
    align-self: auto;
    width: 100%;
    height: auto;
  }
  .mx-ts__stack {
    flex: none;
    flex-direction: row;
    width: 100%;
  }
  .mx-ts__card {
    flex: 1 0 0;
    align-self: stretch;
    width: 1px;
    height: auto;
  }
}

@media (max-width: 809.98px) {
  .mx-testimonials { padding: 0 20px 72px; }
  .mx-ts__header { padding-bottom: 40px; }
  .mx-ts__feature { padding: 24px; }
  .mx-ts__feature-quote {
    font-size: 24px;
    letter-spacing: -0.72px;
  }
  .mx-ts__company { display: none; }
  .mx-ts__stack { flex-direction: column; }
  .mx-ts__card {
    flex: none;
    align-self: auto;
    width: 100%;
    padding: 24px;
  }
  .mx-ts__card-quote { font-size: 18px; }
}
</style>
