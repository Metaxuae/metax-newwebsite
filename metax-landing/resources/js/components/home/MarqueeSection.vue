<script setup>
// Template section "Marquee": two Framer tickers (gap 40px, items vertically centred).
// Measured on the template: row 1 moves left at 50 px/s, row 2 moves right at 40 px/s,
// constant speed (no hover slow-down, no scroll-velocity coupling). Each ticker starts from
// offset 0 when it first enters the viewport and only runs while visible.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { inView, prefersReducedMotion } from '@/motion/index.js'

const words = ['Accounts', 'UK FPS', 'Transfers', 'SEPA', 'Payouts', 'ACH Transfer', 'Multi-currency', 'CHAPS', 'Onboarding', 'Local AED Transfers', 'Affiliates']
const rows = [
  { key: 'a', speed: 50, dir: -1, tone: 'dark' },
  { key: 'b', speed: 40, dir: 1, tone: 'muted' },
]
const COPIES = 3

const rowEls = ref([])
const trackEls = ref([])
const cleanups = []

function startTicker(rowEl, trackEl, { speed, dir }) {
  let setWidth = 0
  let offset = 0
  let last = 0
  let raf = 0
  let running = false

  const measure = () => {
    const firstOfCopy = trackEl.querySelectorAll('[data-copy-start]')
    if (firstOfCopy.length > 1) setWidth = firstOfCopy[1].offsetLeft - firstOfCopy[0].offsetLeft
    paint()
  }
  const paint = () => {
    if (!setWidth) return
    const m = ((offset % setWidth) + setWidth) % setWidth
    // dir -1: content moves left (x from 0 to -setWidth); dir 1: moves right (x from -setWidth to 0)
    const x = dir < 0 ? -m : m - setWidth
    trackEl.style.transform = `translate3d(${x}px, 0, 0)`
  }
  const tick = (t) => {
    if (!running) return
    if (last) offset += (speed * (t - last)) / 1000
    last = t
    paint()
    raf = requestAnimationFrame(tick)
  }

  measure()
  const ro = new ResizeObserver(measure)
  ro.observe(trackEl)
  document.fonts?.ready?.then(measure)

  if (prefersReducedMotion()) return () => ro.disconnect()

  const stopView = inView(
    rowEl,
    () => {
      running = true
      last = 0
      raf = requestAnimationFrame(tick)
      return () => {
        running = false
        cancelAnimationFrame(raf)
      }
    },
    { amount: 0 },
  )
  return () => {
    running = false
    cancelAnimationFrame(raf)
    stopView()
    ro.disconnect()
  }
}

onMounted(() => {
  rows.forEach((row, i) => {
    if (rowEls.value[i] && trackEls.value[i]) cleanups.push(startTicker(rowEls.value[i], trackEls.value[i], row))
  })
})

onBeforeUnmount(() => cleanups.forEach((fn) => fn()))
</script>

<template>
  <section class="mx-marquee" data-section="marquee" aria-label="Accounts, transfers, payouts, multi-currency, onboarding and affiliates">
    <div
      v-for="(row, i) in rows"
      :key="row.key"
      ref="rowEls"
      :class="['mx-mq-row', 'mx-mq-row--' + row.tone]"
      aria-hidden="true"
    >
      <ul ref="trackEls" class="mx-mq-track">
        <template v-for="c in COPIES" :key="c">
          <template v-for="(w, j) in words" :key="c + w">
            <li class="mx-mq-item" :data-copy-start="j === 0 ? '' : null">
              <p class="mx-mq-word">{{ w }}</p>
            </li>
            <li class="mx-mq-item">
              <svg class="mx-mq-sep" viewBox="0 0 24 24">
                <path d="M 12 3.75 L 12 20.25 M 4.5 7.5 L 19.5 16.5 M 4.5 16.5 L 19.5 7.5" />
              </svg>
            </li>
          </template>
        </template>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.mx-marquee {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 112px 0 0;
  overflow: clip;
}
.mx-mq-row {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 6px 0 10px;
  overflow: clip;
}
.mx-mq-row--muted {
  padding-bottom: 14px;
}
.mx-mq-track {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 40px;
  margin: 0;
  padding: 0;
  list-style: none;
  will-change: transform;
}
.mx-mq-item {
  flex: none;
  position: relative;
}
.mx-mq-word {
  margin: 0;
  font-family: var(--mx-font);
  font-size: 120px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.04em;
  white-space: pre;
}
.mx-mq-row--dark .mx-mq-word {
  color: var(--mx-dark);
}
.mx-mq-row--muted .mx-mq-word {
  color: var(--mx-muted);
}
.mx-mq-sep {
  display: block;
  width: 54px;
  height: 54px;
  fill: none;
  stroke: var(--mx-brand);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@media (max-width: 1199.98px) {
  .mx-marquee {
    padding-top: 88px;
  }
  .mx-mq-word { font-size: 88px; }
  .mx-mq-sep { width: 42px; height: 42px; }
}
@media (max-width: 809.98px) {
  .mx-marquee {
    gap: 2px;
    padding-top: 64px;
  }
  .mx-mq-track { gap: 22px; }
  .mx-mq-word { font-size: 56px; }
  .mx-mq-sep { width: 28px; height: 28px; }
}
</style>
