<script setup>
// Template "Hero".
// Layout: section padding 88/64/40px top, copy column (gap 24/24/20), headline as three wrapped
// groups with the accent marker behind "approved", lead (max 620), CTAs, proof row, then the
// dashboard window frame (desktop 1200x680 frame / compact 600px device frame) and the hint line.
// Motion: appear y18 .8s [.23,1,.32,1] with delays pill 0, headline .07, lead .14, CTAs .21,
// proof .28, dashboard .35; words split (y14, spring .55s, stagger .06, groups start 0/.25/.5);
// washes parallax (lime speed 70 -> +0.3*scrollY, purple speed 130 -> -0.3*scrollY).
import HeroNetwork from './HeroNetwork.vue'
import HeroOffers from './HeroOffers.vue'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SplitWords from '@/motion/SplitWords.vue'
import { prefersReducedMotion } from '@/motion'
import { PORTAL_REGISTER, BOOK_APPOINTMENT } from '@/config/links'

const washA = ref(null)
const washB = ref(null)

function onScroll() {
  const y = window.scrollY
  if (washA.value) washA.value.style.transform = `translateY(${(y * 0.3).toFixed(2)}px)`
  if (washB.value) washB.value.style.transform = `translateY(${(y * -0.3).toFixed(2)}px)`
}

