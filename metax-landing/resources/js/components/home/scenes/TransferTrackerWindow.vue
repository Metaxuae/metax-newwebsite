<script setup>
// "Transfers" scene visual: a live transfer tracker cycling through four illustrative transfers, one per
// currency. For each, a dot travels the route from the sending account to the payee, the timeline ticks
// Sent -> Processing -> Delivered, and the rail used lights up in the strip of payment rails below.
// Runs only while on screen; reduced motion shows the first transfer delivered.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { FLAGS } from '../flags.js'

const TRANSFERS = [
  { from: 'gb', code: 'GBP', to: 'gb', payee: 'Brightline Print Ltd', place: 'United Kingdom', amount: '£1,240.00', rail: 'Faster Payments', speed: 'Arrives in seconds', time: '09:41' },
  { from: 'eu', code: 'EUR', to: 'eu', payee: 'Nordhaus Hosting GmbH', place: 'Germany', amount: '€4,250.00', rail: 'SEPA Instant', speed: 'Arrives in seconds', time: '10:02' },
  { from: 'us', code: 'USD', to: 'us', payee: 'Harbor Supply Inc.', place: 'United States', amount: '$8,600.00', rail: 'Fedwire', speed: 'Same-day settlement', time: '11:15' },
  { from: 'ae', code: 'AED', to: 'ae', payee: 'Oasis Trading LLC', place: 'United Arab Emirates', amount: 'AED 18,400.00', rail: 'Local AED', speed: 'Same-day settlement', time: '12:30' },
]
const RAILS = ['Faster Payments', 'Bacs', 'CHAPS', 'SEPA Instant', 'ACH', 'Fedwire', 'SWIFT', 'Local AED']

const root = ref(null)
const idx = ref(0)
const stage = ref(0) // 0 sent, 1 processing (dot travelling), 2 delivered
let timers = []
let io = null
let running = false

const t = computed(() => TRANSFERS[idx.value])
const later = (ms, fn) => timers.push(setTimeout(fn, ms))

function play() {
  timers.forEach(clearTimeout)
  timers = []
  stage.value = 0
  later(350, () => (stage.value = 1))
  later(2100, () => (stage.value = 2))
  later(4400, () => {
    if (!running) return
    idx.value = (idx.value + 1) % TRANSFERS.length
    play()
  })
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stage.value = 2
    return
  }
  io = new IntersectionObserver(([en]) => {
    if (en.isIntersecting && !running) {
      running = true
      play()
    } else if (!en.isIntersecting && running) {
      running = false
      timers.forEach(clearTimeout)
    }
  }, { threshold: 0.25 })
  io.observe(root.value)
})
onBeforeUnmount(() => {
  running = false
  timers.forEach(clearTimeout)
  io?.disconnect()
})
</script>

<template>
  <div ref="root" class="mx-tt" role="img" :aria-label="`Illustrative transfer tracker: ${t.amount} to ${t.payee} via ${t.rail}`">
    <div class="mx-tt__card" aria-hidden="true">
      <div class="mx-tt__head">
        <b>Transfer tracker</b>
        <span class="mx-tt__live"><i></i>Live</span>
      </div>

      <Transition name="mx-tt-swap" mode="out-in">
        <div :key="idx" class="mx-tt__body">
          <!-- route -->
          <div class="mx-tt__route" :class="`is-${stage}`">
            <span class="mx-tt__end">
              <span class="mx-tt__flag"><svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[t.from]"></svg></span>
              <small>{{ t.code }} account</small>
            </span>
            <span class="mx-tt__line">
              <span class="mx-tt__rail-label">{{ t.rail }}</span>
              <span class="mx-tt__track"><span class="mx-tt__trail"></span></span>
              <span class="mx-tt__dot"></span>
            </span>
            <span class="mx-tt__end">
              <span class="mx-tt__flag"><svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[t.to]"></svg></span>
              <small>{{ t.place }}</small>
            </span>
          </div>

          <!-- amount -->
          <div class="mx-tt__amount">
            <span>
              <small>To {{ t.payee }}</small>
              <b>{{ t.amount }}</b>
            </span>
            <span class="mx-tt__speed">{{ t.speed }}</span>
          </div>

          <!-- timeline -->
          <ol class="mx-tt__steps">
            <li class="is-done">
              <i><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" /></svg></i>
              <span><b>Sent</b><small>{{ t.time }} · confirmed with 2FA</small></span>
            </li>
            <li :class="{ 'is-done': stage >= 2, 'is-now': stage === 1 }">
              <i><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" /></svg></i>
              <span><b>Processing</b><small>via {{ t.rail }}</small></span>
            </li>
            <li :class="{ 'is-done': stage >= 2 }">
              <i><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" /></svg></i>
              <span><b>Delivered</b><small>{{ stage >= 2 ? 'Payee credited' : 'Pending' }}</small></span>
            </li>
          </ol>
        </div>
      </Transition>
    </div>

    <!-- every rail, the one in use lit -->
    <div class="mx-tt__rails" aria-hidden="true">
      <span v-for="r in RAILS" :key="r" :class="{ 'is-on': r === t.rail }">{{ r }}</span>
    </div>
  </div>
