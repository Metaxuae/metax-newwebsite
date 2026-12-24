<script setup>
// Template sections "Pinned Scene" (desktop >= 1200px) and "Scenes (Stack)" (tablet / phone).
//
// Desktop (measured on the template + bundle): a 4100px section with a sticky 100vh stage that holds
// three full-bleed slides and a bottom progress pill. Every transform is scrubbed (linear) against the
// scroll distance s = px scrolled past the section top, over two ranges:
//   A = 500..1100px, B = 1750..2350px
//   Slide 2 x 2600 -> 0 (A)            Slide 3 x 2600 -> 0 (B)
//   Window 1 x 0 -> -300 (A)           Window 2 x -360 -> 0 (A), 0 -> -300 (B)   Window 3 x -360 -> 0 (B)
//   Pill fill x -300 -> -150 (A) -> 0 (B)
//   Tab labels opacity: active 1, others .35 (cross-faded through each range)
// Tabs are not clickable in the template. Switches / Approve / Decline inside the windows are interactive.
//
// Tablet / phone: three rounded scene cards stacked, each fading up 30px (.8s, template ease, amount .1).
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { onScrollProgress } from '@/motion/index.js'
import CardsWindow from './scenes/CardsWindow.vue'
import PayoutBatchWindow from './scenes/PayoutBatchWindow.vue'
import TransferTrackerWindow from './scenes/TransferTrackerWindow.vue'
import SceneIcon from './scenes/SceneIcon.vue'
import SceneSwitch from './scenes/SceneSwitch.vue'
import ScenePortalCard from './scenes/ScenePortalCard.vue'

const slides = [
  {
    eyebrow: '01 / ACCOUNTS',
    title: 'Every currency gets its own account.',
    lead: 'GBP, EUR, USD and AED accounts with their own details. Hold, send and receive from one platform.',
    bullets: ['Business and personal accounts', 'GBP, EUR, USD and AED', 'Transparent exchange rates'],
    window: CardsWindow,
  },
  {
    eyebrow: '02 / PAYOUTS',
    title: 'Upload one file. Pay everyone.',
    lead: 'Fill in our predefined CSV or Excel template and upload it. Each payment is checked against your balance, and the batch only goes out once you confirm it with 2FA.',
    bullets: ['Mass payouts via CSV or Excel upload', 'Predefined payment template', '2FA authentication on every batch'],
    window: PayoutBatchWindow,
  },
  {
    eyebrow: '03 / TRANSFERS',
    title: 'Money that moves on the right rails.',
    lead: 'Faster Payments, Bacs and CHAPS in the UK, SEPA Instant in Europe, and ACH, Fedwire and SWIFT for dollars.',
    bullets: ['SWIFT to 180+ countries', 'SEPA Instant, 24/7', 'Same-day AED settlement'],
    window: TransferTrackerWindow,
  },
]
const tabs = ['01 Accounts', '02 Payouts', '03 Transfers']

// stacked-scene widgets (tablet / phone)
const freeze = ref(false)
const gbpAccount = { code: 'GBP', flag: 'gb', rail: 'UK Faster', railName: 'UK Faster Payments', symbol: '£', balance: 24860.4, numLabel: 'Account No/IBAN', number: 'GB•• •••• •••• •••• 4821', starred: true }
const online = ref(true)

const pin = ref(null)
const slideEls = ref([])
const windowEls = ref([])
const tabEls = ref([])
const fill = ref(null)
let stop = null

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)

function render(s) {
  const a = clamp01((s - 500) / 600)
  const b = clamp01((s - 1750) / 600)
  const [s1, s2, s3] = slideEls.value
  const [w1, w2, w3] = windowEls.value
  if (!s1) return
  s2.style.transform = `translateX(${2600 * (1 - a)}px)`
  s3.style.transform = `translateX(${2600 * (1 - b)}px)`
  w1.style.transform = `translateX(${-300 * a}px)`
  w2.style.transform = `translateX(${-360 * (1 - a) - 300 * b}px)`
  w3.style.transform = `translateX(${-360 * (1 - b)}px)`
  if (fill.value) fill.value.style.transform = `translateX(${-300 + 150 * a + 150 * b}px)`
  const [t1, t2, t3] = tabEls.value
  if (t1) {
    t1.style.opacity = String(1 - 0.65 * a)
    t2.style.opacity = String(0.35 + 0.65 * a - 0.65 * b)
    t3.style.opacity = String(0.35 + 0.65 * b)
  }
}