onMounted(() => {
  if (prefersReducedMotion()) return
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

const faces = [
  { initials: 'GBP', tone: 'brand' },
  { initials: 'EUR', tone: 'amber' },
  { initials: 'USD', tone: 'blue' },
  { initials: 'AED', tone: 'red' },
]
</script>

<template>
  <section class="mx-hero" data-section="hero">
    <div ref="washA" class="mx-hero__wash mx-hero__wash--accent" aria-hidden="true"></div>
    <div ref="washB" class="mx-hero__wash mx-hero__wash--brand" aria-hidden="true"></div>

    <div class="mx-hero__container">
      <div class="mx-hero__copy">
        <a v-appear class="mx-hero__pill" :href="PORTAL_REGISTER">
          <span class="mx-hero__tag">24H</span>
          <span class="mx-hero__pill-text">Business accounts open in 24 hours*</span>
          <svg class="mx-hero__pill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3.75 12h9.75" />
            <path d="M13.5 5.25 20.25 12 13.5 18.75Z" />
          </svg>
        </a>

        <h1 v-appear="{ delay: 0.07 }" class="mx-h1 mx-hero__headline">
          <span class="mx-hero__group"><SplitWords text="Get a business" :y="14" :duration="0.55" :start-delay="0" /></span>
          <span class="mx-hero__mark">
            <span class="mx-hero__marker" aria-hidden="true"></span>
            <span class="mx-hero__group mx-hero__group--marked"><SplitWords text="account" :y="14" :duration="0.55" :start-delay="0.25" /></span>
          </span>
          <span class="mx-hero__group"><SplitWords text="online in 24 hours*." :y="14" :duration="0.55" :start-delay="0.5" /></span>
        </h1>

        <p v-appear="{ delay: 0.14 }" class="mx-lead mx-hero__lead">
          Global payment solutions for businesses and individuals. Hold, send and receive GBP, EUR, USD and AED in one place.
        </p>

        <div v-appear="{ delay: 0.21 }" class="mx-hero__ctas">
          <a class="mx-btn mx-btn--primary mx-hero__primary" :href="PORTAL_REGISTER">
            Open an account
            <span class="mx-btn__icon mx-hero__primary-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3.75 12h9.75" />
                <path d="M13.5 5.25 20.25 12 13.5 18.75Z" />
              </svg>
            </span>
          </a>
          <a class="mx-btn mx-btn--secondary mx-hero__secondary" :href="BOOK_APPOINTMENT" target="_blank" rel="noopener noreferrer">
            <svg class="mx-hero__play" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3.75" y="5.25" width="16.5" height="15" rx="1.5" />
              <path d="M3.75 9.75h16.5M8.25 3v4.5M15.75 3v4.5" />
            </svg>
            Make an appointment
          </a>
        </div>

        <div v-appear="{ delay: 0.28 }" class="mx-hero__proof">
          <div class="mx-hero__faces" aria-hidden="true">
            <span v-for="face in faces" :key="face.initials" class="mx-hero__face" :class="`mx-hero__face--${face.tone}`">{{ face.initials }}</span>
          </div>
          <p class="mx-hero__proof-text">Powered by leading UK, EU and UAE payment providers</p>
        </div>
      </div>

      <!-- What we offer: animated stage connected to the offer list -->
      <HeroOffers />

      <!-- Desktop: payment network -->
      <div v-appear="{ delay: 0.35 }" class="mx-hero__dash mx-hero__dash--desktop">
        <div class="mx-hero__net">
          <HeroNetwork />
        </div>
      </div>

      <!-- Tablet / phone: payment network -->
      <div class="mx-hero__dash mx-hero__dash--compact">
        <div class="mx-hero__cnet">
          <HeroNetwork compact />
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
.mx-hero {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 88px 40px 0;
  box-sizing: border-box;
  overflow: clip;
  font-family: var(--mx-font);
}

/* ---- washes ---- */
.mx-hero__wash {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 0;
  pointer-events: none;
  will-change: transform;
}
.mx-hero__wash--accent {
  height: 620px;
  background: radial-gradient(60% 55% at 50% 0, rgba(217, 196, 242, 0.45) 0%, rgba(217, 196, 242, 0) 70%);
}
.mx-hero__wash--brand {
  height: 760px;
  background: radial-gradient(50% 50% at 80% 30%, rgba(84, 42, 116, 0.1) 0%, rgba(84, 42, 116, 0) 70%);
}

.mx-hero__container {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 1200px;
}

.mx-hero__copy {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: 100%;
}

/* ---- pill ---- */
.mx-hero__pill {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 12px 0 5px;
  box-sizing: border-box;
  border-radius: 999px;
  background-color: var(--mx-white);
  box-shadow: inset 0 0 0 1px var(--mx-line-strong), 0 1px 2px rgba(52, 40, 10, 0.04);
  color: var(--mx-body);
  text-decoration: none;
  white-space: nowrap;
}
.mx-hero__tag {
  display: flex;
  align-items: center;
  height: 24px;
  padding: 0 8px;
  border-radius: 999px;
  background-color: var(--mx-brand);
  color: var(--mx-white);
  font-family: var(--mx-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0.44px;
}
.mx-hero__pill-text {
  font-size: 13.5px;
  line-height: 1;
  letter-spacing: -0.012em;
}
.mx-hero__pill-icon { width: 14px; height: 14px; }

/* ---- headline ---- */
.mx-hero__headline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0 20px;
  width: 100%;
  max-width: 1000px;
  text-align: center;
}
.mx-hero__group {
  position: relative;
  display: block;
  white-space: pre;
}
.mx-hero__group--marked { z-index: 1; text-align: start; }
.mx-hero__mark {
  position: relative;
  display: flex;
  align-items: center;
  padding: 0 5px;
}
.mx-hero__marker {
  position: absolute;
  inset: 51px 0 7px;
  z-index: 0;
  background-color: var(--mx-accent);
  pointer-events: none;
}

/* ---- lead ---- */
.mx-hero__lead {
  width: 100%;
  max-width: 620px;
  text-align: center;
}

/* ---- CTAs ---- */
.mx-hero__ctas {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
}
.mx-hero__primary { color: var(--mx-white); }
.mx-hero__primary:hover { background-color: var(--mx-brand-mid); }
.mx-hero__secondary { color: var(--mx-ink); }
.mx-hero__primary-icon svg { width: 16px; height: 16px; }
.mx-btn.mx-hero__primary:hover .mx-hero__primary-icon { transform: rotate(-45deg); }
.mx-hero__secondary {
  gap: 10px;
  box-shadow: inset 0 0 0 1px var(--mx-line-strong), 0 1px 2px 0 rgba(52, 40, 10, 0.04);
}
.mx-hero__play { width: 18px; height: 18px; flex: none; }

/* ---- proof ---- */
.mx-hero__proof {
  display: flex;
  align-items: center;
  gap: 12px;
}
.mx-hero__faces { display: flex; }
.mx-hero__face {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 999px;
  box-shadow: 0 0 0 2px var(--mx-paper);
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
}
.mx-hero__face--brand { background-color: var(--mx-brand-tint-2); color: var(--mx-brand-hover); }
.mx-hero__face--amber { background-color: var(--mx-amber-soft); color: var(--mx-brown); }
.mx-hero__face--blue { background-color: var(--mx-blue-soft); color: var(--mx-blue); }
.mx-hero__face--red { background-color: var(--mx-red-soft); color: var(--mx-red-deep); }
.mx-hero__proof-text {
  margin: 0;
  color: var(--mx-body);
  font-size: 14px;
  line-height: 1.5;
  letter-spacing: -0.012em;
  white-space: nowrap;
}

/* ---- network (no window frame) ---- */
.mx-hero__net { position: relative; height: 680px; }
.mx-hero__cnet { position: relative; height: 600px; }

/* ---- desktop dashboard frame ---- */
.mx-hero__dash {
  position: relative;
  width: 100%;
}
.mx-hero__dash--desktop { padding-top: 64px; }
.mx-hero__dash--compact { display: none; padding-top: 48px; }

.mx-hero__frame {
  position: relative;
  height: 680px;
  padding: 8px;
  box-sizing: border-box;
  border-radius: 26px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.35) 100%);
  box-shadow: 0 2px 4px 0 rgba(52, 40, 10, 0.05), 0 40px 90px -30px rgba(70, 48, 87, 0.35);
}
.mx-hero__frame::after,
.mx-hero__window::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--mx-line);
  border-radius: inherit;
  pointer-events: none;
}
.mx-hero__window {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: clip;
  border-radius: 18px;
  background-color: var(--mx-white);
}
.mx-hero__window::after { border-color: var(--mx-line-strong); z-index: 2; }