</template>

<style scoped>
.mx-tt {
  width: 100%;
  max-width: 500px;
  font-feature-settings: normal;
  text-align: left;
}
.mx-tt *,
.mx-tt *::before,
.mx-tt *::after { box-sizing: border-box; }
.mx-tt svg { fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }

.mx-tt__card {
  overflow: clip;
  border-radius: 22px;
  background: #fff;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08), 0 30px 60px -30px rgba(0, 0, 0, 0.55);
}
.mx-tt__head { display: flex; align-items: center; justify-content: space-between; padding: 20px 24px 0; }
.mx-tt__head b { font-size: 16px; font-weight: 600; letter-spacing: -0.02em; color: var(--mx-ink); }
.mx-tt__live {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 10px;
  border-radius: 999px;
  background: var(--mx-brand-a07);
  color: var(--mx-brand);
  font-size: 12px;
  font-weight: 600;
}
.mx-tt__live i { width: 6px; height: 6px; border-radius: 999px; background: currentColor; animation: mx-tt-blink 1.2s ease-in-out infinite; }
@keyframes mx-tt-blink { 50% { opacity: 0.25; } }

.mx-tt__body { padding: 18px 24px 22px; }
.mx-tt-swap-enter-active,
.mx-tt-swap-leave-active { transition: opacity 0.3s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1); }
.mx-tt-swap-enter-from { opacity: 0; transform: translateX(18px); }
.mx-tt-swap-leave-to { opacity: 0; transform: translateX(-18px); }

