<script setup>
// 24h business onboarding tracker: Apply -> KYB verified -> Account live, the ring filling and the four
// account currencies popping in, then a pause and a restart. Runs only while on screen; reduced motion
// shows the finished state. Used over the Business photo in the stacked deck (TeamDeckSection).
// variant 'glass' = frosted panel for dark surfaces, 'photo' = darker frosted panel over a photo.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { FLAGS } from './flags.js'

defineProps({ variant: { type: String, default: 'glass' } })

const STEPS = [
  { title: 'Apply online', sub: 'Company details and currencies' },
  { title: 'KYB verified', sub: '100% digital checks' },
  { title: 'Account live', sub: 'IBAN and account details issued' },
]
const CURRENCIES = ['gb', 'eu', 'us', 'ae']

const root = ref(null)
const step = ref(0) // 0..3 (3 = all done)
let timer = 0
let io = null
let running = false

function tick() {
  clearTimeout(timer)
  timer = setTimeout(() => {
    step.value = step.value >= 3 ? 0 : step.value + 1
    tick()
  }, step.value >= 3 ? 2600 : 1300)
}
function start() {
  if (running) return
  running = true
  tick()
}
function stop() {
  running = false
  clearTimeout(timer)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    step.value = 3
    return
  }
  io = new IntersectionObserver(([en]) => (en.isIntersecting ? start() : stop()), { threshold: 0.15 })
  io.observe(root.value)
})
onBeforeUnmount(() => {
  stop()
  io?.disconnect()
})
</script>

<template>
  <div ref="root" class="mx-onb" :class="`mx-onb--${variant}`" aria-hidden="true">
    <div class="mx-onb__ring" :style="{ '--p': step / 3 }">
      <svg viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="27" class="mx-onb__track" />
        <circle cx="32" cy="32" r="27" class="mx-onb__fill" />
      </svg>
      <span><b>24</b><small>hrs*</small></span>
    </div>
    <ol class="mx-onb__steps">
      <li v-for="(s, i) in STEPS" :key="s.title" :class="{ 'is-done': step > i, 'is-now': step === i }">
        <i>
          <svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" /></svg>
        </i>
        <span><b>{{ s.title }}</b><small>{{ s.sub }}</small></span>
      </li>
    </ol>
    <div class="mx-onb__live" :class="{ 'is-on': step >= 3 }">
      <span v-for="(f, i) in CURRENCIES" :key="f" :style="{ '--i': i }">
        <svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[f]"></svg>
      </span>
      <em>Accounts ready</em>
    </div>
  </div>
</template>

<style scoped>
.mx-onb {
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-rows: auto auto;
  gap: 16px 22px;
  align-items: center;
  box-sizing: border-box;
  padding: 20px;
  border-radius: 18px;
  color: #f1eaf6;
  background: rgba(255, 255, 255, 0.06);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}
.mx-onb__ring { position: relative; width: 96px; height: 96px; }
.mx-onb__ring svg { width: 100%; height: 100%; transform: rotate(-90deg); }
.mx-onb__track { fill: none; stroke: rgba(255, 255, 255, 0.12); stroke-width: 5; }
.mx-onb__fill {
  fill: none;
  stroke: var(--mx-accent);
  stroke-width: 5;
  stroke-linecap: round;
  stroke-dasharray: 169.6;
  stroke-dashoffset: calc(169.6 * (1 - var(--p)));
  transition: stroke-dashoffset 1s cubic-bezier(0.65, 0, 0.35, 1);
}
.mx-onb__ring > span {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  line-height: 1;
}
.mx-onb__ring b { font-size: 26px; font-weight: 700; letter-spacing: -0.04em; }
.mx-onb__ring small { margin-top: 3px; font-family: var(--mx-mono); font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.65; }
.mx-onb__steps { display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; list-style: none; }
.mx-onb__steps li { display: flex; align-items: center; gap: 12px; opacity: 0.5; transition: opacity 0.4s; }
.mx-onb__steps li.is-done,
.mx-onb__steps li.is-now { opacity: 1; }
.mx-onb__steps i {
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1.5px rgba(255, 255, 255, 0.3);
  transition: background-color 0.35s, box-shadow 0.35s;
}
.mx-onb__steps li.is-now i { box-shadow: inset 0 0 0 1.5px var(--mx-accent), 0 0 0 4px rgba(213, 166, 234, 0.18); animation: mx-onb-pulse 1.2s ease-in-out infinite; }
.mx-onb__steps li.is-done i { background: var(--mx-accent); box-shadow: none; }
.mx-onb__steps svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: var(--mx-dark);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 20;
  stroke-dashoffset: 20;
  transition: stroke-dashoffset 0.4s 0.1s ease;
}
.mx-onb__steps li.is-done svg { stroke-dashoffset: 0; }
.mx-onb__steps b { display: block; font-size: 14px; font-weight: 600; letter-spacing: -0.01em; color: #fff; }
.mx-onb__steps small { display: block; font-size: 12px; color: rgba(241, 234, 246, 0.66); }
@keyframes mx-onb-pulse { 50% { box-shadow: inset 0 0 0 1.5px var(--mx-accent), 0 0 0 7px rgba(213, 166, 234, 0.08); } }

.mx-onb__live {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 14px;
  border-top: 1px dashed rgba(255, 255, 255, 0.14);
}
.mx-onb__live span {
  display: block;
  width: 28px;
  height: 28px;
  overflow: hidden;
  border-radius: 999px;
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.85);
  opacity: 0.25;
  transform: scale(0.7);
  transition: opacity 0.35s, transform 0.5s cubic-bezier(0.34, 1.6, 0.5, 1);
  transition-delay: calc(var(--i) * 0.09s);
}
.mx-onb__live span svg { display: block; width: 100%; height: 100%; }
.mx-onb__live.is-on span { opacity: 1; transform: scale(1); }
.mx-onb__live em {
  margin-left: 6px;
  color: var(--mx-accent);
  font-size: 13px;
  font-style: normal;
  font-weight: 600;
  opacity: 0;
  transform: translateX(-6px);
  transition: opacity 0.4s 0.35s, transform 0.4s 0.35s;
}
.mx-onb__live.is-on em { opacity: 1; transform: none; }

.mx-onb--photo {
  background: rgba(33, 16, 47, 0.62);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.16), 0 24px 48px -20px rgba(20, 8, 30, 0.6);
  -webkit-backdrop-filter: blur(16px) saturate(1.2);
  backdrop-filter: blur(16px) saturate(1.2);
}

@media (max-width: 809.98px) {
  .mx-onb { grid-template-columns: 1fr; justify-items: start; }
  .mx-onb__ring { width: 80px; height: 80px; }
}
@media (prefers-reduced-motion: reduce) {
  .mx-onb__steps li.is-now i { animation: none; }
}
</style>
