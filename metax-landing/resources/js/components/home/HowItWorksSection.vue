<script setup>
// Template "How It Works": header (y 18 appear, eyebrow x -40 appear, split-word H2) and the
// interactive four-step component. Clicking a step makes it the active card (white, shadow,
// description shown) and swaps the right-hand preview instantly; the list items animate their
// height / colours with the template's spring (bounce .2, duration .4).
// Auto-advance: the steps cycle every 6s while on screen (a timer line runs along the active step); hovering
// pauses it, and the first click hands control to the visitor.
// Layout matches the template's flex-wrap stack: list flex 5 / stage flex 7, both min 350px,
// so the stage drops below the list once the row can't fit 350 + 48 + 350.
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import SplitWords from '@/motion/SplitWords.vue'
import ScenePortalCard from './scenes/ScenePortalCard.vue'
import { animate, prefersReducedMotion } from '@/motion/index.js'

const ICONS = {
  checkCircle: '<path d="M 0 3 L 2.25 5.25 L 7.5 0" transform="translate(8.25 9.75)"/><path d="M 0 9 C 0 4.02 4.02 0 9 0 C 13.97 0 18 4.02 18 9 C 18 13.97 13.97 18 9 18 C 4.02 18 0 13.97 0 9 Z" transform="translate(3 3)"/>',
  check: '<path d="M 0 5.25 L 3.75 9 L 12.75 0" transform="translate(6 7.5)"/>',
  plus: '<path d="M 0 0 L 16.5 0" transform="translate(3.75 12)"/><path d="M 0 0 L 0 16.5" transform="translate(12 3.75)"/>',
  card: '<path d="M 0.75 13.5 C 0.33 13.5 0 13.16 0 12.75 L 0 0.75 C 0 0.33 0.33 0 0.75 0 L 18.75 0 C 19.16 0 19.5 0.33 19.5 0.75 L 19.5 12.75 C 19.5 13.16 19.16 13.5 18.75 13.5 Z" transform="translate(2.25 5.25)"/><path d="M 0 0 L 3 0" transform="translate(15.75 15.75)"/><path d="M 0 0 L 1.5 0" transform="translate(11.25 15.75)"/><path d="M 0 0 L 19.5 0" transform="translate(2.25 9)"/>',
  contactless: '<path d="M 11.07 16.23 L 20.82 4.47 C 20.95 4.31 21.01 4.11 20.99 3.91 C 20.96 3.72 20.86 3.54 20.70 3.42 C 14.66 -1.14 6.33 -1.14 0.28 3.42 C 0.13 3.54 0.02 3.72 0.00 3.92 C -0.01 4.11 0.04 4.31 0.17 4.47 L 9.92 16.23 C 10.06 16.40 10.27 16.5 10.50 16.5 C 10.72 16.5 10.93 16.40 11.07 16.23 Z" transform="translate(1.49 3.75)"/>',
  lock: '<path d="M 0.75 12 C 0.33 12 0 11.66 0 11.25 L 0 0.75 C 0 0.33 0.33 0 0.75 0 L 15.75 0 C 16.16 0 16.5 0.33 16.5 0.75 L 16.5 11.25 C 16.5 11.66 16.16 12 15.75 12 Z" transform="translate(3.75 8.25)"/><path d="M 0 6.75 L 0 3.75 C 0 1.67 1.67 0 3.75 0 C 5.82 0 7.5 1.67 7.5 3.75 L 7.5 6.75" transform="translate(8.25 1.5)"/><path d="M 0 1.87 C 0 0.83 0.83 0 1.87 0 C 2.91 0 3.75 0.83 3.75 1.87 C 3.75 2.91 2.91 3.75 1.87 3.75 C 0.83 3.75 0 2.91 0 1.87 Z" transform="translate(10.12 11.25)"/><path d="M 0 0 L 0 2.25" transform="translate(12 15)"/>',
  sliders: '<path d="M 0 2.25 C 0 1.00 1.00 0 2.25 0 C 3.49 0 4.5 1.00 4.5 2.25 C 4.5 3.49 3.49 4.5 2.25 4.5 C 1.00 4.5 0 3.49 0 2.25 Z" transform="translate(7.5 5.25)"/><path d="M 0 2.25 C 0 1.00 1.00 0 2.25 0 C 3.49 0 4.5 1.00 4.5 2.25 C 4.5 3.49 3.49 4.5 2.25 4.5 C 1.00 4.5 0 3.49 0 2.25 Z" transform="translate(13.5 14.25)"/><path d="M 0 0 L 8.25 0" transform="translate(12 7.5)"/><path d="M 0 0 L 3.75 0" transform="translate(3.75 7.5)"/><path d="M 0 0 L 2.25 0" transform="translate(18 16.5)"/><path d="M 0 0 L 9.75 0" transform="translate(3.75 16.5)"/>',
  coins: '<path d="M 0 3.37 C 0 1.51 3.35 0 7.5 0 C 11.64 0 15 1.51 15 3.37 C 15 5.23 11.64 6.75 7.5 6.75 C 3.35 6.75 0 5.23 0 3.37 Z" transform="translate(1.5 4.5)"/><path d="M 0 0 L 0 3.75 C 0 5.61 3.35 7.12 7.5 7.12 C 11.64 7.12 15 5.61 15 3.75 L 15 0" transform="translate(1.5 7.87)"/><path d="M 0 0 L 0 3.75" transform="translate(6 10.96)"/><path d="M 6.32 0 C 9.74 0.31 12.32 1.67 12.32 3.30 C 12.32 5.17 8.96 6.68 4.82 6.68 C 2.98 6.68 1.30 6.38 0 5.89" transform="translate(10.17 9.06)"/><path d="M 0 2.55 L 0 3.75 C 0 5.61 3.35 7.12 7.5 7.12 C 11.64 7.12 15 5.61 15 3.75 L 15 0" transform="translate(7.5 12.37)"/><path d="M 0 0 L 0 3.75" transform="translate(18 15.46)"/><path d="M 0 0 L 0 8.25" transform="translate(12 10.96)"/>',
  minus: '<path d="M 0 0 L 16.5 0" transform="translate(3.75 12)"/>',
  printer: '<path d="M 0 3.75 L 0 0 L 12 0 L 12 3.75" transform="translate(6 3.75)"/><path d="M 0 6 L 0 0 L 12 0 L 12 6 Z" transform="translate(6 14.25)"/><path d="M 3.75 9 L 0 9 L 0 1.5 C 0 0.67 0.72 0 1.62 0 L 17.87 0 C 18.77 0 19.5 0.67 19.5 1.5 L 19.5 9 L 15.75 9" transform="translate(2.25 7.5)"/><path d="M 0 1.12 C 0 0.50 0.50 0 1.12 0 C 1.74 0 2.25 0.50 2.25 1.12 C 2.25 1.74 1.74 2.25 1.12 2.25 C 0.50 2.25 0 1.74 0 1.12 Z" transform="translate(16.5 9.75)" fill="currentColor" stroke="none"/>',
  cloud: '<path d="M 5.99 7.5 C 5.99 3.35 9.35 0 13.49 0 C 17.63 0 20.99 3.35 20.99 7.5 C 20.99 11.64 17.63 15 13.49 15 L 5.24 15 C 3.21 14.99 1.36 13.82 0.49 11.98 C -0.36 10.14 -0.09 7.97 1.20 6.40 C 2.49 4.83 4.58 4.16 6.54 4.66" transform="translate(1.50 4.5)"/>',
  forkKnife: '<path d="M 0 0 L 0 4.5" transform="translate(7.5 3.75)"/><path d="M 0 0 L 0 9" transform="translate(7.5 12)"/><path d="M 5.25 12 L 0 12 C 0 12 0 2.25 5.25 0 L 5.25 17.25" transform="translate(14.25 3.75)"/><path d="M 0.75 0 L 0 4.5 C 0 6.57 1.67 8.25 3.75 8.25 C 5.82 8.25 7.5 6.57 7.5 4.5 L 6.75 0" transform="translate(3.75 3.75)"/>',
  car: '<path d="M 6 3.75 L 4.68 0.46 C 4.57 0.18 4.29 -0.00 3.99 0 L 2.00 0 C 1.70 0 1.42 0.18 1.31 0.46 L 0 3.75" transform="translate(9 1.5)"/><path d="M 0 0 L 21 0" transform="translate(1.5 10.5)"/><path d="M 3.75 0 L 3.75 2.25 C 3.75 2.66 3.41 3 3 3 L 0.75 3 C 0.33 3 0 2.66 0 2.25 L 0 0" transform="translate(17.25 16.5)"/><path d="M 3.75 0 L 3.75 2.25 C 3.75 2.66 3.41 3 3 3 L 0.75 3 C 0.33 3 0 2.66 0 2.25 L 0 0" transform="translate(3 16.5)"/><path d="M 0 0 L 1.5 0" transform="translate(6 13.5)"/><path d="M 0 0 L 1.5 0" transform="translate(16.5 13.5)"/><path d="M 18 5.25 L 15.21 0.37 C 15.08 0.14 14.83 0 14.56 0 L 3.43 0 C 3.16 0 2.91 0.14 2.78 0.37 L 0 5.25 L 0 11.25 L 18 11.25 Z" transform="translate(3 5.25)"/>',
  warning: '<path d="M 11.1 0.77 L 19.29 15.00 C 19.87 16.01 19.13 17.25 17.94 17.25 L 1.54 17.25 C 0.36 17.25 -0.37 16.01 0.19 15.00 L 8.39 0.77 C 8.98 -0.25 10.50 -0.25 11.1 0.77 Z" transform="translate(2.25 3)"/><path d="M 0 3.75 L 0 0" transform="translate(12 9.75)"/><path d="M 0 1.12 C 0 0.50 0.50 0 1.12 0 C 1.74 0 2.25 0.50 2.25 1.12 C 2.25 1.74 1.74 2.25 1.12 2.25 C 0.50 2.25 0 1.74 0 1.12 Z" transform="translate(10.87 15.75)" fill="currentColor" stroke="none"/>',
  hourglass: '<path d="M 6 9 L 0.3 4.72 C 0.11 4.58 0 4.36 0 4.12 L 0 0.75 C 0 0.33 0.33 0 0.75 0 L 11.25 0 C 11.66 0 12 0.33 12 0.75 L 12 4.09 C 11.99 4.32 11.88 4.54 11.70 4.68 L 6 9 L 6 9" transform="translate(6 3)"/><path d="M 6 0 L 0.3 4.27 C 0.11 4.41 0 4.63 0 4.87 L 0 8.25 C 0 8.66 0.33 9 0.75 9 L 11.25 9 C 11.66 9 12 8.66 12 8.25 L 12 4.90 C 12 4.67 11.88 4.45 11.70 4.31 L 6 0 L 6 0" transform="translate(6 12)"/><path d="M 0 3.75 L 0 0" transform="translate(12 12)"/><path d="M 0 0 L 9.96 0" transform="translate(7 8.25)"/>',
  books: '<path d="M 0.75 16.5 C 0.33 16.5 0 16.16 0 15.75 L 0 0.75 C 0 0.33 0.33 0 0.75 0 L 5.25 0 C 5.66 0 6 0.33 6 0.75 L 6 15.75 C 6 16.16 5.66 16.5 5.25 16.5 Z" transform="translate(4.5 3.75)"/><path d="M 8.40 16.28 L 4.01 17.22 C 3.82 17.26 3.61 17.22 3.45 17.11 C 3.28 17.00 3.16 16.83 3.12 16.64 L 0.01 1.85 C -0.07 1.44 0.18 1.04 0.59 0.95 L 4.98 0.01 C 5.17 -0.02 5.38 0.01 5.54 0.12 C 5.71 0.23 5.83 0.40 5.87 0.59 L 8.98 15.38 C 9.07 15.79 8.81 16.19 8.40 16.28 Z" transform="translate(12 3.00)"/><path d="M 0 0 L 6 0" transform="translate(4.5 6.75)"/><path d="M 0 0 L 6 0" transform="translate(4.5 17.25)"/><path d="M 0 1.25 L 5.85 0" transform="translate(12.48 5.81)"/><path d="M 0 1.25 L 5.85 0" transform="translate(13.10 8.77)"/><path d="M 0 1.25 L 5.85 0" transform="translate(14.66 16.17)"/>',
  export: '<path d="M 12 0 L 14.25 0 C 14.66 0 15 0.33 15 0.75 L 15 9.75 C 15 10.16 14.66 10.5 14.25 10.5 L 0.75 10.5 C 0.33 10.5 0 10.16 0 9.75 L 0 0.75 C 0 0.33 0.33 0 0.75 0 L 3 0" transform="translate(4.5 9.75)"/><path d="M 0 3.75 L 3.75 0 L 7.5 3.75" transform="translate(8.25 2.25)"/><path d="M 0 0 L 0 10.5" transform="translate(12 2.25)"/>',
}
ICONS.globe = '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.5 3.75 5.5 3.75 9S14.5 18.5 12 21c-2.5-2.5-3.75-5.5-3.75-9S9.5 5.5 12 3Z"/>'
const SPRING = { type: 'spring', bounce: 0.2, duration: 0.4 }

