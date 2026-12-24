<script setup>
// Home hero, between the "Get a business account" block and the payment network:
// "What we offer". Left: an animated stage that plays a small scene for the selected offer.
// Right: the offer list. Curved connector lines run from the stage to every offer; the active one
// lights up with a pulse travelling along it. Offers auto-advance (timer bar on the active row) while
// in view; hover pauses, clicking an offer selects it and stops autoplay.
// Phone/tablet: stage above the list, no connectors. Reduced motion: no autoplay, no pulses.
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

const OFFERS = [
  { key: 'iban', title: 'Named IBANs', text: "IBANs issued in your company's name.", icon: 'iban' },
  { key: 'global', title: 'Global accounts', text: 'Hold, send and receive GBP, EUR, USD and AED.', icon: 'globe' },
  { key: 'fx', title: 'Transfers and FX', text: 'Send locally or by SWIFT, and see the exchange rate before you confirm.', icon: 'fx' },
  { key: 'batch', title: 'Mass payouts', text: 'Pay suppliers and teams from one file.', icon: 'batch' },
  { key: 'card', title: 'Cards', text: 'Debit cards linked to your Metax account.', icon: 'card', soon: true },
]
const active = ref(0)
const auto = ref(true)
const inView = ref(false)
const hovering = ref(false)
const tick = ref(0)
const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const paused = computed(() => !inView.value || hovering.value)

function next() {
  active.value = (active.value + 1) % OFFERS.length
  tick.value++
}
function pick(i) {
  auto.value = false
  active.value = i
}

// connectors: measured from the DOM so they meet each row's centre
const root = ref(null)
const grid = ref(null)
const stage = ref(null)
const rows = ref([])
const geo = ref({ h: 0, sy: 0, ys: [] })
const W = 72
function measure() {
  const g = grid.value
  const st = stage.value
  if (!g || !st) return
  const gt = g.getBoundingClientRect().top
  const sr = st.getBoundingClientRect()
  geo.value = {
    h: g.offsetHeight,
    sy: sr.top - gt + sr.height / 2,
    ys: rows.value.map((r) => {
      const b = r.getBoundingClientRect()
      return b.top - gt + b.height / 2
    }),
  }
}
const paths = computed(() => geo.value.ys.map((y) => `M 0 ${geo.value.sy} C ${W * 0.55} ${geo.value.sy}, ${W * 0.45} ${y}, ${W} ${y}`))

let io
let ro
onMounted(async () => {
  if (reduce) auto.value = false
  io = new IntersectionObserver(([e]) => (inView.value = e.isIntersecting), { threshold: 0.2 })
  if (root.value) io.observe(root.value)
  await nextTick()
  measure()
  ro = new ResizeObserver(measure)
  if (grid.value) ro.observe(grid.value)
  document.fonts?.ready.then(measure)
})
onBeforeUnmount(() => {
  io?.disconnect()
  ro?.disconnect()
})
</script>