/* route */
.mx-tt__route { display: flex; align-items: flex-start; gap: 10px; }
.mx-tt__end { display: flex; flex: none; flex-direction: column; align-items: center; gap: 6px; width: 92px; text-align: center; }
.mx-tt__end small { color: var(--mx-muted); font-size: 11.5px; line-height: 1.25; }
.mx-tt__flag {
  display: block;
  width: 44px;
  height: 44px;
  overflow: hidden;
  border-radius: 999px;
  box-shadow: 0 0 0 3px #fff, 0 0 0 4px rgba(20, 18, 23, 0.1), 0 8px 16px -8px rgba(33, 16, 47, 0.4);
}
.mx-tt__flag svg { display: block; width: 100%; height: 100%; stroke: none; }
.mx-tt__line { position: relative; flex: 1 1 auto; height: 44px; }
.mx-tt__rail-label {
  position: absolute;
  top: -2px;
  left: 50%;
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--mx-brand-tint);
  color: var(--mx-brand);
  font-size: 11.5px;
  font-weight: 600;
  white-space: nowrap;
  transform: translateX(-50%);
}
.mx-tt__track {
  position: absolute;
  top: 27px;
  left: 0;
  right: 0;
  height: 2px;
  background-image: linear-gradient(90deg, var(--mx-line-strong) 50%, transparent 0);
  background-size: 8px 2px;
}
.mx-tt__trail { position: absolute; inset: 0; width: 0; background: var(--mx-brand); }
.mx-tt__dot {
  position: absolute;
  top: 22px;
  left: 0;
  width: 12px;
  height: 12px;
  border-radius: 999px;
  background: var(--mx-brand);
  box-shadow: 0 0 0 4px var(--mx-brand-a11);
}
.mx-tt__route.is-1 .mx-tt__trail { width: 100%; transition: width 1.7s cubic-bezier(0.65, 0, 0.35, 1); }
.mx-tt__route.is-1 .mx-tt__dot { left: calc(100% - 12px); transition: left 1.7s cubic-bezier(0.65, 0, 0.35, 1); }
.mx-tt__route.is-2 .mx-tt__trail { width: 100%; background: #16a34a; }
.mx-tt__route.is-2 .mx-tt__dot { left: calc(100% - 12px); background: #16a34a; box-shadow: 0 0 0 4px rgba(22, 163, 74, 0.18); }

/* amount */
.mx-tt__amount {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin-top: 18px;
  padding: 14px 16px;
  border-radius: 14px;
  background: var(--mx-offwhite);
  box-shadow: inset 0 0 0 1px var(--mx-line);
}
.mx-tt__amount small { display: block; color: var(--mx-muted); font-size: 12px; }
.mx-tt__amount b { display: block; margin-top: 2px; color: var(--mx-ink); font-size: 26px; font-weight: 700; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
.mx-tt__speed { flex: none; color: var(--mx-brand); font-size: 12px; font-weight: 600; white-space: nowrap; }

/* timeline */
.mx-tt__steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 16px 0 0; padding: 0; list-style: none; }
.mx-tt__steps li { display: flex; align-items: flex-start; gap: 8px; opacity: 0.45; transition: opacity 0.35s; }
.mx-tt__steps li.is-done,
.mx-tt__steps li.is-now { opacity: 1; }
.mx-tt__steps i {
  display: grid;
  flex: none;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1.5px var(--mx-line-strong);
  color: #fff;
  transition: background-color 0.3s, box-shadow 0.3s;
}
.mx-tt__steps i svg { width: 13px; height: 13px; stroke-width: 2.6; stroke-dasharray: 20; stroke-dashoffset: 20; transition: stroke-dashoffset 0.35s 0.05s ease; }
.mx-tt__steps li.is-done i { background: var(--mx-brand); box-shadow: none; }
.mx-tt__steps li.is-done i svg { stroke-dashoffset: 0; }
.mx-tt__steps li:last-child.is-done i { background: #16a34a; }
.mx-tt__steps li.is-now i { box-shadow: inset 0 0 0 1.5px var(--mx-brand); animation: mx-tt-ring 0.9s ease-in-out infinite; }
@keyframes mx-tt-ring { 50% { box-shadow: inset 0 0 0 1.5px var(--mx-brand), 0 0 0 4px var(--mx-brand-a11); } }
.mx-tt__steps b { display: block; color: var(--mx-ink); font-size: 13px; font-weight: 600; }
.mx-tt__steps small { display: block; color: var(--mx-muted); font-size: 11.5px; line-height: 1.3; }

/* rails strip (on the dark slide) */
.mx-tt__rails { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
.mx-tt__rails span {
  padding: 7px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
  color: rgba(241, 234, 246, 0.7);
  font-size: 12.5px;
  font-weight: 500;
  transition: background-color 0.35s, color 0.35s, box-shadow 0.35s, transform 0.35s cubic-bezier(0.34, 1.6, 0.5, 1);
}
.mx-tt__rails span.is-on {
  background: var(--mx-accent);
  box-shadow: 0 8px 20px -10px rgba(217, 196, 242, 0.8);
  color: var(--mx-dark);
  transform: translateY(-2px);
}

@media (max-width: 560px) {
  .mx-tt__head { padding: 16px 16px 0; }
  .mx-tt__body { padding: 16px 16px 18px; }
  .mx-tt__end { width: 74px; }
  .mx-tt__amount b { font-size: 22px; }
  .mx-tt__amount { flex-direction: column; align-items: flex-start; gap: 6px; }
  .mx-tt__steps { grid-template-columns: 1fr; gap: 10px; }
}
@media (prefers-reduced-motion: reduce) {
  .mx-tt__live i,
  .mx-tt__steps li.is-now i { animation: none; }
}
</style>