onMounted(() => {
  render(0)
  // progress 0..1 while the section's top travels from the viewport top to its bottom edge passing it
  stop = onScrollProgress(
    pin.value,
    (p) => render(p * pin.value.offsetHeight),
    ['start start', 'end start'],
  )
})

onBeforeUnmount(() => stop?.())
</script>

<template>
  <section class="mx-pinned-scenes" data-section="pinned-scenes">
    <!-- desktop: pinned horizontal scenes -->
    <div ref="pin" class="mx-ps-pin">
      <!-- Product-menu target: slide 2 (Payouts) is fully in view from 1100px to 1750px into the pin;
           1400px + 92px scroll-padding lands in the middle of that range. -->
      <span class="mx-ps-anchor" data-anchor="mass-payouts" aria-hidden="true"></span>
      <div class="mx-ps-stage">
        <div
          v-for="(s, i) in slides"
          :key="s.eyebrow"
          ref="slideEls"
          class="mx-ps-slide"
          :class="`mx-ps-slide--${i + 1}`"
          :aria-hidden="false"
        >
          <div ref="windowEls" class="mx-ps-window">
            <div class="mx-ps-content">
              <div class="mx-ps-copy">
                <p class="mx-eyebrow mx-ps-eyebrow">{{ s.eyebrow }}</p>
                <h2 class="mx-h2 mx-ps-title">{{ s.title }}</h2>
                <p class="mx-lead mx-ps-lead">{{ s.lead }}</p>
                <ul class="mx-ps-bullets">
                  <li v-for="b in s.bullets" :key="b">
                    <SceneIcon name="check-circle" :size="18" class="mx-ps-check" />
                    <span>{{ b }}</span>
                  </li>
                </ul>
              </div>
              <div class="mx-ps-visual">
                <component :is="s.window" />
              </div>
            </div>
          </div>
        </div>

        <div class="mx-ps-overlay">
          <div class="mx-ps-pill" aria-hidden="true">
            <span v-for="t in tabs" :key="t" ref="tabEls" class="mx-ps-tab">{{ t }}</span>
            <span class="mx-ps-track"><span ref="fill" class="mx-ps-fill" /></span>
          </div>
        </div>
      </div>
    </div>

    <!-- tablet / phone: stacked scenes -->
    <div class="mx-ps-stack">
      <div class="mx-ps-stack__list">
        <article v-appear="{ y: 30, amount: 0.1 }" class="mx-ps-scene mx-ps-scene--1">
          <p class="mx-eyebrow mx-ps-eyebrow">{{ slides[0].eyebrow }}</p>
          <h2 class="mx-h2 mx-ps-title">{{ slides[0].title }}</h2>
          <p class="mx-ps-scene__lead">{{ slides[0].lead }}</p>
          <ScenePortalCard small :account="gbpAccount" :frozen="freeze" class="mx-ps-scene__acct" />
          <div class="mx-ps-widget mx-ps-rules">
            <div class="mx-ps-rule">
              <span class="mx-ps-rule__text"><b>UK Faster Payments</b><small>{{ freeze ? 'Paused for this account' : 'Send and receive GBP in seconds' }}</small></span>
              <SceneSwitch :model-value="!freeze" label="UK Faster Payments" @update:model-value="freeze = !$event" />
            </div>
            <div class="mx-ps-rule">
              <span class="mx-ps-rule__text"><b>Instant alerts</b><small>Notify on every transaction</small></span>
              <SceneSwitch v-model="online" label="Instant alerts" />
            </div>
            <div class="mx-ps-limit">
              <div class="mx-ps-limit__row"><span>Sent this month</span><b>£6,560 / £8,000</b></div>
              <div class="mx-ps-limit__track"><span /></div>
            </div>
          </div>
        </article>

        <article v-appear="{ y: 30, amount: 0.1 }" class="mx-ps-scene mx-ps-scene--2" data-anchor="mass-payouts">
          <p class="mx-eyebrow mx-ps-eyebrow">{{ slides[1].eyebrow }}</p>
          <h2 class="mx-h2 mx-ps-title">{{ slides[1].title }}</h2>
          <p class="mx-ps-scene__lead">{{ slides[1].lead }}</p>
          <PayoutBatchWindow class="mx-ps-scene__batch" />
        </article>

        <article v-appear="{ y: 30, amount: 0.1 }" class="mx-ps-scene mx-ps-scene--3">
          <p class="mx-eyebrow mx-ps-eyebrow">{{ slides[2].eyebrow }}</p>
          <h2 class="mx-h2 mx-ps-title">{{ slides[2].title }}</h2>
          <p class="mx-ps-scene__lead">{{ slides[2].lead }}</p>
          <TransferTrackerWindow class="mx-ps-scene__report" />
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-pinned-scenes {
  position: relative;
  /* template: Inter features only on eyebrow / headings / leads, tabular figures on amounts */
  font-feature-settings: normal;
}

