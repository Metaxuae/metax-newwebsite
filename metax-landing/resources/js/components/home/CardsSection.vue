<script setup>
// "Multi-currency accounts": copy column (eyebrow x -40 appear, split-word H2, lead, three bullets) beside
// an interactive accounts widget built on the Metax portal's account card:
//  - a segmented currency switcher (flag + code, sliding highlight) picks GBP / EUR / USD / AED
//  - the portal-style account card for that currency (flag, rail, balance with show/hide, favourite star,
//    account number / IBAN with copy, status, Acc Details, View) slides in front of a stack of the others
//  - Payment rail switch for the selected account (UK Faster Payments / SEPA Payments / ACH Transfer /
//    Local AED Transfer), remembered per account; switched off, the card frosts and shows "Paused"
//  - Instant alerts: tween switch
//  - Low balance alert stepper (in the selected currency); the bar shows the alert level against the balance
// Autoplay: GBP -> EUR -> USD -> AED every 4s while on screen (a thin timer runs under the selected
// currency); hovering pauses it, and any click or key press on the widget hands control to the visitor.
// On each switch the balance counts up. All figures are illustrative: balances and account numbers are demo values with masked digits.
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import SplitWords from '@/motion/SplitWords.vue'
import { animate, prefersReducedMotion, EASE } from '@/motion/index.js'
import { FLAGS } from './flags.js'

const ICONS = {
  lock: '<path d="M 0.75 12 C 0.33 12 0 11.66 0 11.25 L 0 0.75 C 0 0.33 0.33 0 0.75 0 L 15.75 0 C 16.16 0 16.5 0.33 16.5 0.75 L 16.5 11.25 C 16.5 11.66 16.16 12 15.75 12 Z" transform="translate(3.75 8.25)"/><path d="M 0 6.75 L 0 3.75 C 0 1.67 1.67 0 3.75 0 C 5.82 0 7.5 1.67 7.5 3.75 L 7.5 6.75" transform="translate(8.25 1.5)"/><path d="M 0 1.87 C 0 0.83 0.83 0 1.87 0 C 2.91 0 3.75 0.83 3.75 1.87 C 3.75 2.91 2.91 3.75 1.87 3.75 C 0.83 3.75 0 2.91 0 1.87 Z" transform="translate(10.12 11.25)"/><path d="M 0 0 L 0 2.25" transform="translate(12 15)"/>',
  sliders: '<path d="M 0 2.25 C 0 1.00 1.00 0 2.25 0 C 3.49 0 4.5 1.00 4.5 2.25 C 4.5 3.49 3.49 4.5 2.25 4.5 C 1.00 4.5 0 3.49 0 2.25 Z" transform="translate(7.5 5.25)"/><path d="M 0 2.25 C 0 1.00 1.00 0 2.25 0 C 3.49 0 4.5 1.00 4.5 2.25 C 4.5 3.49 3.49 4.5 2.25 4.5 C 1.00 4.5 0 3.49 0 2.25 Z" transform="translate(13.5 14.25)"/><path d="M 0 0 L 8.25 0" transform="translate(12 7.5)"/><path d="M 0 0 L 3.75 0" transform="translate(3.75 7.5)"/><path d="M 0 0 L 2.25 0" transform="translate(18 16.5)"/><path d="M 0 0 L 9.75 0" transform="translate(3.75 16.5)"/>',
  coins: '<path d="M 0 3.37 C 0 1.51 3.35 0 7.5 0 C 11.64 0 15 1.51 15 3.37 C 15 5.23 11.64 6.75 7.5 6.75 C 3.35 6.75 0 5.23 0 3.37 Z" transform="translate(1.5 4.5)"/><path d="M 0 0 L 0 3.75 C 0 5.61 3.35 7.12 7.5 7.12 C 11.64 7.12 15 5.61 15 3.75 L 15 0" transform="translate(1.5 7.87)"/><path d="M 0 0 L 0 3.75" transform="translate(6 10.96)"/><path d="M 6.32 0 C 9.74 0.31 12.32 1.67 12.32 3.30 C 12.32 5.17 8.96 6.68 4.82 6.68 C 2.98 6.68 1.30 6.38 0 5.89" transform="translate(10.17 9.06)"/><path d="M 0 2.55 L 0 3.75 C 0 5.61 3.35 7.12 7.5 7.12 C 11.64 7.12 15 5.61 15 3.75 L 15 0" transform="translate(7.5 12.37)"/><path d="M 0 0 L 0 3.75" transform="translate(18 15.46)"/><path d="M 0 0 L 0 8.25" transform="translate(12 10.96)"/>',
  minus: '<path d="M 0 0 L 16.5 0" transform="translate(3.75 12)"/>',
  plus: '<path d="M 0 0 L 16.5 0" transform="translate(3.75 12)"/><path d="M 0 0 L 0 16.5" transform="translate(12 3.75)"/>',
  snowflake: '<path d="M12 2.5v19M9.5 3.75 12 6.25l2.5-2.5M9.5 20.25 12 17.75l2.5 2.5"/><g transform="rotate(60 12 12)"><path d="M12 2.5v19M9.5 3.75 12 6.25l2.5-2.5M9.5 20.25 12 17.75l2.5 2.5"/></g><g transform="rotate(120 12 12)"><path d="M12 2.5v19M9.5 3.75 12 6.25l2.5-2.5M9.5 20.25 12 17.75l2.5 2.5"/></g>',
  eye: '<path d="M2.25 12s3.6-6.75 9.75-6.75S21.75 12 21.75 12s-3.6 6.75-9.75 6.75S2.25 12 2.25 12Z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 5.36A9.9 9.9 0 0 1 12 5.25c6.15 0 9.75 6.75 9.75 6.75a17.6 17.6 0 0 1-3.04 3.9M6.6 6.62C3.97 8.33 2.25 12 2.25 12s3.6 6.75 9.75 6.75a9.6 9.6 0 0 0 4.2-.96"/><path d="M9.88 9.88a3 3 0 0 0 4.24 4.24"/>',
  copy: '<rect x="8.25" y="8.25" width="12" height="12" rx="2"/><path d="M15.75 8.25V5.25a1.5 1.5 0 0 0-1.5-1.5h-9a1.5 1.5 0 0 0-1.5 1.5v9a1.5 1.5 0 0 0 1.5 1.5h3"/>',
  check: '<path d="m5.25 12.75 4.5 4.5 9-10.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.25M12 7.75v.01"/>',
  arrow: '<path d="M4.5 12h15m0 0-5.25-5.25M19.5 12l-5.25 5.25"/>',
}
const STAR = 'M12 3.4l2.62 5.31 5.86.85-4.24 4.13 1 5.84L12 16.77l-5.24 2.76 1-5.84-4.24-4.13 5.86-.85Z'
const SPRING = { type: 'spring', bounce: 0.2, duration: 0.4 }
const TWEEN = { duration: 0.24, ease: EASE }