const steps = [
  { number: '01', title: 'Apply: Open Your Account Online', description: 'Choose your currencies and complete a quick KYC/KYB check. Business accounts open in 24 hours*.' },
  { number: '02', title: 'Receive: Payments in Real Time', description: 'Money arriving in GBP, EUR, USD or AED shows up instantly, with an alert for every transaction.' },
  { number: '03', title: 'Approve: Review and Confirm with 2FA', description: 'Check the balance, the recipients and the details of your uploaded file, then confirm the batch with 2FA.' },
  { number: '04', title: 'Pay Out: Mass Payouts by File Upload', description: 'Upload a CSV or Excel file built on our predefined template and pay payroll, vendors and partners in one go.' },
]

const feed = [
  { icon: 'printer', name: 'Northwind Print', meta: 'Faster Payments · just now', amount: '+£1,240.00' },
  { icon: 'cloud', name: 'Skyline Hosting', meta: 'SEPA Instant · 12 min ago', amount: '-€3,920.00' },
  { icon: 'forkKnife', name: 'Harbor Kitchen', meta: 'AED transfer · 1 hour ago', amount: '-AED 186.40' },
  { icon: 'car', name: 'Metro Rides', meta: 'ACH · 3 hours ago', amount: '-$54.20' },
]
const receiptLines = [
  ['Invoice 1042', '880.00'],
  ['Invoice 1043', '260.00'],
  ['Invoice 1044', '100.00'],
]
const checks = [
  { icon: 'checkCircle', text: 'Within account balance' },
  { icon: 'checkCircle', text: 'Template validated' },
  { icon: 'warning', text: '1 new recipient (first payment)', warn: true },
]
const checklist = [
  { icon: 'checkCircle', text: 'Payroll payments sent', count: '126 / 128' },
  { icon: 'checkCircle', text: 'Vendor invoices paid', count: '9 / 9' },
  { icon: 'checkCircle', text: 'Partner payouts sent', count: '24 / 24' },
  { icon: 'hourglass', text: '2 payees still need details', count: 'nudged', warn: true },
]

