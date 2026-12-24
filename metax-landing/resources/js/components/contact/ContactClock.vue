<script setup>
// Contact hero visual: "support around the clock".
// A 24-hour dial (noon at the top, midnight at the bottom; a warm day arc and a purple night arc) with a pin
// for each WhatsApp support region placed at that region's real local time (Intl time zones, ticking live).
// A radar sweep turns slowly and a signal pings out of the "24/7" centre. The region chips
// (ContactClockChips, placed under the intro) show the live local times; hovering one highlights its pin.
// Reduced motion: no sweep or ping, times still update.
import { computed } from 'vue'
import { FLAGS } from '@/components/home/flags.js'
import { REGIONS, hover, isDay, local, useSupportTick } from './supportClock.js'

useSupportTick()

const SIZE = 360
const C = SIZE / 2
const R = 138 // dial radius (pins sit on it)

// noon at the top, clockwise
const angleOf = (hours) => ((hours - 12) / 24) * 360 - 90
const point = (deg, r) => {
  const a = (deg * Math.PI) / 180
  return [C + Math.cos(a) * r, C + Math.sin(a) * r]
}

const pins = computed(() =>
  REGIONS.map((r) => {
    const t = local(r.tz)
    const deg = angleOf(t.h + t.m / 60)
    const [x, y] = point(deg, R)
    const day = isDay(t.h)
    return { ...r, time: t.text, day, x, y, deg }
  }),
)

// day arc 06:00 -> 18:00 across the top, night arc across the bottom
function arc(fromH, toH, r) {
  const [x0, y0] = point(angleOf(fromH), r)
  const [x1, y1] = point(angleOf(toH), r)
  const sweep = ((toH - fromH + 24) % 24) / 24 > 0.5 ? 1 : 0
  return `M ${x0} ${y0} A ${r} ${r} 0 ${sweep} 1 ${x1} ${y1}`
}
const ticks = Array.from({ length: 24 }, (_, h) => {
  const deg = angleOf(h)
  const major = h % 6 === 0
  const [x0, y0] = point(deg, R - (major ? 22 : 16))
  const [x1, y1] = point(deg, R - 10)
  const [lx, ly] = point(deg, R - 36)
  return { h, x0, y0, x1, y1, lx, ly, major }
})

</script>

<template>
  <div class="mx-clock">
    <div class="mx-clock__dial">
      <svg :viewBox="`0 0 ${SIZE} ${SIZE}`" class="mx-clock__svg" role="img" aria-label="Local time in each Metax support region">
        <defs>
          <radialGradient id="mxClockFace" cx="50%" cy="40%" r="60%">
            <stop offset="0" stop-color="#ffffff" />
            <stop offset="1" stop-color="#f1eaf6" />
          </radialGradient>
          <linearGradient id="mxClockDay" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#f0c27a" />
            <stop offset="0.5" stop-color="#e8a94b" />
            <stop offset="1" stop-color="#f0c27a" />
          </linearGradient>
          <linearGradient id="mxClockNight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#7e489b" />
            <stop offset="0.5" stop-color="#542a74" />
            <stop offset="1" stop-color="#7e489b" />
          </linearGradient>
          <linearGradient id="mxClockSweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#7e489b" stop-opacity="0" />
            <stop offset="1" stop-color="#7e489b" stop-opacity="0.22" />
          </linearGradient>
        </defs>

        <circle :cx="C" :cy="C" :r="R + 22" fill="url(#mxClockFace)" stroke="rgba(84,42,116,.12)" />
        <!-- day / night ring -->
        <path :d="arc(6, 18, R)" fill="none" stroke="url(#mxClockDay)" stroke-width="7" stroke-linecap="round" opacity=".9" />
        <path :d="arc(18, 6, R)" fill="none" stroke="url(#mxClockNight)" stroke-width="7" stroke-linecap="round" opacity=".85" />
        <!-- sun / moon marks -->
        <g :transform="`translate(${C} ${C - R - 0})`">
          <circle r="9" fill="#fff" stroke="#e8a94b" stroke-width="1.5" />
          <circle r="3.2" fill="#e8a94b" />
        </g>
        <g :transform="`translate(${C} ${C + R})`">
          <circle r="9" fill="#fff" stroke="#542a74" stroke-width="1.5" />
          <path d="M1.8 -4.2a4.6 4.6 0 1 0 2.6 7.6 3.8 3.8 0 0 1 -2.6 -7.6Z" fill="#542a74" />
        </g>

        <!-- hour ticks -->
        <g class="mx-clock__ticks">
          <line v-for="t in ticks" :key="t.h" :x1="t.x0" :y1="t.y0" :x2="t.x1" :y2="t.y1" :class="{ 'is-major': t.major }" />
          <text v-for="t in ticks.filter((k) => k.major)" :key="'l' + t.h" :x="t.lx" :y="t.ly" class="mx-clock__hour">{{ String(t.h).padStart(2, '0') }}</text>
        </g>

        <!-- radar sweep -->
        <g class="mx-clock__sweep">
          <path :d="`M ${C} ${C} L ${C + R - 12} ${C} A ${R - 12} ${R - 12} 0 0 0 ${point(-38, R - 12)[0]} ${point(-38, R - 12)[1]} Z`" fill="url(#mxClockSweep)" />
        </g>

        <!-- spokes to the region pins -->
        <line
          v-for="p in pins"
          :key="'s' + p.id"
          :x1="C"
          :y1="C"
          :x2="p.x"
          :y2="p.y"
          class="mx-clock__spoke"
          :class="{ 'is-hot': hover === p.id }"
        />

        <!-- centre -->
        <circle :cx="C" :cy="C" r="44" class="mx-clock__ping" />
        <circle :cx="C" :cy="C" r="44" class="mx-clock__ping mx-clock__ping--2" />
        <circle :cx="C" :cy="C" r="44" fill="#21102f" />
        <text :x="C" :y="C + 2" class="mx-clock__247">24/7</text>
        <text :x="C" :y="C + 20" class="mx-clock__sub">SUPPORT</text>
      </svg>

      <!-- region pins (HTML so the flags stay crisp) -->
      <span
        v-for="p in pins"
        :key="p.id"
        class="mx-clock__pin"
        :class="{ 'is-hot': hover === p.id, 'is-night': !p.day }"
        :style="{ left: (p.x / SIZE) * 100 + '%', top: (p.y / SIZE) * 100 + '%' }"
        aria-hidden="true"
      >
        <svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[p.flag]"></svg>
      </span>
    </div>

  </div>