const bullets = [
  { icon: 'lock', title: 'Secure and Compliant', text: 'Advanced encryption, with client funds held by regulated banking partners.' },
  { icon: 'sliders', title: 'Multi-Account Access', text: 'Manage every currency account in one place, on the web or in the app.' },
  { icon: 'coins', title: 'Transparent Exchange Rates', text: 'Convert in real time, with the exchange rate shown before you send.' },
]

// Demo accounts in the portal's card format (illustrative balances; masked, non-real account numbers).
const accounts = [
  { code: 'GBP', flag: 'gb', rail: 'UK Faster', railName: 'UK Faster Payments', railSub: 'Send and receive GBP in seconds', symbol: '£', balance: 24860.4, numLabel: 'Account No/IBAN', number: 'GB•• •••• •••• •••• 4821', limitStep: 1 },
  { code: 'EUR', flag: 'eu', rail: 'SEPA Instant', railName: 'SEPA Payments', railSub: 'Euro transfers across the SEPA zone', symbol: '€', balance: 18240.75, numLabel: 'IBAN', number: '•••• •••• •••• •••• 7305', limitStep: 1 },
  { code: 'USD', flag: 'us', rail: 'ACH · Fedwire', railName: 'ACH Transfer', railSub: 'Domestic US dollar transfers', symbol: '$', balance: 32915, numLabel: 'Account No', number: '•••• •••• 2290', limitStep: 1 },
  { code: 'AED', flag: 'ae', rail: 'UAE Local', railName: 'Local AED Transfer', railSub: 'Same-day dirham transfers in the UAE', symbol: 'AED', balance: 61480.2, numLabel: 'IBAN', number: 'AE•• •••• •••• •••• 6614', limitStep: 3.5 },
]
// low balance alert levels (scaled for AED)
const LEVELS = [1000, 2500, 5000, 10000, 20000]