const active = ref(0)
const items = ref([])

// Panel motion (CSS, see "panel motion" below) starts once the stage is on screen, and replays on each tab
// switch because the panel is re-created by v-if.
const stage = ref(null)
const stageIn = ref(false)
let stageIo = null
let compIo = null
onMounted(() => {
  stageIo = new IntersectionObserver(([en]) => {
    if (!en.isIntersecting) return
    stageIn.value = true
  }, { threshold: 0.3 })
  stageIo.observe(stage.value)
  compIo = new IntersectionObserver(([en]) => (compInView.value = en.isIntersecting), { threshold: 0.3 })
  compIo.observe(stage.value)
})
onBeforeUnmount(() => {
  stageIo?.disconnect()
  compIo?.disconnect()
})

// ---------- auto-advance ----------
const auto = ref(!(typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches))
const compInView = ref(false)
const hovering = ref(false)
const tick = ref(0)
function next() {
  if (!auto.value) return
  select((active.value + 1) % steps.length)
  tick.value++
}
function pick(i) {
  auto.value = false
  select(i)
}

async function select(i) {
  if (i === active.value) return
  const els = items.value
  const before = els.map((el) => el.getBoundingClientRect().height)
  active.value = i
  await nextTick()
  if (prefersReducedMotion()) return
  els.forEach((el, k) => {
    const to = el.getBoundingClientRect().height
    if (Math.abs(to - before[k]) < 0.5) return
    el.style.overflow = 'clip'
    animate(el, { height: [before[k] + 'px', to + 'px'] }, SPRING).finished.then(() => {
      el.style.height = ''
      el.style.overflow = ''
    })
  })
}

