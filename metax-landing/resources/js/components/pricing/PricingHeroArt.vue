<script setup>
// Pricing hero animation (around the centred page head).
// - A rolling price counter: "Business from" + a slot-style roll through £19 / $19 / €19 / AED 59 with the
//   matching flag. Personal stays at "£0".
// - Desktop only: floating price tags either side of the heading (Personal free, Business from £19) and
//   small fact chips (no hidden charges, no minimum balance, open in 24h). They bob gently and drift with
//   the pointer (parallax). All figures are the published starting prices (conditions apply).
// Reduced motion: no roll, bob or parallax.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { FLAGS } from '@/components/home/flags.js'

defineProps({ part: { type: String, default: 'roller' } }) // 'roller' | 'tags'

const PRICES = [
  { text: '£19', flag: 'gb' },
  { text: '$19', flag: 'us' },
  { text: '€19', flag: 'eu' },
  { text: 'AED 59', flag: 'ae' },
]
const idx = ref(0)
const root = ref(null)
let timer = 0
let reduced = false
let raf = 0
let tx = 0
let ty = 0

function onMove(e) {
  if (reduced) return
  tx = (e.clientX / window.innerWidth - 0.5) * 2
  ty = (e.clientY / window.innerHeight - 0.5) * 2
  if (!raf) {
    raf = requestAnimationFrame(() => {
      raf = 0
      root.value?.style.setProperty('--px', tx.toFixed(3))
      root.value?.style.setProperty('--py', ty.toFixed(3))
    })
  }
}

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) return
  timer = setInterval(() => (idx.value = (idx.value + 1) % PRICES.length), 2200)
  window.addEventListener('pointermove', onMove, { passive: true })
})
onBeforeUnmount(() => {
  clearInterval(timer)
  window.removeEventListener('pointermove', onMove)
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <!-- rolling starting price -->
  <div v-if="part === 'roller'" class="mx-roll" aria-label="Business pricing starts from £19, $19, €19 or AED 59">
    <span class="mx-roll__seg">
      <span class="mx-roll__dot mx-roll__dot--free" aria-hidden="true"></span>
      Personal <b>£0</b>
    </span>
    <span class="mx-roll__sep" aria-hidden="true"></span>
    <span class="mx-roll__seg" aria-hidden="true">
      Business from
      <span class="mx-roll__window">
        <span class="mx-roll__track" :style="{ transform: `translateY(${-idx * 32}px)` }">
          <span v-for="p in PRICES" :key="p.text" class="mx-roll__item">
            <span class="mx-roll__flag"><svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[p.flag]"></svg></span>
            <b>{{ p.text }}</b>
          </span>
        </span>
      </span>
      <span class="mx-roll__star">*</span>
    </span>
  </div>

  <!-- floating tags around the heading (desktop) -->
  <div v-else ref="root" class="mx-ptags" aria-hidden="true">
    <div class="mx-ptag mx-ptag--personal">
      <span class="mx-ptag__label">Personal</span>
      <span class="mx-ptag__price">£0<small>/month</small></span>
      <span class="mx-ptag__flags">
        <i v-for="f in ['gb', 'eu', 'us', 'ae']" :key="f"><svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[f]"></svg></i>
        <em>Free forever</em>
      </span>
    </div>
    <div class="mx-ptag mx-ptag--business">
      <span class="mx-ptag__label">Business <em>Open in 24h*</em></span>
      <span class="mx-ptag__price">£19<small>starts from*</small></span>
      <span class="mx-ptag__bar"><i></i></span>
      <span class="mx-ptag__note">Also $19, €19 or AED 59</span>
    </div>
    <span class="mx-pchip mx-pchip--1"><b>✓</b> No hidden charges</span>
    <span class="mx-pchip mx-pchip--2"><b>✓</b> No minimum balance</span>
    <span class="mx-pchip mx-pchip--3"><b v-for="f in ['gb', 'eu', 'us', 'ae']" :key="f"><svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[f]"></svg></b></span>
  </div>
</template>

<style scoped>
/* ---------- rolling price ---------- */
.mx-roll {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  height: 46px;
  padding: 0 8px 0 18px;
  border-radius: 999px;
  background: var(--mx-white);
  box-shadow: inset 0 0 0 1px var(--mx-line), 0 14px 30px -20px rgba(84, 42, 116, 0.55);
  color: var(--mx-body);
  font-size: 14.5px;
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.mx-roll__seg { display: inline-flex; align-items: center; gap: 8px; }
.mx-roll__seg b { color: var(--mx-ink); font-weight: 700; }
.mx-roll__dot { width: 8px; height: 8px; border-radius: 999px; }
.mx-roll__dot--free { background: #22c55e; box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.18); }
.mx-roll__sep { width: 1px; height: 20px; background: var(--mx-line-strong); }
.mx-roll__window {
  display: inline-block;
  height: 32px;
  overflow: hidden;
  vertical-align: middle;
  border-radius: 999px;
  background: var(--mx-dark);
}
.mx-roll__track {
  display: flex;
  flex-direction: column;
  transition: transform 0.6s cubic-bezier(0.65, 0, 0.25, 1.25);
}
.mx-roll__item {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 12px 0 5px;
}
.mx-roll__item b { color: #fff; font-size: 15px; font-variant-numeric: tabular-nums; letter-spacing: -0.02em; }
.mx-roll__flag {
  display: block;
  width: 22px;
  height: 22px;
  overflow: hidden;
  border-radius: 999px;
  box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.8);
}
.mx-roll__flag svg { display: block; width: 100%; height: 100%; }
.mx-roll__star { margin-left: -4px; color: var(--mx-muted); }

/* ---------- floating tags ---------- */
.mx-ptags {
  --px: 0;
  --py: 0;
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.mx-ptag,
.mx-pchip {
  position: absolute;
  translate: calc(var(--px) * var(--d, 10px)) calc(var(--py) * var(--d, 10px));
  transition: translate 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}
.mx-ptag {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 200px;
  padding: 16px 18px;
  border-radius: 18px;
  background: var(--mx-white);
  box-shadow: inset 0 0 0 1px var(--mx-line), 0 26px 44px -26px rgba(33, 16, 47, 0.45);
  animation: mx-bob 6s ease-in-out infinite;
}
.mx-ptag--personal { left: 0; top: 64px; --d: 14px; rotate: -6deg; }
.mx-ptag--business {
  right: 0;
  top: 40px;
  --d: 18px;
  rotate: 5deg;
  background: linear-gradient(150deg, #3b1d55, var(--mx-dark));
  color: #fff;
  animation-delay: -3s;
}
.mx-ptag__label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  color: var(--mx-muted);
  font-family: var(--mx-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.mx-ptag--business .mx-ptag__label { color: rgba(241, 234, 246, 0.65); }
.mx-ptag__label em {
  padding: 3px 7px;
  border-radius: 999px;
  background: var(--mx-accent);
  color: var(--mx-dark);
  font-family: var(--mx-font);
  font-size: 10.5px;
  font-style: normal;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
}
.mx-ptag__price {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  color: var(--mx-ink);
  font-size: 40px;
  font-weight: 650;
  line-height: 1;
  letter-spacing: -0.05em;
}
.mx-ptag--business .mx-ptag__price { color: #fff; }
.mx-ptag__price small { padding-bottom: 5px; color: var(--mx-muted); font-size: 12.5px; font-weight: 500; letter-spacing: -0.01em; }
.mx-ptag--business .mx-ptag__price small { color: rgba(241, 234, 246, 0.6); }
.mx-ptag__flags { display: flex; align-items: center; }
.mx-ptag__flags i {
  display: block;
  width: 22px;
  height: 22px;
  margin-right: -6px;
  overflow: hidden;
  border-radius: 999px;
  box-shadow: 0 0 0 2px #fff;
}
.mx-ptag__flags i svg { display: block; width: 100%; height: 100%; }
.mx-ptag__flags em { margin-left: 14px; color: #16a34a; font-size: 12px; font-style: normal; font-weight: 600; }
.mx-ptag__bar { height: 5px; overflow: hidden; border-radius: 999px; background: rgba(255, 255, 255, 0.14); }
.mx-ptag__bar i {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--mx-accent), #e8a94b);
  transform-origin: left;
  animation: mx-bar 4.4s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}
.mx-ptag__note { color: rgba(241, 234, 246, 0.72); font-size: 12px; }

.mx-pchip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 34px;
  padding: 0 13px 0 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  box-shadow: inset 0 0 0 1px var(--mx-line), 0 14px 26px -18px rgba(33, 16, 47, 0.45);
  color: var(--mx-ink);
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  animation: mx-bob 5s ease-in-out infinite;
}
.mx-pchip b {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: var(--mx-brand-a11);
  color: var(--mx-brand);
  font-size: 11px;
}
.mx-pchip--1 { left: 40px; top: 250px; --d: 24px; animation-delay: -1s; }
.mx-pchip--2 { right: 60px; top: 270px; --d: 22px; animation-delay: -2.5s; }
.mx-pchip--3 { left: 150px; top: 304px; --d: 8px; gap: 4px; padding: 0 6px; animation-delay: -4s; }
.mx-pchip--3 b { overflow: hidden; box-shadow: 0 0 0 1px rgba(20, 18, 23, 0.1); animation: mx-pop 4s ease-in-out infinite; }
.mx-pchip--3 b svg { display: block; width: 100%; height: 100%; }
.mx-pchip--3 b:nth-child(2) { animation-delay: 0.25s; }
.mx-pchip--3 b:nth-child(3) { animation-delay: 0.5s; }
.mx-pchip--3 b:nth-child(4) { animation-delay: 0.75s; }

@keyframes mx-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
@keyframes mx-bar {
  0% { transform: scaleX(0); }
  55%, 85% { transform: scaleX(1); }
  100% { transform: scaleX(1); opacity: 0; }
}
@keyframes mx-pop {
  0%, 70%, 100% { transform: scale(1); }
  80% { transform: scale(1.25); }
}

@media (max-width: 1199.98px) {
  .mx-ptags { display: none; }
}
@media (max-width: 420px) {
  .mx-roll { gap: 10px; padding-left: 14px; font-size: 13px; }
}
@media (prefers-reduced-motion: reduce) {
  .mx-ptag, .mx-pchip, .mx-pchip--3 b, .mx-ptag__bar i { animation: none; }
  .mx-roll__track { transition: none; }
}
</style>