const active = ref(0)
const dir = ref(1)
const showBalance = ref(true)
const starred = ref([true, false, false, false])
const copied = ref(false)
const railOn = ref([true, true, true, true])
const alerts = ref(true)
const levelIdx = ref(2)

const acct = computed(() => accounts[active.value])
// the two cards peeking behind the front one: the next currencies in order
const behind = computed(() => [1, 2].map((k) => accounts[(active.value + k) % accounts.length]))
const frozen = computed(() => !railOn.value[active.value])
const level = computed(() => LEVELS[levelIdx.value] * acct.value.limitStep)
// bar: how much of the balance sits above the alert level (gold when the cushion gets thin)
const ratio = computed(() => Math.min(level.value / acct.value.balance, 1))
const fillColor = computed(() => (ratio.value >= 0.8 ? '#c23b2e' : ratio.value >= 0.5 ? '#d79a3b' : '#542a74'))

const fmt = (n, d = 2) => n.toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d })
const amount = (a, n, d) => `${a.symbol} ${fmt(n, d)}`

// ---------- autoplay ----------
const widget = ref(null)
const auto = ref(true) // until the visitor interacts
const inView = ref(false)
const hovering = ref(false)
const tick = ref(0) // re-keys the timer bar so its animation restarts
let viewIo = null
function next() {
  if (!auto.value) return
  select((active.value + 1) % accounts.length)
  tick.value++
}
function takeOver() {
  auto.value = false
}

// balance count-up on each switch
const shown = ref(accounts[0].balance)
let countRaf = 0
watch(active, () => {
  cancelAnimationFrame(countRaf)
  const to = acct.value.balance
  if (prefersReducedMotion()) {
    shown.value = to
    return
  }
  const from = to * 0.82
  const t0 = performance.now()
  const stepFn = (t) => {
    const k = Math.min(1, (t - t0) / 700)
    shown.value = from + (to - from) * (1 - Math.pow(1 - k, 3))
    if (k < 1) countRaf = requestAnimationFrame(stepFn)
  }
  countRaf = requestAnimationFrame(stepFn)
})

function select(i) {
  if (i === active.value) return
  dir.value = i > active.value ? 1 : -1
  active.value = i
  copied.value = false
}
function onSwitchKey(e) {
  const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
  if (!d) return
  e.preventDefault()
  const i = (active.value + d + accounts.length) % accounts.length
  select(i)
  e.currentTarget.querySelectorAll('button')[i]?.focus()
}
let copyTimer = null
function copyNumber() {
  navigator.clipboard?.writeText(acct.value.number).catch(() => {})
  copied.value = true
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => (copied.value = false), 1600)
}

const railKnob = ref(null)
const railSwitch = ref(null)
const alertKnob = ref(null)
const alertSwitch = ref(null)
const fill = ref(null)
const running = []

function run(el, kf, opts) {
  if (!el) return
  const a = animate(el, kf, prefersReducedMotion() ? { duration: 0 } : opts)
  running.push(a)
}
function setSwitch(sw, knob, on, opts) {
  run(knob, { x: on ? 14 : 0 }, opts)
  run(sw, { backgroundColor: on ? '#542a74' : '#ebe7ee' }, opts)
}

// rail switch follows the selected account: springs when toggled, snaps when the account changes
watch(() => railOn.value[active.value], (v) => setSwitch(railSwitch.value, railKnob.value, v, SPRING))
watch(active, () => setSwitch(railSwitch.value, railKnob.value, railOn.value[active.value], { duration: 0 }))
watch(alerts, (v) => setSwitch(alertSwitch.value, alertKnob.value, v, TWEEN))
watch([levelIdx, active], () => run(fill.value, { width: ratio.value * 100 + '%', backgroundColor: fillColor.value }, SPRING))

function toggleRail() {
  railOn.value[active.value] = !railOn.value[active.value]
}
function step(d) {
  levelIdx.value = Math.max(0, Math.min(LEVELS.length - 1, levelIdx.value + d))
}

onMounted(() => {
  if (prefersReducedMotion()) auto.value = false
  viewIo = new IntersectionObserver(([en]) => (inView.value = en.isIntersecting), { threshold: 0.35 })
  viewIo.observe(widget.value)
  setSwitch(railSwitch.value, railKnob.value, true, { duration: 0 })
  setSwitch(alertSwitch.value, alertKnob.value, alerts.value, { duration: 0 })
  if (fill.value) {
    fill.value.style.width = ratio.value * 100 + '%'
    fill.value.style.backgroundColor = fillColor.value
  }
})
onBeforeUnmount(() => {
  viewIo?.disconnect()
  cancelAnimationFrame(countRaf)
  running.forEach((a) => a.stop?.())
  clearTimeout(copyTimer)
})
</script>