// the account that the form above creates, shown as a portal account card (illustrative, masked number)
const newAccount = { code: 'GBP', flag: 'gb', rail: 'UK Faster', railName: 'UK Faster Payments', symbol: '£', balance: 0, numLabel: 'Account No/IBAN', number: 'GB•• •••• •••• •••• 4821', starred: true }
</script>

<template>
  <section class="mx-hiw" data-section="how-it-works">
    <div class="mx-hiw__container">
      <div v-appear class="mx-hiw__header">
        <p v-appear="{ x: -40, y: 0, duration: 0.7, amount: 0.1 }" class="mx-eyebrow mx-hiw__eyebrow">How it works</p>
        <h2 class="mx-h2 mx-hiw__title"><SplitWords text="From first call to first payout in four steps." /></h2>
        <p class="mx-lead mx-hiw__lead">Click through each step to see what your team sees. Nothing here is a screenshot.</p>
      </div>

      <div class="mx-hiw__comp" @pointerenter="hovering = true" @pointerleave="hovering = false">
        <div class="mx-hiw__list" role="tablist" aria-label="How Metax Payments works">
          <button
            v-for="(step, i) in steps"
            :key="step.number"
            ref="items"
            type="button"
            role="tab"
            class="mx-hiw__step"
            :class="{ 'is-active': active === i }"
            :aria-selected="active === i"
            @click="pick(i)"
          >
            <span
              v-if="auto && active === i"
              :key="tick"
              class="mx-hiw__timer"
              :class="{ 'is-paused': !compInView || hovering }"
              aria-hidden="true"
              @animationend="next"
            ></span>
            <span class="mx-hiw__num">{{ step.number }}</span>
            <span class="mx-hiw__step-text">
              <span class="mx-hiw__step-title">{{ step.title }}</span>
              <span v-if="active === i" class="mx-hiw__step-desc">{{ step.description }}</span>
            </span>
          </button>
        </div>

        <div ref="stage" class="mx-hiw__stage" :class="{ 'is-in': stageIn }" role="tabpanel" :aria-label="steps[active].title">
          <!-- 01 Issue -->
          <div v-if="active === 0" class="mx-hiw__panel mx-hiw__panel--issue">
            <div class="mx-hiw__sheet">
              <div class="mx-hiw__sheet-title">
                <p>New business account</p>
                <span class="mx-hiw__pill"><i></i>Draft</span>
              </div>
              <div class="mx-hiw__field">
                <p class="mx-hiw__label">Company name</p>
                <div class="mx-hiw__input"><span>Syncom Technology Ltd</span></div>
              </div>
              <div class="mx-hiw__row2">
                <div class="mx-hiw__field">
                  <p class="mx-hiw__label">Contact</p>
                  <div class="mx-hiw__input"><span class="mx-hiw__avatar">DO</span><span>Dana O.</span></div>
                </div>
                <div class="mx-hiw__field">
                  <p class="mx-hiw__label">Account type</p>
                  <div class="mx-hiw__input mx-hiw__input--split"><span>Business</span><small>24h*</small></div>
                </div>
              </div>
              <div class="mx-hiw__field">
                <p class="mx-hiw__label">Currencies</p>
                <div class="mx-hiw__chips">
                  <span class="mx-hiw__chip"><svg viewBox="0 0 24 24" v-html="ICONS.check"></svg>GBP</span>
                  <span class="mx-hiw__chip"><svg viewBox="0 0 24 24" v-html="ICONS.check"></svg>EUR</span>
                  <span class="mx-hiw__chip is-off"><svg viewBox="0 0 24 24" v-html="ICONS.plus"></svg>USD</span>
                </div>
              </div>
              <div class="mx-hiw__btn mx-hiw__btn--primary mx-hiw__btn--issue"><svg viewBox="0 0 24 24" v-html="ICONS.checkCircle"></svg>Submit for KYB check</div>
            </div>

            <div class="mx-hiw__mini" aria-hidden="true">
              <ScenePortalCard small :account="newAccount" />
            </div>
          </div>

          <!-- 02 Spend -->
          <div v-else-if="active === 1" class="mx-hiw__panel">
            <div class="mx-hiw__feed-wrap">
              <div class="mx-hiw__sheet mx-hiw__sheet--feed">
                <div class="mx-hiw__sheet-title mx-hiw__sheet-title--pad">
                  <p>Live feed</p>
                  <span class="mx-hiw__pill"><i></i>Real time</span>
                </div>
                <div class="mx-hiw__feed">
                  <div v-for="(row, k) in feed" :key="row.name" class="mx-hiw__feed-row" :class="{ 'is-hl': k === 0 }">
                    <span class="mx-hiw__logo"><svg viewBox="0 0 24 24" v-html="ICONS[row.icon]"></svg></span>
                    <span class="mx-hiw__feed-text"><b>{{ row.name }}</b><small>{{ row.meta }}</small></span>
                    <span class="mx-hiw__feed-amt">{{ row.amount }}</span>
                  </div>
                </div>
              </div>

              <div class="mx-hiw__receipt">
                <p class="mx-hiw__receipt-head">Northwind Print</p>
                <div v-for="line in receiptLines" :key="line[0]" class="mx-hiw__receipt-line"><span>{{ line[0] }}</span><span>{{ line[1] }}</span></div>
                <i class="mx-hiw__receipt-rule"></i>
                <div class="mx-hiw__receipt-line mx-hiw__receipt-total"><span>Total</span><span>1,240.00</span></div>
                <div class="mx-hiw__receipt-status"><span class="mx-hiw__pill mx-hiw__pill--ok"><i></i>Received via FPS</span></div>
                <span class="mx-hiw__zigzag" aria-hidden="true"><i v-for="t in 18" :key="t" :style="{ left: 1 + (t - 1) * 12 + 'px' }"></i></span>
              </div>
            </div>
          </div>

          <!-- 03 Approve -->
          <div v-else-if="active === 2" class="mx-hiw__panel">
            <div class="mx-hiw__sheet">
              <div class="mx-hiw__msg">
                <span class="mx-hiw__msg-avatar mx-hiw__msg-avatar--app">M</span>
                <div class="mx-hiw__msg-body">
                  <div class="mx-hiw__msg-name"><b>Metax</b><small>app · 9:41 AM</small></div>
                  <p class="mx-hiw__msg-text">Marc Delgado has uploaded a mass payout file.</p>
                  <div class="mx-hiw__request">
                    <p class="mx-eyebrow">Vendor payout</p>
                    <p class="mx-hiw__request-amt">$2,408.00</p>
                    <p class="mx-hiw__request-desc">october-vendors.csv, 4 recipients, via SWIFT</p>
                    <div v-for="c in checks" :key="c.text" class="mx-hiw__check" :class="{ 'is-warn': c.warn }">
                      <svg viewBox="0 0 24 24" v-html="ICONS[c.icon]"></svg><span>{{ c.text }}</span>
                    </div>
                  </div>
                  <div class="mx-hiw__actions">
                    <span class="mx-hiw__btn mx-hiw__btn--primary mx-hiw__btn--sm">Approve</span>
                    <span class="mx-hiw__btn mx-hiw__btn--ghost mx-hiw__btn--sm">Decline</span>
                    <span class="mx-hiw__btn mx-hiw__btn--ghost mx-hiw__btn--sm">Ask why</span>
                  </div>
                </div>
              </div>
              <div class="mx-hiw__msg mx-hiw__msg--reply">
                <span class="mx-hiw__msg-avatar mx-hiw__msg-avatar--pr">PR</span>
                <div class="mx-hiw__msg-body">
                  <div class="mx-hiw__msg-name"><b>Priya Raman</b><small>9:43 AM</small></div>
                  <p class="mx-hiw__msg-text">Approved. Details checked, send the batch.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- 04 Close -->
          <div v-else class="mx-hiw__panel">
            <div class="mx-hiw__sheet">
              <div class="mx-hiw__sheet-title">
                <p>October payouts</p>
                <span class="mx-hiw__pill mx-hiw__pill--warn"><i></i>2 pending</span>
              </div>
              <div class="mx-hiw__progress">
                <div class="mx-hiw__progress-row"><p class="mx-hiw__pct">92%</p><p class="mx-hiw__ready">paid out</p></div>
                <div class="mx-hiw__track"><i style="width: 92%"></i></div>
              </div>
              <div class="mx-hiw__checklist">
                <div v-for="c in checklist" :key="c.text" class="mx-hiw__item" :class="{ 'is-warn': c.warn }">
                  <svg viewBox="0 0 24 24" v-html="ICONS[c.icon]"></svg>
                  <span class="mx-hiw__item-text">{{ c.text }}</span>
                  <span class="mx-hiw__item-count">{{ c.count }}</span>
                </div>
              </div>
              <div class="mx-hiw__actions mx-hiw__actions--close">
                <span class="mx-hiw__btn mx-hiw__btn--primary mx-hiw__btn--md mx-hiw__btn--grow"><svg viewBox="0 0 24 24" v-html="ICONS.books"></svg>Download report</span>
                <span class="mx-hiw__btn mx-hiw__btn--ghost mx-hiw__btn--md"><svg viewBox="0 0 24 24" v-html="ICONS.export"></svg>CSV</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-hiw {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 128px 40px;
  font-family: var(--mx-font);
}
.mx-hiw p { margin: 0; }
.mx-hiw__container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 1200px;
}
.mx-hiw__header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
  max-width: 760px;
  padding-bottom: 64px;
  text-align: center;
}
.mx-hiw__eyebrow, .mx-hiw__title { width: 100%; text-align: center; }
.mx-hiw__lead { max-width: 520px; text-align: center; }