/* ---------------- desktop: pinned scene ---------------- */
.mx-ps-pin {
  position: relative;
  height: 4100px;
  background: var(--mx-dark);
}
.mx-ps-anchor { position: absolute; top: 1492px; left: 0; width: 1px; height: 1px; pointer-events: none; }
.mx-ps-stage {
  position: sticky;
  top: 0;
  z-index: 1;
  height: 100vh;
  overflow: clip;
  background: var(--mx-dark);
}
.mx-ps-slide {
  position: absolute;
  inset: 0;
  overflow: clip;
  will-change: transform;
}
.mx-ps-slide--1 { z-index: 1; background: var(--mx-surface-2); }
.mx-ps-slide--2 { z-index: 2; background: var(--mx-accent); transform: translateX(2600px); }
.mx-ps-slide--3 { z-index: 3; background: var(--mx-dark-2); transform: translateX(2600px); }
.mx-ps-window {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 72px 0 88px;
  box-sizing: border-box;
  will-change: transform;
}
.mx-ps-slide--2 .mx-ps-window,
.mx-ps-slide--3 .mx-ps-window {
  transform: translateX(-360px);
}
.mx-ps-content {
  display: flex;
  align-items: center;
  gap: 56px;
  width: 100%;
  max-width: 1200px;
  padding: 0 40px;
  box-sizing: border-box;
}
.mx-ps-copy {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.mx-ps-visual {
  flex: 1.2 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.mx-ps-eyebrow { color: var(--mx-body); font-feature-settings: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; }
.mx-ps-title { color: var(--mx-ink); }
.mx-ps-lead { color: var(--mx-body); }
.mx-ps-bullets {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.mx-ps-bullets li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 15px;
  line-height: 1.4;
  letter-spacing: -0.012em;
  color: var(--mx-ink);
}
.mx-ps-check { color: var(--mx-brand); }

.mx-ps-slide--2 .mx-ps-eyebrow,
.mx-ps-slide--2 .mx-ps-title,
.mx-ps-slide--2 .mx-ps-lead,
.mx-ps-slide--2 .mx-ps-bullets li,
.mx-ps-slide--2 .mx-ps-check { color: var(--mx-dark); }

.mx-ps-slide--3 .mx-ps-eyebrow,
.mx-ps-slide--3 .mx-ps-lead { color: rgba(241, 234, 246, 0.72); }
.mx-ps-slide--3 .mx-ps-title,
.mx-ps-slide--3 .mx-ps-bullets li { color: var(--mx-brand-tint); }
.mx-ps-slide--3 .mx-ps-check { color: var(--mx-accent); }

/* progress pill */
.mx-ps-overlay {
  position: absolute;
  inset: 0;
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: 36px;
  pointer-events: none;
}
.mx-ps-pill {
  position: relative;
  display: flex;
  align-items: center;
  gap: 28px;
  padding: 12px 24px;
  overflow: clip;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 2px 4px 0 rgba(52, 40, 10, 0.05), 0 40px 90px -30px rgba(70, 48, 87, 0.35);
}
.mx-ps-pill::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--mx-line);
  border-radius: inherit;
  pointer-events: none;
}
.mx-ps-tab {
  font-family: var(--mx-mono);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0.06em;
  color: var(--mx-ink);
  white-space: nowrap;
}
.mx-ps-tab + .mx-ps-tab { opacity: 0.35; }
.mx-ps-track {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  overflow: clip;
  background: var(--mx-line);
}
.mx-ps-fill {
  display: block;
  width: 100%;
  height: 100%;
  background: var(--mx-brand);
  transform: translateX(-300px);
}