<template>
  <section class="mx-cards" data-section="cards" data-anchor="multi-currency">
    <div class="mx-cards__container">
      <div class="mx-cards__copy">
        <p v-appear="{ x: -40, y: 0, duration: 0.7, amount: 0.1 }" class="mx-eyebrow">Multi-currency accounts</p>
        <h2 class="mx-h2 mx-cards__title"><SplitWords text="One account for every currency you trade in." /></h2>
        <p class="mx-lead">Hold, send and receive GBP, EUR, USD and AED from one platform. Every account carries its own details, its own payment rails and its own limits.</p>
        <ul class="mx-cards__bullets">
          <li v-for="b in bullets" :key="b.title" class="mx-cards__bullet">
            <span class="mx-cards__bullet-icon"><svg viewBox="0 0 24 24" v-html="ICONS[b.icon]"></svg></span>
            <span class="mx-cards__bullet-text">
              <b>{{ b.title }}</b>
              <span>{{ b.text }}</span>
            </span>
          </li>
        </ul>
      </div>

      <div
        ref="widget"
        class="mx-cards__widget"
        @pointerenter="hovering = true"
        @pointerleave="hovering = false"
        @click.capture="takeOver"
        @keydown.capture="takeOver"
      >
        <div class="mx-cards__head">
          <div class="mx-cards__name">
            <b>Your accounts</b>
            <span>4 currencies · 1 login</span>
          </div>
          <span class="mx-cards__demo">Illustrative</span>
        </div>

        <!-- currency switcher -->
        <div
          class="mx-cur"
          role="radiogroup"
          aria-label="Account currency"
          :style="{ '--mx-cur-i': active }"
          @keydown="onSwitchKey"
        >
          <span class="mx-cur__glider" aria-hidden="true">
            <span
              v-if="auto"
              :key="tick"
              class="mx-cur__timer"
              :class="{ 'is-paused': !inView || hovering }"
              @animationend="next"
            ></span>
          </span>
          <button
            v-for="(a, i) in accounts"
            :key="a.code"
            type="button"
            role="radio"
            class="mx-cur__opt"
            :class="{ 'is-active': active === i }"
            :aria-checked="active === i"
            :tabindex="active === i ? 0 : -1"
            @click="select(i)"
          >
            <span class="mx-cur__flag" aria-hidden="true">
              <svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[a.flag]"></svg>
            </span>
            <span>{{ a.code }}</span>
          </button>
        </div>

        <!-- account card stack -->
        <div class="mx-stack" :style="{ '--mx-dir': dir }">
          <div
            v-for="(b, k) in behind"
            :key="'ghost-' + b.code"
            class="mx-stack__ghost"
            :class="`mx-stack__ghost--${k + 1}`"
            aria-hidden="true"
          >
            <span class="mx-acct__flag mx-acct__flag--sm">
              <svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[b.flag]"></svg>
            </span>
            <span class="mx-stack__ghost-label">{{ b.code }} - {{ b.rail }}</span>
          </div>

          <Transition name="mx-acct">
            <article
              :key="acct.code"
              class="mx-acct"
              :class="{ 'is-frozen': frozen }"
              :aria-label="`${acct.code} account (illustrative)`"
            >
              <div class="mx-acct__top">
                <span class="mx-acct__flag" aria-hidden="true">
                  <svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[acct.flag]"></svg>
                </span>
                <div class="mx-acct__id">
                  <span class="mx-acct__rail">{{ acct.code }} - {{ acct.rail }}</span>
                  <span class="mx-acct__bal">
                    <b>{{ showBalance ? amount(acct, shown) : '********' }}</b>
                    <button
                      type="button"
                      class="mx-acct__icon-btn"
                      :aria-label="showBalance ? 'Hide balance' : 'Show balance'"
                      @click="showBalance = !showBalance"
                    >
                      <svg viewBox="0 0 24 24" v-html="showBalance ? ICONS.eyeOff : ICONS.eye"></svg>
                    </button>
                  </span>
                </div>
                <button
                  type="button"
                  class="mx-acct__star"
                  :class="{ 'is-on': starred[active] }"
                  :aria-pressed="starred[active]"
                  aria-label="Favourite account"
                  @click="starred[active] = !starred[active]"
                >
                  <svg viewBox="0 0 24 24"><path :d="STAR" /></svg>
                </button>
              </div>

              <div class="mx-acct__num">
                <span class="mx-acct__num-label">{{ acct.numLabel }}</span>
                <span class="mx-acct__num-row">
                  <b>{{ acct.number }}</b>
                  <button type="button" class="mx-acct__icon-btn" :aria-label="copied ? 'Copied' : 'Copy account number'" @click="copyNumber">
                    <svg viewBox="0 0 24 24" v-html="copied ? ICONS.check : ICONS.copy"></svg>
                  </button>
                  <Transition name="mx-tip"><span v-if="copied" class="mx-acct__tip">Copied</span></Transition>
                </span>
              </div>

              <div class="mx-acct__foot">
                <span class="mx-acct__status" :class="{ 'is-paused': frozen }"><i></i>{{ frozen ? 'Paused' : 'Active' }}</span>
                <span class="mx-acct__details"><svg viewBox="0 0 24 24" v-html="ICONS.info"></svg>Acc Details</span>
                <span class="mx-acct__view">View <svg viewBox="0 0 24 24" v-html="ICONS.arrow"></svg></span>
              </div>

              <div class="mx-acct__frost" :aria-hidden="!frozen">
                <svg viewBox="0 0 24 24" v-html="ICONS.snowflake"></svg>
                <b>{{ acct.railName }} paused</b>
              </div>
            </article>
          </Transition>
        </div>

        <div class="mx-cards__rules">
          <div class="mx-cards__row">
            <span class="mx-cards__row-text"><b>{{ acct.railName }}</b><span>{{ railOn[active] ? acct.railSub : 'Paused for this account' }}</span></span>
            <button
              ref="railSwitch"
              type="button"
              role="switch"
              class="mx-cards__switch"
              :class="{ 'is-on': railOn[active] }"
              :aria-checked="railOn[active]"
              :aria-label="acct.railName"
              @click="toggleRail"
            ><i ref="railKnob"></i></button>
          </div>
          <div class="mx-cards__row">
            <span class="mx-cards__row-text"><b>Instant Alerts</b><span>Notify on every transaction</span></span>
            <button
              ref="alertSwitch"
              type="button"
              role="switch"
              class="mx-cards__switch"
              :class="{ 'is-on': alerts }"
              :aria-checked="alerts"
              aria-label="Instant alerts"
              @click="alerts = !alerts"
            ><i ref="alertKnob"></i></button>
          </div>
          <div class="mx-cards__row">
            <span class="mx-cards__row-text"><b>Low Balance Alert</b><span>Notify me when the balance falls below</span></span>
            <div class="mx-cards__stepper">
              <button type="button" aria-label="Lower alert level" :disabled="levelIdx === 0" @click="step(-1)"><svg viewBox="0 0 24 24" v-html="ICONS.minus"></svg></button>
              <span aria-live="polite">{{ amount(acct, level, 0) }}</span>
              <button type="button" aria-label="Raise alert level" :disabled="levelIdx === LEVELS.length - 1" @click="step(1)"><svg viewBox="0 0 24 24" v-html="ICONS.plus"></svg></button>
            </div>
          </div>
          <div class="mx-cards__bar"><i ref="fill"></i></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-cards {
  padding: 0 40px 128px;
  background: var(--mx-paper);
}
.mx-cards__container {
  display: flex;
  align-items: center;
  gap: 48px; /* copy | 620px widget, same as How It Works so the two visuals line up */
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.mx-cards__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  flex: 1 0 0;
  width: 1px;
}
.mx-cards__title { width: 100%; }
.mx-cards__bullets {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  margin: 0;
  padding: 8px 0 0;
  list-style: none;
}
.mx-cards__bullet { display: flex; align-items: flex-start; gap: 12px; }
.mx-cards__bullet-icon {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  background: rgba(84, 42, 116, 0.09);
  color: var(--mx-brand);
}
.mx-cards__bullet-icon svg { width: 17px; height: 17px; }
.mx-cards__bullet-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1 0 0;
  width: 1px;
  font-size: 15.5px;
  letter-spacing: -0.012em;
}
.mx-cards__bullet-text b { font-weight: 600; line-height: 1.3; color: var(--mx-ink); }
.mx-cards__bullet-text span { line-height: 1.55; color: var(--mx-body); }