/* ---------- component ---------- */
.mx-hiw__comp {
  display: flex;
  flex-flow: row wrap;
  align-items: flex-start;
  gap: 48px;
  width: 100%;
}
.mx-hiw__list {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  flex: 1 0 0;
  width: 1px;
  min-width: 350px;
}
.mx-hiw__step {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  min-width: 250px;
  padding: 20px;
  border: 0;
  border-radius: 18px;
  background-color: rgba(255, 255, 255, 0);
  box-shadow: 0 1px 2px 0 rgba(52, 40, 10, 0), 0 8px 24px -12px rgba(52, 40, 10, 0);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.3s var(--mx-ease), box-shadow 0.3s var(--mx-ease);
}
.mx-hiw__step::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  pointer-events: none;
  transition: border-color 0.3s var(--mx-ease);
}
.mx-hiw__step.is-active {
  background-color: var(--mx-white);
  box-shadow: 0 1px 2px 0 rgba(52, 40, 10, 0.05), 0 8px 24px -12px rgba(52, 40, 10, 0.1);
}
.mx-hiw__step.is-active::after { border-color: var(--mx-line); }
/* auto-advance timer along the bottom of the active step */
.mx-hiw__timer {
  position: absolute;
  left: 20px;
  right: 20px;
  bottom: 8px;
  height: 2px;
  border-radius: 999px;
  background: var(--mx-brand);
  transform-origin: left;
  animation: mx-hiw-timer 6s linear both;
}
.mx-hiw__timer.is-paused { animation-play-state: paused; }
@keyframes mx-hiw-timer { from { transform: scaleX(0); } }
.mx-hiw__num {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: var(--mx-surface);
  color: var(--mx-body);
  font-family: var(--mx-mono);
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  transition: background-color 0.3s var(--mx-ease), color 0.3s var(--mx-ease);
}
.mx-hiw__step.is-active .mx-hiw__num { background: var(--mx-brand); color: var(--mx-white); }
.mx-hiw__step-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  flex: 1 0 0;
  width: 1px;
}
.mx-hiw__step-title {
  width: 100%;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: var(--mx-body);
  transition: color 0.3s var(--mx-ease);
}
.mx-hiw__step.is-active .mx-hiw__step-title { color: var(--mx-ink); }
.mx-hiw__step-desc {
  width: 100%;
  max-width: 360px;
  font-size: 15px;
  line-height: 1.5;
  letter-spacing: -0.012em;
  color: var(--mx-body);
}