</template>

<style scoped>
.mx-clock {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  width: 100%;
}
.mx-clock__dial {
  position: relative;
  width: 100%;
  max-width: 400px;
  aspect-ratio: 1;
}
.mx-clock__svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  filter: drop-shadow(0 24px 40px rgba(84, 42, 116, 0.18));
}
.mx-clock__ticks line { stroke: rgba(84, 42, 116, 0.22); stroke-width: 1.2; stroke-linecap: round; }
.mx-clock__ticks line.is-major { stroke: rgba(84, 42, 116, 0.5); stroke-width: 1.8; }
.mx-clock__hour {
  fill: var(--mx-muted);
  font-family: var(--mx-mono);
  font-size: 10px;
  text-anchor: middle;
  dominant-baseline: middle;
}
.mx-clock__sweep path {
  transform-box: view-box;
  transform-origin: 180px 180px;
  animation: mx-clock-sweep 9s linear infinite;
}
@keyframes mx-clock-sweep { to { transform: rotate(360deg); } }

.mx-clock__spoke {
  stroke: rgba(84, 42, 116, 0.28);
  stroke-width: 1.4;
  stroke-dasharray: 3 5;
  animation: mx-clock-flow 1.6s linear infinite;
  transition: stroke 0.25s, stroke-width 0.25s;
}
.mx-clock__spoke.is-hot { stroke: var(--mx-brand); stroke-width: 2.2; }
@keyframes mx-clock-flow { to { stroke-dashoffset: -16; } }

.mx-clock__ping {
  fill: none;
  stroke: rgba(126, 72, 155, 0.5);
  stroke-width: 2;
  transform-box: fill-box;
  transform-origin: center;
  animation: mx-clock-ping 3.2s cubic-bezier(0.2, 0.6, 0.3, 1) infinite;
}
.mx-clock__ping--2 { animation-delay: 1.6s; }
@keyframes mx-clock-ping {
  from { transform: scale(1); opacity: 0.8; }
  to { transform: scale(2.4); opacity: 0; }
}
.mx-clock__247 {
  fill: #fff;
  font-family: var(--mx-font);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.03em;
  text-anchor: middle;
}
.mx-clock__sub {
  fill: rgba(241, 234, 246, 0.7);
  font-family: var(--mx-mono);
  font-size: 7.5px;
  letter-spacing: 0.18em;
  text-anchor: middle;
}

.mx-clock__pin {
  position: absolute;
  width: 30px;
  height: 30px;
  margin: -15px 0 0 -15px;
  overflow: hidden;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 0 0 3px #fff, 0 0 0 4px rgba(84, 42, 116, 0.18), 0 10px 20px -8px rgba(33, 16, 47, 0.5);
  transition: transform 0.3s var(--mx-ease), box-shadow 0.3s, left 1s var(--mx-ease), top 1s var(--mx-ease);
}
.mx-clock__pin svg { display: block; width: 100%; height: 100%; }
.mx-clock__pin.is-hot {
  transform: scale(1.25);
  box-shadow: 0 0 0 3px #fff, 0 0 0 5px var(--mx-brand), 0 14px 24px -8px rgba(33, 16, 47, 0.55);
}

@media (prefers-reduced-motion: reduce) {
  .mx-clock__sweep path,
  .mx-clock__spoke,
  .mx-clock__ping { animation: none; }
  .mx-clock__ping { opacity: 0; }
}
</style>
