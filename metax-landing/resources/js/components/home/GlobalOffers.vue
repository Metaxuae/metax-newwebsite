<script setup>
// "What we offer" panel for the Global card in the stacked deck (sits over the card's photo).
// Named IBANs leads as the featured row; the other offers follow. Rows rise in one by one when the
// panel comes into view, then a soft highlight walks down the list every 2.2s while it stays in view.
// Reduced motion: rows shown, no highlight walk.
import { onBeforeUnmount, onMounted, ref } from 'vue'

const OFFERS = [
  { title: 'Global accounts', text: 'Hold, send and receive GBP, EUR, USD and AED.', icon: 'globe' },
  { title: 'Transfers and FX', text: 'Send locally or by SWIFT, and see the exchange rate before you confirm.', icon: 'fx' },
  { title: 'Mass payouts', text: 'Pay suppliers and teams from one file.', icon: 'batch' },
  { title: 'Cards', text: 'Debit cards linked to your Metax account.', icon: 'card', soon: true },
]

const root = ref(null)
const shown = ref(false)
const active = ref(-1)
let io
let timer = 0
const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function start() {
  if (reduce || timer) return
  timer = setInterval(() => (active.value = (active.value + 1) % OFFERS.length), 2200)
}
function stop() {
  clearInterval(timer)
  timer = 0
}
onMounted(() => {
  io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        shown.value = true
        start()
      } else stop()
    },
    { threshold: 0.25 },
  )
  if (root.value) io.observe(root.value)
})
onBeforeUnmount(() => {
  io?.disconnect()
  stop()
})
</script>

<template>
  <div ref="root" class="mx-offers" :class="{ 'is-shown': shown }">
    <p class="mx-offers__head">What we offer</p>

    <div class="mx-offers__feature" style="--i: 0">
      <span class="mx-offers__iban" aria-hidden="true">
        <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M7 10h6M7 14h10" /></svg>
      </span>
      <span class="mx-offers__ftext">
        <b>Named IBANs</b>
        <small>IBANs issued in your company's name.</small>
      </span>
      <span class="mx-offers__mask" aria-hidden="true">GB•• •••• •••• 4821</span>
    </div>

    <ul class="mx-offers__list">
      <li
        v-for="(o, k) in OFFERS"
        :key="o.title"
        class="mx-offers__row"
        :class="{ 'is-active': active === k }"
        :style="{ '--i': k + 1 }"
      >
        <span class="mx-offers__icon" aria-hidden="true">
          <svg v-if="o.icon === 'globe'" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.4 2.6 3.5 5.4 3.5 8.5s-1.1 5.9-3.5 8.5M12 3.5C9.6 6.1 8.5 8.9 8.5 12s1.1 5.9 3.5 8.5" /></svg>
          <svg v-else-if="o.icon === 'fx'" viewBox="0 0 24 24"><path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5" /></svg>
          <svg v-else-if="o.icon === 'batch'" viewBox="0 0 24 24"><path d="M7 3.5h7l4 4v13H7Z" /><path d="M14 3.5v4h4M10 12h5M10 15.5h5" /></svg>
          <svg v-else viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2.5" /><path d="M3 10h18M7 14.5h3" /></svg>
        </span>
        <span class="mx-offers__text">
          <b>{{ o.title }} <em v-if="o.soon">Coming soon</em></b>
          <small>{{ o.text }}</small>
        </span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.mx-offers {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px;
  border-radius: 22px;
  background: rgba(33, 16, 47, 0.64);
  -webkit-backdrop-filter: blur(16px) saturate(1.2);
  backdrop-filter: blur(16px) saturate(1.2);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.14), 0 24px 48px -20px rgba(20, 8, 30, 0.6);
  color: #fff;
}

.mx-offers__head {
  margin: 0 0 2px;
  color: rgba(241, 234, 246, 0.6);
  font-family: var(--mx-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

/* rows rise in */
.mx-offers__feature,
.mx-offers__row {
  opacity: 0;
  transform: translateY(12px);
  transition: opacity 0.6s var(--mx-ease), transform 0.6s var(--mx-ease), background-color 0.4s, box-shadow 0.4s;
  transition-delay: calc(var(--i) * 0.09s), calc(var(--i) * 0.09s), 0s, 0s;
}
.is-shown .mx-offers__feature,
.is-shown .mx-offers__row { opacity: 1; transform: none; }

.mx-offers__feature {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  overflow: hidden;
  border-radius: 16px;
  background: linear-gradient(135deg, #7e489b, #542a74);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.18);
}
.mx-offers__feature::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 35%, rgba(255, 255, 255, 0.16) 50%, transparent 65%);
  transform: translateX(-100%);
}
.is-shown .mx-offers__feature::after { animation: mx-offers-shine 4.5s ease-in-out 1s infinite; }
@keyframes mx-offers-shine {
  0% { transform: translateX(-100%); }
  35%, 100% { transform: translateX(100%); }
}
.mx-offers__iban {
  display: grid;
  flex: none;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.16);
}
.mx-offers__iban svg { width: 22px; height: 22px; fill: none; stroke: #fff; stroke-width: 1.7; stroke-linecap: round; }
.mx-offers__ftext { display: flex; flex: 1; flex-direction: column; gap: 2px; min-width: 0; }
.mx-offers__ftext b { font-size: 16px; font-weight: 600; letter-spacing: -0.015em; }
.mx-offers__ftext small { color: rgba(241, 234, 246, 0.78); font-size: 12.5px; }
.mx-offers__mask {
  flex: none;
  padding: 5px 9px;
  border-radius: 8px;
  background: rgba(20, 8, 30, 0.3);
  color: rgba(241, 234, 246, 0.85);
  font-family: var(--mx-mono);
  font-size: 11px;
  white-space: nowrap;
}

.mx-offers__list { display: flex; flex-direction: column; gap: 4px; margin: 0; padding: 0; list-style: none; }
.mx-offers__row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 14px;
}
.mx-offers__row.is-active { background-color: rgba(255, 255, 255, 0.08); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1); }
.mx-offers__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: rgba(217, 196, 242, 0.16);
  color: var(--mx-accent);
  transition: background-color 0.4s, color 0.4s;
}
.mx-offers__row.is-active .mx-offers__icon { background: var(--mx-accent); color: var(--mx-dark); }
.mx-offers__icon svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.mx-offers__text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.mx-offers__text b { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; letter-spacing: -0.01em; }
.mx-offers__text em {
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(240, 194, 122, 0.2);
  color: #f0c27a;
  font-size: 10.5px;
  font-style: normal;
  font-weight: 500;
}
.mx-offers__text small { color: rgba(241, 234, 246, 0.7); font-size: 12.5px; line-height: 1.4; }

@media (max-width: 480px) {
  .mx-offers__mask { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .mx-offers__feature, .mx-offers__row { opacity: 1; transform: none; transition: none; }
  .mx-offers__feature::after { animation: none; }
}
</style>