.mx-hiw__stage {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  flex: 1 1 620px; /* 620px panel, same as the Multi-Currency widget below, so the two visuals line up */
  width: auto;
  max-width: 620px;
  min-width: 350px;
  height: 560px;
  padding: 32px;
  overflow: clip;
  border-radius: 26px;
  background: linear-gradient(160deg, #e8ddef 0%, #ebdcf3 60%, #ecdff3 100%);
  box-shadow: inset 0 0 0 1px rgba(84, 42, 116, 0.3);
}
.mx-hiw__panel {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
}
.mx-hiw__panel--issue { padding: 0 36px 136px 16px; }

.mx-hiw__sheet {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  padding: 20px;
  border-radius: 18px;
  background: var(--mx-white);
  box-shadow: 0 1px 2px 0 rgba(52, 40, 10, 0.06), 0 24px 50px -24px rgba(33, 16, 47, 0.35), inset 0 0 0 1px rgba(21, 15, 24, 0.09);
}
.mx-hiw__sheet-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}
.mx-hiw__sheet-title > p {
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.015em;
  color: var(--mx-ink);
  white-space: nowrap;
}
.mx-hiw__pill {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 6px;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  background: rgba(84, 42, 116, 0.09);
  color: var(--mx-brand);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
}
.mx-hiw__pill i { width: 6px; height: 6px; border-radius: 999px; background: currentColor; }
.mx-hiw__pill--ok { height: 26px; background: rgba(84, 42, 116, 0.11); }
.mx-hiw__pill--warn { background: var(--mx-amber-a12); color: var(--mx-amber); }

.mx-hiw__field {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  width: 100%;
}
.mx-hiw__label {
  font-size: 12px;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.012em;
  color: var(--mx-body);
  white-space: nowrap;
}
.mx-hiw__input {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border-radius: 10px;
  background: var(--mx-offwhite);
  box-shadow: inset 0 0 0 1px rgba(21, 15, 24, 0.16);
  font-size: 14px;
  line-height: 1.2;
  letter-spacing: -0.012em;
  color: var(--mx-ink);
  white-space: nowrap;
}
.mx-hiw__input--split { justify-content: space-between; }
.mx-hiw__input small { font-size: 12.5px; line-height: 1.2; letter-spacing: -0.012em; color: var(--mx-muted); }
.mx-hiw__avatar {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: var(--mx-brand-tint-2);
  color: var(--mx-brand-hover);
  font-size: 9px;
  font-weight: 600;
  line-height: 1;
}
.mx-hiw__row2 {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
}
.mx-hiw__row2 > .mx-hiw__field { flex: 1 0 0; width: 1px; }
.mx-hiw__chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  width: 100%;
}
.mx-hiw__chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  background: var(--mx-white);
  box-shadow: inset 0 0 0 1px rgba(21, 15, 24, 0.16);
  color: var(--mx-body);
  font-size: 13px;
  line-height: 1;
  letter-spacing: -0.012em;
  white-space: nowrap;
}
.mx-hiw__chip svg { width: 15px; height: 15px; color: var(--mx-ink); }
.mx-hiw__chip.is-off { color: var(--mx-muted); border-style: dashed; }

.mx-hiw svg {
  flex: none;
  display: block;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.mx-hiw__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0 16px;
  border-radius: 999px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
}
.mx-hiw__btn svg { width: 14px; height: 14px; }
.mx-hiw__btn--primary { background: var(--mx-brand); color: var(--mx-white); }
.mx-hiw__btn--ghost { background: var(--mx-white); color: var(--mx-ink); box-shadow: inset 0 0 0 1px rgba(21, 15, 24, 0.16); }
.mx-hiw__btn--issue { width: 100%; height: 40px; font-size: 14px; letter-spacing: -0.01em; }
.mx-hiw__btn--sm { height: 36px; font-size: 13.5px; letter-spacing: -0.01em; }
.mx-hiw__btn--md { height: 38px; font-size: 13.5px; letter-spacing: -0.01em; }
.mx-hiw__btn--grow { flex: 1 0 0; width: 1px; }

/* the new account, in the portal card design, pinned bottom-right */
.mx-hiw__mini {
  position: absolute;
  right: 16px;
  bottom: -8px;
  z-index: 2;
  width: 292px;
  transform: rotate(-4deg);
  filter: drop-shadow(0 16px 24px rgba(33, 16, 47, 0.22));
}