.mx-cards svg {
  flex: none;
  display: block;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* widget */
.mx-cards__widget {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: none;
  width: 620px;
  padding: 28px 32px 32px;
  box-sizing: border-box;
  overflow: clip;
  border-radius: 26px;
  background:
    radial-gradient(80% 60% at 85% 10%, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0) 60%),
    linear-gradient(160deg, #e8ddef 0%, #ebdcf3 60%, #ecdff3 100%);
  box-shadow: inset 0 0 0 1px rgba(84, 42, 116, 0.3);
}
.mx-cards__head { display: flex; align-items: center; justify-content: space-between; }
.mx-cards__name { display: flex; flex-direction: column; gap: 2px; }
.mx-cards__name b { font-size: 16px; font-weight: 600; line-height: 1.25; letter-spacing: -0.015em; color: var(--mx-ink); }
.mx-cards__name span { font-family: var(--mx-mono); font-size: 12px; line-height: 1.3; color: var(--mx-muted); }
.mx-cards__demo {
  display: flex;
  align-items: center;
  height: 22px;
  padding: 0 9px;
  border-radius: 999px;
  background: rgba(84, 42, 116, 0.09);
  color: var(--mx-brand);
  font-family: var(--mx-mono);
  font-size: 10.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

/* ---- currency switcher ---- */
.mx-cur {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding: 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.5);
  box-shadow: inset 0 0 0 1px rgba(84, 42, 116, 0.14);
}
.mx-cur__glider {
  position: absolute;
  top: 5px;
  bottom: 5px;
  left: 5px;
  width: calc((100% - 10px) / 4);
  border-radius: 999px;
  background: var(--mx-white);
  box-shadow: 0 6px 16px -8px rgba(84, 42, 116, 0.55), 0 0 0 1px rgba(84, 42, 116, 0.08);
  transform: translateX(calc(var(--mx-cur-i, 0) * 100%));
  transition: transform 0.5s cubic-bezier(0.34, 1.32, 0.5, 1);
}
.mx-cur__timer {
  position: absolute;
  left: 18px;
  right: 18px;
  bottom: 4px;
  height: 2px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--mx-brand-a11);
}
.mx-cur__timer::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--mx-brand);
  transform-origin: left;
  animation: mx-cur-timer-bar 4s linear both; /* its animationend (bubbling from ::after) advances the account */
}
.mx-cur__timer.is-paused::after { animation-play-state: paused; }
@keyframes mx-cur-timer-bar { from { transform: scaleX(0); } }
.mx-cur__opt {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 42px;
  padding: 0 8px;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--mx-body);
  font-family: var(--mx-font);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.01em;
  cursor: pointer;
  transition: color 0.3s var(--mx-ease);
}
.mx-cur__opt:hover { color: var(--mx-ink); }
.mx-cur__opt.is-active { color: var(--mx-ink); }
.mx-cur__opt:focus-visible { outline: 2px solid var(--mx-brand); outline-offset: -2px; }
.mx-cur__flag {
  display: block;
  flex: none;
  width: 24px;
  height: 24px;
  overflow: hidden;
  border-radius: 999px;
  box-shadow: 0 0 0 1px rgba(20, 18, 23, 0.1);
  filter: saturate(0.75);
  opacity: 0.85;
  transition: filter 0.3s, opacity 0.3s, transform 0.4s cubic-bezier(0.34, 1.4, 0.5, 1);
}
.mx-cur__opt.is-active .mx-cur__flag { filter: none; opacity: 1; transform: scale(1.08); }
.mx-cards .mx-cur__flag svg,
.mx-cards .mx-acct__flag svg { width: 100%; height: 100%; stroke: none; }