<template>
  <section ref="root" class="mx-hoff" :class="{ 'is-in': inView }" aria-label="What we offer">
    <div ref="grid" class="mx-hoff__grid" @pointerenter="hovering = true" @pointerleave="hovering = false">
      <!-- stage -->
      <div ref="stage" class="mx-hoff__stage" aria-hidden="true">
        <div class="mx-hoff__words">
          <p class="mx-hoff__big">What we offer</p>
          <span class="mx-hoff__bar"></span>
          <Transition name="mx-hoff-word" mode="out-in">
            <div :key="active" class="mx-hoff__cur">
              <p class="mx-hoff__now">{{ OFFERS[active].title }}</p>
            </div>
          </Transition>
        </div>
      </div>

      <!-- connectors -->
      <svg class="mx-hoff__wires" :viewBox="`0 0 ${W} ${geo.h || 1}`" :style="{ height: geo.h + 'px' }" preserveAspectRatio="none" aria-hidden="true">
        <path v-for="(d, k) in paths" :key="'w' + k" :d="d" class="mx-hoff__wire" :class="{ 'is-on': k === active }" />
        <circle v-if="paths[active]" :key="'dot' + active" r="4" class="mx-hoff__pulse">
          <animateMotion :path="paths[active]" dur="1.4s" repeatCount="indefinite" />
        </circle>
        <circle v-for="(y, k) in geo.ys" :key="'n' + k" :cx="W - 3" :cy="y" r="3.5" class="mx-hoff__node" :class="{ 'is-on': k === active }" />
      </svg>

      <!-- list -->
      <ul class="mx-hoff__list">
        <li v-for="(o, k) in OFFERS" :key="o.key" :ref="(el) => (rows[k] = el)">
          <button type="button" class="mx-hoff__row" :class="{ 'is-on': k === active }" :aria-pressed="k === active" @click="pick(k)">
            <span class="mx-hoff__icon" aria-hidden="true">
              <svg v-if="o.icon === 'iban'" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M7 10h6M7 14h10" /></svg>
              <svg v-else-if="o.icon === 'globe'" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.4 2.6 3.5 5.4 3.5 8.5s-1.1 5.9-3.5 8.5M12 3.5C9.6 6.1 8.5 8.9 8.5 12s1.1 5.9 3.5 8.5" /></svg>
              <svg v-else-if="o.icon === 'fx'" viewBox="0 0 24 24"><path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5" /></svg>
              <svg v-else-if="o.icon === 'batch'" viewBox="0 0 24 24"><path d="M7 3.5h7l4 4v13H7Z" /><path d="M14 3.5v4h4M10 12h5M10 15.5h5" /></svg>
              <svg v-else viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2.5" /><path d="M3 10h18M7 14.5h3" /></svg>
            </span>
            <span class="mx-hoff__text">
              <b>{{ o.title }} <em v-if="o.soon">Coming soon</em></b>
              <small>{{ o.text }}</small>
            </span>
            <span
              v-if="auto && k === active"
              :key="tick"
              class="mx-hoff__timer"
              :class="{ 'is-paused': paused }"
              aria-hidden="true"
              @animationend="next"
            ></span>
          </button>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.mx-hoff { width: 100%; padding-top: 96px; }
.mx-hoff *,
.mx-hoff *::before,
.mx-hoff *::after { box-sizing: border-box; }
.mx-hoff p { margin: 0; }

.mx-hoff__grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 72px minmax(0, 1fr);
  align-items: center;
}

