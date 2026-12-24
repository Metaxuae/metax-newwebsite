<script setup>
// "Payouts" scene visual: one mass payout batch that plays the flow on a loop while on screen.
//   1 Upload   the Excel template uploads (progress bar)
//   2 Validate each payment is checked in turn (row ticks)
//   3 2FA      the 6-digit code fills in
//   4 Sent     the batch is released (green confirmation), then it starts again.
// Illustrative only: demo payees and amounts. Reduced motion shows the finished batch.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { FLAGS } from '../flags.js'

const PAYEES = [
  { name: 'Brightline Print Ltd', rail: 'UK Faster Payments', amount: '£640.00', flag: 'gb' },
  { name: 'Nordhaus Hosting GmbH', rail: 'SEPA Instant', amount: '€520.00', flag: 'eu' },
  { name: 'Harbor Catering LLC', rail: 'ACH', amount: '$780.00', flag: 'us' },
  { name: 'Oasis Events FZ-LLC', rail: 'Local AED', amount: 'AED 1,700.00', flag: 'ae' },
]
const STEPS = ['Upload', 'Validate', '2FA', 'Sent']
const CODE = ['4', '8', '2', '9', '1', '7']

const root = ref(null)
const phase = ref(0) // 0 upload, 1 validate, 2 2fa, 3 sent
const uploaded = ref(false)
const checked = ref(0)
const typed = ref(0)
let timers = []
let io = null
let running = false

const status = computed(() => ['Uploading', 'Validating', 'Awaiting 2FA', 'Sent'][phase.value])
const later = (ms, fn) => timers.push(setTimeout(fn, ms))