/* ---- account card stack ---- */
.mx-stack {
  position: relative;
  height: 236px;
}
.mx-stack__ghost {
  position: absolute;
  left: 50%;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
  max-width: 420px;
  height: 190px;
  padding: 3px 18px;
  box-sizing: border-box;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.72);
  box-shadow: inset 0 0 0 1px rgba(84, 42, 116, 0.12);
  color: var(--mx-muted);
  font-size: 11.5px;
  font-weight: 500;
  transform-origin: 50% 0;
  transition: transform 0.5s var(--mx-ease), opacity 0.5s var(--mx-ease);
}
/* front card sits at top 40px; the two behind peek out 20px each above it */
.mx-stack__ghost--1 { top: 40px; transform: translateX(-50%) translateY(-20px) scale(0.95); z-index: 1; background: rgba(255, 255, 255, 0.9); }
.mx-stack__ghost--2 { top: 40px; transform: translateX(-50%) translateY(-40px) scale(0.9); z-index: 0; background: rgba(255, 255, 255, 0.6); }
.mx-stack__ghost-label { padding-top: 0; line-height: 18px; }
.mx-stack__ghost .mx-acct__flag--sm { width: 14px; height: 14px; margin-top: 2px; }

.mx-acct {
  position: absolute;
  top: 40px;
  left: 50%;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 420px;
  padding: 18px 20px 14px;
  box-sizing: border-box;
  overflow: clip;
  border-radius: 18px;
  background: var(--mx-white);
  box-shadow: inset 0 0 0 1px rgba(20, 18, 23, 0.1), 0 24px 44px -22px rgba(84, 42, 116, 0.55), 0 2px 6px rgba(20, 18, 23, 0.05);
  transform: translateX(-50%);
}
.mx-acct__top { display: flex; align-items: center; gap: 14px; }
.mx-acct__flag {
  display: block;
  flex: none;
  width: 52px;
  height: 52px;
  overflow: hidden;
  border-radius: 999px;
  box-shadow: 0 0 0 1px rgba(20, 18, 23, 0.1), 0 4px 10px -4px rgba(20, 18, 23, 0.3);
}
.mx-acct__flag--sm { width: 22px; height: 22px; box-shadow: 0 0 0 1px rgba(20, 18, 23, 0.1); }
.mx-acct__id { display: flex; flex-direction: column; gap: 4px; flex: 1 1 auto; min-width: 0; }
.mx-acct__rail { color: #5f6b7a; font-size: 15px; font-weight: 500; letter-spacing: -0.01em; }
.mx-acct__bal { display: flex; align-items: center; gap: 10px; }
.mx-acct__bal b {
  color: var(--mx-ink);
  font-size: 21px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.mx-acct__icon-btn {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: none;
  color: #4b5563;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
}
.mx-acct__icon-btn:hover { background: var(--mx-offwhite); color: var(--mx-ink); }
.mx-acct__icon-btn svg { width: 18px; height: 18px; }
.mx-acct__icon-btn:focus-visible,
.mx-acct__star:focus-visible { outline: 2px solid var(--mx-brand); outline-offset: 1px; }
.mx-acct__star {
  align-self: flex-start;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: none;
  color: #c9bfd3;
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.34, 1.6, 0.5, 1), color 0.2s;
}
.mx-acct__star svg { width: 22px; height: 22px; }
.mx-cards .mx-acct__star svg { fill: none; stroke: currentColor; stroke-width: 1.6; }
.mx-acct__star.is-on { color: #7e3fc9; }
.mx-cards .mx-acct__star.is-on svg { fill: currentColor; }
.mx-acct__star:active { transform: scale(0.85); }

.mx-acct__num { display: flex; flex-direction: column; gap: 4px; }
.mx-acct__num-label { color: #5f6b7a; font-size: 14px; letter-spacing: -0.01em; }
.mx-acct__num-row { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.mx-acct__num-row b {
  color: var(--mx-ink);
  font-size: 15.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.mx-acct__tip {
  position: absolute;
  right: 34px;
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--mx-ink);
  color: #fff;
  font-size: 11px;
  font-weight: 600;
}

.mx-acct__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid rgba(20, 18, 23, 0.07);
  font-size: 13.5px;
}
.mx-acct__status { display: flex; align-items: center; gap: 8px; color: #374151; font-weight: 600; }
.mx-acct__status i { width: 8px; height: 8px; border-radius: 999px; background: #22c55e; box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.18); }
.mx-acct__status.is-paused i { background: #ef4444; box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.18); }
.mx-acct__details { display: flex; align-items: center; gap: 6px; color: #6b7280; }
.mx-acct__details svg { width: 16px; height: 16px; }
.mx-acct__view { display: flex; align-items: center; gap: 4px; color: #8b95a5; }
.mx-acct__view svg { width: 14px; height: 14px; }

.mx-acct__frost {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: rgba(220, 235, 244, 0.7);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  color: #12384f;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.35s var(--mx-ease);
}
.mx-acct.is-frozen .mx-acct__frost { opacity: 1; }
.mx-acct__frost svg { width: 30px; height: 30px; }
.mx-acct__frost b { font-size: 14px; font-weight: 600; line-height: 1; letter-spacing: -0.01em; }

/* card switch: the new card slides in from the side it was picked on, the old one drops back */
.mx-acct-enter-active { transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease; }
.mx-acct-leave-active { transition: transform 0.4s cubic-bezier(0.4, 0, 0.6, 1), opacity 0.3s ease; }
.mx-acct-enter-from { opacity: 0; transform: translateX(calc(-50% + var(--mx-dir, 1) * 60px)) rotate(calc(var(--mx-dir, 1) * 3deg)); }
.mx-acct-leave-to { opacity: 0; transform: translateX(-50%) translateY(-18px) scale(0.92); }
.mx-tip-enter-active, .mx-tip-leave-active { transition: opacity 0.2s, transform 0.2s; }
.mx-tip-enter-from, .mx-tip-leave-to { opacity: 0; transform: translateY(4px); }

/* ---- rules ---- */
.mx-cards__rules { display: flex; flex-direction: column; gap: 8px; }
.mx-cards__row {
  display: flex;
  align-items: center;
  height: 51px;
  padding: 8px 12px;
  box-sizing: border-box;
  border-radius: 12px;
  background: var(--mx-white);
  box-shadow: inset 0 0 0 1px rgba(21, 15, 24, 0.09);
}
.mx-cards__row-text { display: flex; flex-direction: column; gap: 1px; flex: 1 0 0; width: 1px; }
.mx-cards__row-text b { font-size: 13.5px; font-weight: 500; line-height: 1.35; letter-spacing: -0.01em; color: var(--mx-ink); }
.mx-cards__row-text span { font-size: 12px; line-height: 1.35; color: var(--mx-muted); }

.mx-cards__switch {
  position: relative;
  flex: none;
  width: 36px;
  height: 22px;
  padding: 3px;
  border: 0;
  border-radius: 999px;
  background-color: var(--mx-surface);
  cursor: pointer;
}
.mx-cards__switch::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--mx-line-strong);
  border-radius: inherit;
  pointer-events: none;
  transition: opacity 0.24s var(--mx-ease);
}
.mx-cards__switch.is-on::after { opacity: 0; }
.mx-cards__switch i {
  display: block;
  width: 16px;
  height: 16px;
  border-radius: 999px;
  background: var(--mx-white);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
}
.mx-cards__switch:focus-visible, .mx-cards__stepper button:focus-visible {
  outline: 2px solid var(--mx-brand);
  outline-offset: 3px;
}

.mx-cards__stepper { display: flex; align-items: center; gap: 4px; }
.mx-cards__stepper button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--mx-surface);
  color: var(--mx-ink);
  cursor: pointer;
}
.mx-cards__stepper button:disabled { cursor: default; opacity: 0.5; }
.mx-cards__stepper svg { width: 13px; height: 13px; }
.mx-cards__stepper span {
  min-width: 78px;
  font-family: var(--mx-font);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.01em;
  text-align: center;
  color: var(--mx-ink);
  white-space: nowrap;
}
.mx-cards__bar {
  height: 8px;
  overflow: clip;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.6);
}
.mx-cards__bar i { display: block; height: 100%; border-radius: 4px; }

@media (prefers-reduced-motion: reduce) {
  .mx-cur__glider, .mx-cur__flag, .mx-stack__ghost,
  .mx-acct-enter-active, .mx-acct-leave-active { transition: none; }
}

@media (max-width: 1199.98px) {
  .mx-cards { padding: 0 32px 104px; }
  .mx-cards__container { flex-direction: column; align-items: flex-start; gap: 40px; }
  .mx-cards__copy { flex: none; width: 100%; }
  .mx-cards__widget { width: 100%; max-width: 620px; }
}
@media (max-width: 809.98px) {
  .mx-cards { padding: 0 20px 72px; }
  .mx-cards__widget { padding: 20px 16px 20px; gap: 16px; }
  .mx-cur__opt { gap: 6px; font-size: 13px; padding: 0 4px; }
  .mx-cur__flag { width: 20px; height: 20px; }
  .mx-acct { padding: 16px 16px 12px; }
  .mx-acct__flag { width: 44px; height: 44px; }
  .mx-acct__rail { font-size: 13.5px; }
  .mx-acct__bal b { font-size: 18px; }
  .mx-acct__num-row b { font-size: 13.5px; }
  .mx-acct__foot { font-size: 12.5px; }
  .mx-stack__ghost { max-width: calc(100% - 8px); }
}
</style>