.mx-hero__titlebar {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  height: 44px;
  padding: 0 16px;
  box-sizing: border-box;
  border-bottom: 1px solid var(--mx-line);
  background-color: var(--mx-white);
}
.mx-hero__titleleft {
  display: flex;
  align-items: center;
  gap: 16px;
}
.mx-hero__dots {
  display: flex;
  gap: 6px;
}
.mx-hero__dots i {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background-color: var(--mx-surface);
}
.mx-hero__crumbs {
  display: flex;
  gap: 8px;
  color: var(--mx-muted);
  font-family: var(--mx-mono);
  font-size: 12px;
  line-height: 1.3;
  white-space: nowrap;
}
.mx-hero__crumbs b,
.mx-hero__ccrumb {
  color: var(--mx-ink);
  font-weight: 500;
}
.mx-hero__live {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  background-color: rgba(84, 42, 116, 0.09);
  color: var(--mx-brand);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
}
.mx-hero__live i {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background-color: var(--mx-brand);
}

.mx-hero__screen {
  flex: 1 1 auto;
  min-height: 0;
  background-color: var(--mx-paper);
}
.mx-hero__screen img,
.mx-hero__cscreen img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: left top;
}

/* floating chips */
.mx-hero__chip {
  position: absolute;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px 10px 10px;
  border-radius: 16px;
  background-color: var(--mx-white);
  box-shadow: inset 0 0 0 1px var(--mx-line-strong), 0 2px 4px rgba(52, 40, 10, 0.05), 0 40px 90px -30px rgba(70, 48, 87, 0.35);
  white-space: nowrap;
}
.mx-hero__chip--approved { top: 140px; right: 28px; }
.mx-hero__chip--receipt { top: 660px; left: 28px; }
.mx-hero__chip-icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background-color: var(--mx-brand-a07);
  color: var(--mx-brand);
}
.mx-hero__chip-icon svg { width: 18px; height: 18px; }
.mx-hero__chip-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.mx-hero__chip-text b {
  color: var(--mx-ink);
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.012em;
}
.mx-hero__chip-text span {
  color: var(--mx-body);
  font-size: 12px;
  line-height: 1.2;
  letter-spacing: -0.012em;
}

/* ---- compact dashboard frame ---- */
.mx-hero__cframe {
  height: 600px;
  padding: 8px;
  box-sizing: border-box;
  border-radius: 28px;
  background: linear-gradient(180deg, var(--mx-line-strong) 0%, var(--mx-line) 40%);
  box-shadow: 0 40px 120px -40px var(--mx-shadow-tint), 0 0 0 1px var(--mx-line);
}
.mx-hero__cwindow {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: clip;
  border-radius: 20px;
  background-color: var(--mx-offwhite);
  box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.9);
}
.mx-hero__ctitle {
  display: flex;
  flex: none;
  align-items: center;
  gap: 12px;
  height: 40px;
  padding: 0 14px;
  box-sizing: border-box;
  border-bottom: 1px solid var(--mx-line);
  background-color: var(--mx-white);
}
.mx-hero__ccrumb {
  flex: 1 1 auto;
  font-family: var(--mx-mono);
  font-size: 12px;
  line-height: 1;
}
.mx-hero__cscreen {
  flex: 1 1 auto;
  min-height: 0;
  background-color: var(--mx-paper);
}

/* ---- hint ---- */
.mx-hero__hint {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  color: var(--mx-muted);
}
.mx-hero__hint svg { flex: none; width: 14px; height: 14px; }
.mx-hero__hint-text {
  font-family: var(--mx-mono);
  font-size: 12px;
  line-height: 1.3;
  letter-spacing: 0.24px;
}
.mx-hero__hint-text--compact { display: none; }

/* ---- tablet ---- */
@media (max-width: 1199.98px) {
  .mx-hero { padding: 64px 32px 0; }
  .mx-hero__marker { top: 41px; bottom: 5px; }
  .mx-hero__dash--desktop { display: none; }
  .mx-hero__dash--compact { display: block; }
  .mx-hero__hint-text--desktop { display: none; }
  .mx-hero__hint-text--compact {
    display: block;
    color: var(--mx-ink);
    line-height: 1.2;
    letter-spacing: normal;
  }
}

/* ---- phone ---- */
@media (max-width: 809.98px) {
  .mx-hero { padding: 40px 20px 0; }
  .mx-hero__copy { gap: 20px; }
  .mx-hero__headline { gap: 0 10px; font-size: clamp(34px, 10.4vw, 44px); }
  .mx-hero__marker { top: 27px; bottom: 3px; }
  .mx-hero__proof { flex-direction: column; gap: 8px; }
  .mx-hero__dash--compact { padding-top: 40px; }
  .mx-hero__hint { align-items: flex-start; justify-content: flex-start; padding: 0 4px; box-sizing: border-box; }
}
</style>