/* 02 spend */
.mx-hiw__feed-wrap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  width: 100%;
}
.mx-hiw__sheet--feed {
  flex: 1 0 0;
  width: 1px;
  min-width: 250px;
  padding: 20px 0;
}
.mx-hiw__sheet-title--pad { padding: 0 20px; }
.mx-hiw__feed { display: flex; flex-direction: column; width: 100%; }
.mx-hiw__feed-row {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 20px;
}
.mx-hiw__feed-row + .mx-hiw__feed-row { border-top: 1px solid var(--mx-line); }
.mx-hiw__feed-row.is-hl { background: rgba(84, 42, 116, 0.09); }
.mx-hiw__logo {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--mx-surface);
  color: var(--mx-body);
}
.mx-hiw__logo svg { width: 15px; height: 15px; }
.mx-hiw__feed-text { display: flex; flex-direction: column; gap: 1px; flex: 1 0 0; width: 1px; }
.mx-hiw__feed-text b { font-size: 13px; font-weight: 500; line-height: 1.25; letter-spacing: -0.012em; color: var(--mx-ink); }
.mx-hiw__feed-text small { font-size: 11.5px; line-height: 1.3; letter-spacing: -0.012em; color: var(--mx-muted); }
.mx-hiw__feed-amt { font-size: 13px; font-weight: 500; line-height: 1.2; letter-spacing: -0.012em; color: var(--mx-ink); white-space: nowrap; }

.mx-hiw__receipt {
  position: relative;
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  width: 210px;
  padding: 16px 16px 20px;
  border-radius: 6px;
  background: #fefdff;
  box-shadow: 0 1px 2px 0 rgba(52, 40, 10, 0.08), 0 16px 30px -16px rgba(52, 40, 10, 0.35);
  transform: rotate(1.5deg);
}
.mx-hiw__receipt-head {
  width: 100%;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.012em;
  text-align: center;
  color: var(--mx-ink);
}
.mx-hiw__receipt-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  font-family: var(--mx-mono);
  font-size: 11.5px;
  line-height: 1.3;
  color: var(--mx-ink);
  white-space: pre;
}
.mx-hiw__receipt-total { font-size: 13px; font-weight: 600; }
.mx-hiw__receipt-rule { display: block; width: 100%; height: 1px; border-top: 1px dashed var(--mx-line-strong); }
.mx-hiw__receipt-status { display: flex; align-items: center; width: 100%; padding-top: 6px; }
.mx-hiw__zigzag {
  position: absolute;
  left: 0;
  bottom: -6px;
  width: 210px;
  height: 6px;
  pointer-events: none;
}
.mx-hiw__zigzag i {
  position: absolute;
  top: -4px;
  width: 8px;
  height: 8px;
  background: #fefdff;
  transform: rotate(45deg);
}

/* 03 approve */
.mx-hiw__msg { display: flex; align-items: flex-start; gap: 10px; width: 100%; }
.mx-hiw__msg--reply { position: relative; padding-top: 12px; border-top: 1px solid var(--mx-line); }
.mx-hiw__msg-avatar {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
}
.mx-hiw__msg-avatar--app { background: var(--mx-ink); color: var(--mx-paper); }
.mx-hiw__msg-avatar--pr { background: var(--mx-blue-soft); color: var(--mx-blue); }
.mx-hiw__msg-body { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; flex: 1 0 0; width: 1px; }
.mx-hiw__msg-name { display: flex; align-items: center; gap: 6px; }
.mx-hiw__msg-name b { font-size: 13px; font-weight: 700; line-height: 1.3; letter-spacing: -0.012em; color: var(--mx-ink); white-space: nowrap; }
.mx-hiw__msg-name small { font-size: 11.5px; line-height: 1.3; letter-spacing: -0.012em; color: var(--mx-muted); white-space: nowrap; }
.mx-hiw__msg-text { font-size: 14px; line-height: 1.4; letter-spacing: -0.012em; color: var(--mx-ink); }
.mx-hiw__request {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  width: 100%;
  padding: 12px 14px;
  border-left: 3px solid var(--mx-brand);
  border-radius: 10px;
  background: var(--mx-offwhite);
  box-shadow: inset 0 0 0 1px rgba(21, 15, 24, 0.16);
}
.mx-hiw__request-amt { font-size: 22px; font-weight: 600; line-height: 1.2; letter-spacing: -0.03em; color: var(--mx-ink); }
.mx-hiw__request-desc { font-size: 13px; line-height: 1.4; letter-spacing: -0.012em; color: var(--mx-body); }
.mx-hiw__check {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 26px;
  font-size: 12.5px;
  line-height: 1.3;
  letter-spacing: -0.012em;
  color: var(--mx-body);
}
.mx-hiw__check svg { width: 16px; height: 16px; color: var(--mx-brand); }
.mx-hiw__check.is-warn svg { color: var(--mx-amber); }
.mx-hiw__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; width: 100%; }
.mx-hiw__actions--close { flex-wrap: nowrap; }

/* 04 close */
.mx-hiw__progress { display: flex; flex-direction: column; gap: 8px; width: 100%; }
.mx-hiw__progress-row { display: flex; align-items: flex-end; justify-content: space-between; width: 100%; }
.mx-hiw__pct { font-size: 34px; font-weight: 600; line-height: 1; letter-spacing: -0.04em; color: var(--mx-ink); }
.mx-hiw__ready { font-size: 13.5px; line-height: 1.3; letter-spacing: -0.012em; color: var(--mx-body); }
.mx-hiw__track { display: flex; width: 100%; height: 10px; overflow: clip; border-radius: 5px; background: var(--mx-surface); }
.mx-hiw__track i { display: block; height: 10px; border-radius: 5px; background: var(--mx-brand); }
.mx-hiw__checklist { display: flex; flex-direction: column; gap: 2px; width: 100%; }
.mx-hiw__item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 9px 0;
}
.mx-hiw__item + .mx-hiw__item { border-top: 1px solid var(--mx-line); }
.mx-hiw__item svg { width: 18px; height: 18px; color: var(--mx-brand); }
.mx-hiw__item.is-warn svg { color: var(--mx-amber); }
.mx-hiw__item-text { flex: 1 0 0; width: 1px; font-size: 13.5px; line-height: 1.3; letter-spacing: -0.012em; color: var(--mx-ink); }
.mx-hiw__item-count { font-family: var(--mx-mono); font-size: 11.5px; line-height: 1.3; color: var(--mx-muted); white-space: pre; }