function play() {
  timers.forEach(clearTimeout)
  timers = []
  phase.value = 0
  uploaded.value = false
  checked.value = 0
  typed.value = 0
  let t = 120
  later(t, () => (uploaded.value = true))
  t += 1300
  later(t, () => (phase.value = 1))
  for (let i = 1; i <= PAYEES.length; i++) later((t += 450), () => (checked.value = i))
  t += 450
  later(t, () => (phase.value = 2))
  for (let i = 1; i <= CODE.length; i++) later((t += 170), () => (typed.value = i))
  t += 500
  later(t, () => (phase.value = 3))
  later(t + 3000, () => running && play())
}
function finished() {
  phase.value = 3
  uploaded.value = true
  checked.value = PAYEES.length
  typed.value = CODE.length
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finished()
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
  <div ref="root" class="mx-pb" role="img" aria-label="Illustrative mass payout: upload a file, validate each payment, confirm with 2FA, batch sent">
    <div class="mx-pb__card" aria-hidden="true">
      <!-- header: the uploaded file -->
      <div class="mx-pb__head">
        <span class="mx-pb__file">
          <svg viewBox="0 0 24 24"><path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5Z" /><path d="M14 3.5v5h5M9 13l2 2 4-4" /></svg>
        </span>
        <span class="mx-pb__title">
          <b>Mass Payout</b>
          <small>vendors-october.xlsx · 4 payments</small>
        </span>
        <span class="mx-pb__status" :class="`is-${phase}`"><i></i>{{ status }}</span>
      </div>
      <div class="mx-pb__progress"><span :class="{ 'is-full': uploaded }"></span></div>

      <!-- steps -->
      <ol class="mx-pb__steps">
        <li v-for="(s, i) in STEPS" :key="s" :class="{ 'is-done': phase > i || phase === 3, 'is-now': phase === i && phase < 3 }">
          <span class="mx-pb__step-dot">
            <svg v-if="phase > i || phase === 3" viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" /></svg>
            <template v-else>{{ i + 1 }}</template>
          </span>
          {{ s }}
        </li>
      </ol>

      <!-- payees -->
      <ul class="mx-pb__rows">
        <li v-for="(p, i) in PAYEES" :key="p.name" :class="{ 'is-ok': checked > i, 'is-now': phase === 1 && checked === i }">
          <span class="mx-pb__flag"><svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[p.flag]"></svg></span>
          <span class="mx-pb__payee"><b>{{ p.name }}</b><small>{{ p.rail }}</small></span>
          <span class="mx-pb__amt">{{ p.amount }}</span>
          <span class="mx-pb__tick">
            <svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" /></svg>
          </span>
        </li>
      </ul>

      <!-- footer: 2FA, then the confirmation -->
      <div class="mx-pb__foot">
        <div class="mx-pb__otp" :class="{ 'is-hidden': phase === 3 }">
          <span class="mx-pb__otp-label">
            <svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg>
            2FA code
          </span>
          <span class="mx-pb__otp-boxes">
            <i v-for="(d, i) in CODE" :key="i" :class="{ 'is-on': typed > i, 'is-caret': phase === 2 && typed === i }">{{ typed > i ? d : '' }}</i>
          </span>
          <span class="mx-pb__send" :class="{ 'is-ready': typed === CODE.length }">Confirm and send</span>
        </div>
        <div class="mx-pb__done" :class="{ 'is-on': phase === 3 }">
          <span class="mx-pb__done-icon"><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" /></svg></span>
          <span><b>Batch sent</b><small>4 payments released across 4 currencies</small></span>
        </div>
      </div>
    </div>

    <div class="mx-pb__chip" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M12 3.5 5 6.5v5c0 4.3 3 7.7 7 9 4-1.3 7-4.7 7-9v-5Z" /><path d="m9 12 2 2 4-4" /></svg>
      Every batch confirmed with 2FA
    </div>
  </div>
</template>

<style scoped>
.mx-pb {
  position: relative;
  width: 100%;
  max-width: 540px;
  padding-top: 22px; /* room for the 2FA chip on the top-right corner */
  font-feature-settings: normal;
  text-align: left;
}
.mx-pb *,
.mx-pb *::before,
.mx-pb *::after { box-sizing: border-box; }
.mx-pb svg { fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }

.mx-pb__card {
  display: flex;
  flex-direction: column;
  overflow: clip;
  border-radius: 22px;
  background: #fff;
  box-shadow: 0 0 0 1px rgba(33, 16, 47, 0.08), 0 30px 60px -30px rgba(33, 16, 47, 0.45);
}

/* header */
.mx-pb__head { display: flex; align-items: center; gap: 14px; padding: 20px 22px 16px; }
.mx-pb__file {
  display: grid;
  flex: none;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: var(--mx-brand-tint);
  color: var(--mx-brand);
}
.mx-pb__file svg { width: 22px; height: 22px; }
.mx-pb__title { display: flex; flex: 1 1 auto; flex-direction: column; gap: 2px; min-width: 0; }
.mx-pb__title b { font-size: 16px; font-weight: 600; letter-spacing: -0.02em; color: var(--mx-ink); }
.mx-pb__title small { overflow: hidden; font-size: 12.5px; color: var(--mx-muted); white-space: nowrap; text-overflow: ellipsis; }
.mx-pb__status {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  background: var(--mx-brand-a07);
  color: var(--mx-brand);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  transition: background-color 0.3s, color 0.3s;
}
.mx-pb__status i { width: 6px; height: 6px; border-radius: 999px; background: currentColor; animation: mx-pb-blink 1s ease-in-out infinite; }
.mx-pb__status.is-2 { background: var(--mx-amber-a12); color: var(--mx-amber); }
.mx-pb__status.is-3 { background: #dcf3e5; color: #15803d; }
.mx-pb__status.is-3 i { animation: none; }
@keyframes mx-pb-blink { 50% { opacity: 0.3; } }

.mx-pb__progress { height: 3px; margin: 0 22px; overflow: hidden; border-radius: 999px; background: var(--mx-surface); }
.mx-pb__progress span { display: block; width: 0; height: 100%; border-radius: inherit; background: var(--mx-brand); transition: width 1.1s cubic-bezier(0.65, 0, 0.35, 1); }
.mx-pb__progress span.is-full { width: 100%; }

/* steps */
.mx-pb__steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 0; padding: 16px 22px 14px; list-style: none; }
.mx-pb__steps li {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--mx-muted);
  font-size: 12.5px;
  font-weight: 500;
  white-space: nowrap;
  transition: color 0.3s;
}
.mx-pb__step-dot {
  display: grid;
  flex: none;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: var(--mx-surface);
  font-family: var(--mx-mono);
  font-size: 11px;
  transition: background-color 0.3s, color 0.3s, box-shadow 0.3s;
}
.mx-pb__step-dot svg { width: 13px; height: 13px; stroke-width: 2.6; }
.mx-pb__steps li.is-now { color: var(--mx-ink); }
.mx-pb__steps li.is-now .mx-pb__step-dot { background: #fff; color: var(--mx-brand); box-shadow: inset 0 0 0 1.5px var(--mx-brand), 0 0 0 4px var(--mx-brand-a11); }
.mx-pb__steps li.is-done { color: var(--mx-ink); }
.mx-pb__steps li.is-done .mx-pb__step-dot { background: var(--mx-brand); color: #fff; }

/* payees */
.mx-pb__rows { display: flex; flex-direction: column; margin: 0; padding: 4px 14px; list-style: none; border-top: 1px solid var(--mx-line); }
.mx-pb__rows li {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 56px;
  padding: 0 8px;
  border-radius: 12px;
  transition: background-color 0.3s;
}
.mx-pb__rows li + li { box-shadow: 0 -1px 0 var(--mx-line); }
.mx-pb__rows li.is-now { background: var(--mx-offwhite); }
.mx-pb__flag { flex: none; width: 30px; height: 30px; overflow: hidden; border-radius: 999px; box-shadow: 0 0 0 1px rgba(20, 18, 23, 0.1); }
.mx-pb__flag svg { display: block; width: 100%; height: 100%; stroke: none; }
.mx-pb__payee { display: flex; flex: 1 1 auto; flex-direction: column; min-width: 0; line-height: 1.25; }
.mx-pb__payee b { overflow: hidden; font-size: 13.5px; font-weight: 600; color: var(--mx-ink); white-space: nowrap; text-overflow: ellipsis; }
.mx-pb__payee small { font-size: 12px; color: var(--mx-muted); }
.mx-pb__amt { flex: none; font-size: 13.5px; font-weight: 600; font-variant-numeric: tabular-nums; color: var(--mx-ink); }
.mx-pb__tick {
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
.mx-pb__tick svg { width: 13px; height: 13px; stroke-width: 2.6; stroke-dasharray: 20; stroke-dashoffset: 20; transition: stroke-dashoffset 0.35s 0.05s ease; }
.mx-pb__rows li.is-now .mx-pb__tick { box-shadow: inset 0 0 0 1.5px var(--mx-brand); animation: mx-pb-ring 0.9s ease-in-out infinite; }
.mx-pb__rows li.is-ok .mx-pb__tick { background: #16a34a; box-shadow: none; }
.mx-pb__rows li.is-ok .mx-pb__tick svg { stroke-dashoffset: 0; }
@keyframes mx-pb-ring { 50% { box-shadow: inset 0 0 0 1.5px var(--mx-brand), 0 0 0 4px var(--mx-brand-a11); } }

/* footer */
.mx-pb__foot { position: relative; height: 72px; margin-top: 4px; border-top: 1px solid var(--mx-line); background: var(--mx-offwhite); }
.mx-pb__otp,
.mx-pb__done {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 22px;
  transition: opacity 0.35s, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}
.mx-pb__otp.is-hidden { opacity: 0; transform: translateY(-8px); }
.mx-pb__otp-label { display: inline-flex; align-items: center; gap: 6px; color: var(--mx-body); font-size: 12.5px; font-weight: 500; white-space: nowrap; }
.mx-pb__otp-label svg { width: 16px; height: 16px; color: var(--mx-brand); }
.mx-pb__otp-boxes { display: flex; gap: 5px; }
.mx-pb__otp-boxes i {
  display: grid;
  place-items: center;
  width: 26px;
  height: 32px;
  border-radius: 8px;
  background: #fff;
  box-shadow: inset 0 0 0 1px var(--mx-line-strong);
  color: var(--mx-ink);
  font-family: var(--mx-mono);
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  transition: box-shadow 0.2s;
}
.mx-pb__otp-boxes i.is-on { box-shadow: inset 0 0 0 1.5px var(--mx-brand-a30); }
.mx-pb__otp-boxes i.is-caret { box-shadow: inset 0 0 0 1.5px var(--mx-brand), 0 0 0 3px var(--mx-brand-a11); }
.mx-pb__send {
  display: inline-flex;
  align-items: center;
  height: 36px;
  margin-left: auto;
  padding: 0 14px;
  border-radius: 999px;
  background: var(--mx-surface);
  color: var(--mx-muted);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  transition: background-color 0.3s, color 0.3s, transform 0.3s;
}
.mx-pb__send.is-ready { background: var(--mx-brand); color: #fff; transform: scale(1.03); }
.mx-pb__done { opacity: 0; transform: translateY(8px); background: #eaf7ef; }
.mx-pb__done.is-on { opacity: 1; transform: none; }
.mx-pb__done-icon { display: grid; flex: none; place-items: center; width: 34px; height: 34px; border-radius: 999px; background: #16a34a; color: #fff; }
.mx-pb__done-icon svg { width: 18px; height: 18px; stroke-width: 2.6; }
.mx-pb__done b { display: block; color: #14532d; font-size: 14.5px; font-weight: 600; }
.mx-pb__done small { display: block; color: #3f6b50; font-size: 12.5px; }

/* chip on the card's top-right corner */
.mx-pb__chip {
  position: absolute;
  top: 0;
  right: -14px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px 0 12px;
  border-radius: 999px;
  background: var(--mx-dark);
  color: #fff;
  font-size: 13.5px;
  font-weight: 600;
  box-shadow: 0 14px 28px -14px rgba(33, 16, 47, 0.6);
}
.mx-pb__chip svg { width: 18px; height: 18px; color: var(--mx-accent); }

@media (max-width: 560px) {
  .mx-pb__head { padding: 16px 16px 14px; gap: 10px; }
  .mx-pb__progress { margin: 0 16px; }
  .mx-pb__steps { padding: 14px 16px 12px; gap: 2px; }
  .mx-pb__steps li { gap: 5px; font-size: 11.5px; }
  .mx-pb__step-dot { width: 20px; height: 20px; }
  .mx-pb__rows { padding: 4px 8px; }
  .mx-pb__rows li { gap: 10px; }
  .mx-pb__foot { height: auto; min-height: 112px; }
  .mx-pb__otp { flex-wrap: wrap; align-content: center; row-gap: 10px; padding: 0 16px; }
  .mx-pb__otp-boxes i { width: 24px; }
  .mx-pb__send { margin-left: 0; }
  .mx-pb__done { padding: 0 16px; }
  .mx-pb__chip { right: 8px; height: 34px; font-size: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .mx-pb__status i,
  .mx-pb__rows li.is-now .mx-pb__tick { animation: none; }
}
</style>