/* ---------------- tablet / phone: stacked scenes ---------------- */
.mx-ps-stack {
  display: none;
  flex-direction: column;
  align-items: center;
  padding: 72px 32px 0;
}
.mx-ps-stack__list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
}
.mx-ps-scene {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 32px 28px;
  border-radius: 26px;
  background: var(--mx-surface-2);
}
.mx-ps-scene--2 { background: var(--mx-accent); }
.mx-ps-scene--3 { background: var(--mx-dark-2); }
.mx-ps-scene__lead {
  margin: 0;
  font-size: 16px;
  line-height: 1.55;
  letter-spacing: -0.015em;
  color: var(--mx-body);
  font-feature-settings: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on;
}
.mx-ps-scene--2 .mx-ps-eyebrow,
.mx-ps-scene--2 .mx-ps-title,
.mx-ps-scene--2 .mx-ps-scene__lead { color: var(--mx-dark); }
.mx-ps-scene--3 .mx-ps-eyebrow,
.mx-ps-scene--3 .mx-ps-scene__lead { color: rgba(241, 234, 246, 0.72); }
.mx-ps-scene--3 .mx-ps-title { color: var(--mx-brand-tint); }

.mx-ps-widget {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 1px 2px 0 rgba(52, 40, 10, 0.05), 0 8px 24px -12px rgba(52, 40, 10, 0.1);
}
.mx-ps-widget::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--mx-line);
  border-radius: inherit;
  pointer-events: none;
}
.mx-ps-rules { gap: 14px; }
.mx-ps-rule {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mx-ps-rule__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.mx-ps-rule__text b {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.012em;
  color: var(--mx-ink);
}
.mx-ps-rule__text small {
  font-size: 12.5px;
  line-height: 1.2;
  letter-spacing: -0.012em;
  color: var(--mx-body);
}
.mx-ps-limit {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mx-ps-limit__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13.5px;
  line-height: 1.2;
  letter-spacing: -0.012em;
}
.mx-ps-limit__row span { font-weight: 500; color: var(--mx-body); }
.mx-ps-limit__row b { font-weight: 600; color: var(--mx-ink); font-feature-settings: 'tnum' on; }
.mx-ps-limit__track {
  height: 8px;
  overflow: clip;
  border-radius: 999px;
  background: var(--mx-surface);
}
.mx-ps-limit__track span {
  display: block;
  width: 82%;
  height: 100%;
  border-radius: 999px;
  background: var(--mx-gold);
}

.mx-ps-scene__report { width: 100%; }
.mx-ps-scene__batch { margin-top: 4px; }
.mx-ps-scene__acct { max-width: 380px; margin-top: 4px; }

/* breakpoints: the template swaps the pinned scene for the stack below 1200px */
@media (max-width: 1199.98px) {
  .mx-ps-pin { display: none; }
  .mx-ps-stack { display: flex; }
}
@media (max-width: 809.98px) {
  .mx-ps-stack { padding: 56px 20px 0; }
  .mx-ps-scene { padding: 28px 22px; }
}
</style>