/* ---------- panel motion (plays when a panel mounts, i.e. on every tab switch) ---------- */
@keyframes mx-hiw-up { from { opacity: 0; translate: 0 14px; } }
@keyframes mx-hiw-in-l { from { opacity: 0; translate: -14px 0; } }
@keyframes mx-hiw-card-in { from { opacity: 0; translate: 40px 30px; } }
@keyframes mx-hiw-float { 50% { translate: 0 -6px; } }
@keyframes mx-hiw-print { from { opacity: 0; translate: 0 40px; clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 0 -20% 0); } }
@keyframes mx-hiw-fill { from { width: 0; } }
@keyframes mx-hiw-dash { 50% { box-shadow: 0 0 0 4px var(--mx-brand-a11); } }
@keyframes mx-hiw-hl { 0%, 100% { background-color: transparent; } 30% { background-color: var(--mx-brand-a07); } }

.mx-hiw__stage .mx-hiw__panel > * { visibility: hidden; }
.mx-hiw__stage.is-in .mx-hiw__panel > * { visibility: visible; }
.mx-hiw__stage.is-in .mx-hiw__sheet > *,
.mx-hiw__stage.is-in .mx-hiw__feed-row,
.mx-hiw__stage.is-in .mx-hiw__check,
.mx-hiw__stage.is-in .mx-hiw__item { animation: mx-hiw-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both; }
.mx-hiw__stage.is-in .mx-hiw__sheet > :nth-child(2) { animation-delay: 0.07s; }
.mx-hiw__stage.is-in .mx-hiw__sheet > :nth-child(3) { animation-delay: 0.14s; }
.mx-hiw__stage.is-in .mx-hiw__sheet > :nth-child(4) { animation-delay: 0.21s; }
.mx-hiw__stage.is-in .mx-hiw__sheet > :nth-child(5) { animation-delay: 0.28s; }
.mx-hiw__stage.is-in .mx-hiw__sheet > :nth-child(6) { animation-delay: 0.35s; }

/* 01: the account card arrives, then floats; the "+ USD" chip invites a click */
.mx-hiw__stage.is-in .mx-hiw__mini { animation: mx-hiw-card-in 0.7s 0.45s cubic-bezier(0.22, 1, 0.36, 1) both, mx-hiw-float 5s 1.2s ease-in-out infinite; }
.mx-hiw__stage.is-in .mx-hiw__chip.is-off { animation: mx-hiw-dash 1.8s 0.9s ease-in-out infinite; }

/* 02: rows slide in one by one, the newest flashes, the receipt prints up */
.mx-hiw__stage.is-in .mx-hiw__feed-row { animation-name: mx-hiw-in-l; }
.mx-hiw__stage.is-in .mx-hiw__feed-row:nth-child(1) { animation: mx-hiw-in-l 0.5s 0.15s cubic-bezier(0.22, 1, 0.36, 1) both, mx-hiw-hl 1.6s 0.7s ease both; }
.mx-hiw__stage.is-in .mx-hiw__feed-row:nth-child(2) { animation-delay: 0.25s; }
.mx-hiw__stage.is-in .mx-hiw__feed-row:nth-child(3) { animation-delay: 0.35s; }
.mx-hiw__stage.is-in .mx-hiw__feed-row:nth-child(4) { animation-delay: 0.45s; }
.mx-hiw__stage.is-in .mx-hiw__receipt { animation: mx-hiw-print 0.9s 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }

/* 03: the request, its checks one by one, then the reply */
.mx-hiw__stage.is-in .mx-hiw__check:nth-of-type(1) { animation-delay: 0.45s; }
.mx-hiw__stage.is-in .mx-hiw__check:nth-of-type(2) { animation-delay: 0.6s; }
.mx-hiw__stage.is-in .mx-hiw__check:nth-of-type(3) { animation-delay: 0.75s; }
.mx-hiw__stage.is-in .mx-hiw__msg--reply { animation-delay: 1.3s; }

/* 04: progress fills, checklist ticks in */
.mx-hiw__stage.is-in .mx-hiw__track i { animation: mx-hiw-fill 1.3s 0.25s cubic-bezier(0.65, 0, 0.35, 1) both; }
.mx-hiw__stage.is-in .mx-hiw__item:nth-child(1) { animation-delay: 0.35s; }
.mx-hiw__stage.is-in .mx-hiw__item:nth-child(2) { animation-delay: 0.5s; }
.mx-hiw__stage.is-in .mx-hiw__item:nth-child(3) { animation-delay: 0.65s; }
.mx-hiw__stage.is-in .mx-hiw__item:nth-child(4) { animation-delay: 0.8s; }

@media (prefers-reduced-motion: reduce) {
  .mx-hiw__stage .mx-hiw__panel > * { visibility: visible; }
  .mx-hiw__stage.is-in *,
  .mx-hiw__stage.is-in .mx-hiw__mini { animation: none !important; }
}

@media (max-width: 1199.98px) {
  .mx-hiw { padding: 104px 32px; }
  .mx-hiw__stage { flex: 1 1 100%; max-width: none; }
}
@media (max-width: 809.98px) {
  .mx-hiw__input--split small { display: none; }
  .mx-hiw { padding: 72px 20px; }
  .mx-hiw__header { gap: 16px; padding-bottom: 40px; }
}
</style>