/* ---------- stage ---------- */
.mx-hoff__stage {
  position: relative;
  display: grid;
  place-items: center;
  height: 440px;
  overflow: hidden;
  border-radius: 28px;
  background:
    radial-gradient(circle at 1px 1px, rgba(84, 42, 116, 0.14) 1px, transparent 0) 0 0 / 18px 18px,
    radial-gradient(70% 60% at 85% 0%, rgba(217, 196, 242, 0.9) 0%, transparent 70%),
    radial-gradient(60% 50% at 0% 100%, rgba(240, 194, 122, 0.25) 0%, transparent 70%),
    linear-gradient(180deg, #fbf8fd, #f1eaf6);
  box-shadow: inset 0 0 0 1px var(--mx-line), 0 30px 60px -34px rgba(84, 42, 116, 0.45);
  color: var(--mx-ink);
}
.mx-hoff__words { display: flex; flex-direction: column; align-items: center; gap: 18px; width: 100%; padding: 0 48px; text-align: center; }
.mx-hoff__cur { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.mx-hoff__big {
  color: var(--mx-ink);
  font-size: clamp(44px, 5vw, 68px);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.05em;
}
.mx-hoff__bar { position: relative; width: 120px; height: 4px; overflow: hidden; border-radius: 99px; background: rgba(84, 42, 116, 0.12); }
.mx-hoff__bar::after {
  content: '';
  position: absolute;
  inset: 0;
  width: 40%;
  border-radius: inherit;
  background: var(--mx-brand);
  animation: mx-hoff-bar 2.4s ease-in-out infinite;
}
@keyframes mx-hoff-bar { 0% { transform: translateX(-100%); } 100% { transform: translateX(260%); } }
.mx-hoff__now { color: var(--mx-brand); font-size: clamp(24px, 2.6vw, 34px); font-weight: 600; line-height: 1.15; letter-spacing: -0.03em; }
.mx-hoff-word-enter-active,
.mx-hoff-word-leave-active { transition: opacity 0.3s var(--mx-ease), transform 0.3s var(--mx-ease), filter 0.3s; }
.mx-hoff-word-enter-from { opacity: 0; transform: translateY(16px); filter: blur(4px); }
.mx-hoff-word-leave-to { opacity: 0; transform: translateY(-12px); filter: blur(4px); }

/* ---------- connectors ---------- */
.mx-hoff__wires { position: absolute; top: 0; left: calc(50% - 36px); width: 72px; overflow: visible; pointer-events: none; }
.mx-hoff__wire { fill: none; stroke: rgba(84, 42, 116, 0.18); stroke-width: 1.5; vector-effect: non-scaling-stroke; transition: stroke 0.4s; }
.mx-hoff__wire.is-on { stroke: var(--mx-brand); stroke-width: 2; stroke-dasharray: 5 5; animation: mx-hoff-dash 0.9s linear infinite; }
@keyframes mx-hoff-dash { to { stroke-dashoffset: -20; } }
.mx-hoff__pulse { fill: var(--mx-brand); filter: drop-shadow(0 0 4px rgba(126, 72, 155, 0.8)); }
.mx-hoff__node { fill: #fff; stroke: rgba(84, 42, 116, 0.3); stroke-width: 1.5; transition: fill 0.3s, stroke 0.3s; }
.mx-hoff__node.is-on { fill: var(--mx-brand); stroke: var(--mx-brand); }

/* ---------- list ---------- */
.mx-hoff__list { grid-column: 3; display: flex; flex-direction: column; gap: 8px; margin: 0; padding: 0; list-style: none; }
.mx-hoff__row {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  width: 100%;
  padding: 14px 16px;
  overflow: hidden;
  border: 0;
  border-radius: 16px;
  background: transparent;
  color: var(--mx-ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.3s, box-shadow 0.3s, transform 0.3s var(--mx-ease);
}
.mx-hoff__row:hover { background: rgba(255, 255, 255, 0.6); }
.mx-hoff__row.is-on { background: var(--mx-white); box-shadow: inset 0 0 0 1px var(--mx-line), 0 14px 30px -20px rgba(33, 16, 47, 0.45); transform: translateX(4px); }
.mx-hoff__row:focus-visible { outline: 2px solid var(--mx-brand); outline-offset: 2px; }
.mx-hoff__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: rgba(84, 42, 116, 0.09);
  color: var(--mx-brand);
  transition: background-color 0.3s, color 0.3s;
}
.mx-hoff__row.is-on .mx-hoff__icon { background: var(--mx-brand); color: #fff; }
.mx-hoff__icon svg { width: 19px; height: 19px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.mx-hoff__text { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.mx-hoff__text b { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 600; letter-spacing: -0.015em; }
.mx-hoff__text em {
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(232, 169, 75, 0.16);
  color: #a86a12;
  font-size: 11px;
  font-style: normal;
  font-weight: 500;
}
.mx-hoff__text small { color: var(--mx-body); font-size: 14px; line-height: 1.45; }
.mx-hoff__timer { position: absolute; left: 16px; right: 16px; bottom: 0; height: 2px; }
.mx-hoff__timer::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 99px;
  background: var(--mx-brand);
  transform-origin: left;
  animation: mx-hoff-timer 2s linear both;
}
.mx-hoff__timer.is-paused::after { animation-play-state: paused; }
@keyframes mx-hoff-timer { from { transform: scaleX(0); } to { transform: scaleX(1); } }

/* ---------- responsive ---------- */
@media (max-width: 999.98px) {
  .mx-hoff { padding-top: 88px; }
  .mx-hoff__grid { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .mx-hoff__wires { display: none; }
  .mx-hoff__list { grid-column: auto; }
  .mx-hoff__row.is-on { transform: none; }
}
@media (max-width: 809.98px) {
  .mx-hoff { padding-top: 64px; }
  .mx-hoff__stage { height: 300px; border-radius: 22px; }
  .mx-hoff__words { padding: 0 28px; }
  .mx-hoff__text small { font-size: 13.5px; }
}
@media (prefers-reduced-motion: reduce) {
  .mx-hoff *, .mx-hoff *::before, .mx-hoff *::after { animation: none !important; }
  .mx-hoff__pulse { display: none; }
}
</style>
