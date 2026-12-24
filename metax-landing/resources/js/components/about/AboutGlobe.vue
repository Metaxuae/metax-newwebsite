<script setup>
// About hero visual: an interactive world map on a globe, "money moving between the places Metax works".
// - Continents are drawn as dots: a 9,000-point Fibonacci sphere masked to land (landMask.js, Natural Earth).
// - Glowing markers sit on the regions from the footer's "Where We Operate" (UK, Europe, Canada, US,
//   Middle East, Asia, Africa); payment corridors arc between them with currency pulses (£, €, $, AED).
// - Interactive: hover or tap a marker (or a pager dot) to turn the globe to that region, light up its
//   corridors and show what Metax offers there. Left alone, it tours the regions in turn. Drag to spin.
// - Pauses off-screen; reduced motion shows still frames (no tour, no spin).
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { FLAGS } from '@/components/home/flags.js'
import { LAND_MASK, LAND_N } from './landMask.js'

// Region facts come from the live site and the footer's regulatory text.
const PLACES = [
  { id: 'uk', label: 'UK', lat: 51.5, lon: -0.1, flag: 'gb', side: 'left', tag: 'GBP', title: 'United Kingdom', lines: ['GBP accounts with UK account details', 'Faster Payments, Bacs and CHAPS'] },
  { id: 'eu', label: 'Europe', lat: 50.1, lon: 8.7, flag: 'eu', tag: 'EUR', title: 'Europe', lines: ['EUR accounts with dedicated IBANs', 'SEPA and SEPA Instant transfers'] },
  { id: 'ae', label: 'Middle East', lat: 25.2, lon: 55.3, flag: 'ae', tag: 'AED', title: 'Middle East', lines: ['AED accounts', 'Local AED transfers in the UAE'] },
  { id: 'as', label: 'Asia', lat: 1.35, lon: 103.8, tag: 'SWIFT', title: 'Asia', lines: ['International payments over SWIFT', 'Reach 180+ countries worldwide'] },
  { id: 'af', label: 'Africa', lat: -1.3, lon: 36.8, side: 'below', tag: 'SWIFT', title: 'Africa', lines: ['International payments over SWIFT', 'Reach 180+ countries worldwide'] },
  { id: 'us', label: 'US', lat: 40.7, lon: -74, flag: 'us', tag: 'USD', title: 'United States', lines: ['USD accounts', 'ACH and Fedwire transfers'] },
  { id: 'ca', label: 'Canada', lat: 49.3, lon: -123.1, side: 'left', tag: 'HQ', title: 'Canada', lines: ['Metax Payments Ltd, Vancouver', 'FINTRAC-registered MSB'] },
]
const IDX = Object.fromEntries(PLACES.map((p, i) => [p.id, i]))
// corridors: from -> to, currency shown on the pulse
const ROUTES = [
  ['uk', 'eu', '€'],
  ['uk', 'us', '$'],
  ['uk', 'ae', 'AED'],
  ['eu', 'ae', '€'],
  ['us', 'ca', '$'],
  ['ae', 'as', '$'],
  ['ae', 'af', 'AED'],
  ['eu', 'af', '€'],
  ['uk', 'ca', '£'],
  ['us', 'eu', '$'],
]

const wrap = ref(null)
const canvas = ref(null)
const labelEls = ref([])
const active = ref(0)
const place = computed(() => PLACES[active.value])

let ctx = null
let raf = 0
let size = 0
let dpr = 1
let io = null
let ro = null
let visible = true
let reduced = false

// rotation (radians): yaw spins around the axis, pitch tilts the north towards the viewer
let yaw = 0
let pitch = 0.6
let yawVel = 0
let targetYaw = null
let targetPitch = 0.6
let dragging = false
let lastX = 0
let lastY = 0
let lastT = 0
let tourTimer = 0
let resumeTimer = 0

const D2R = Math.PI / 180
const TAU = Math.PI * 2
const toVec = (lat, lon) => {
  const la = lat * D2R
  const lo = lon * D2R
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)]
}

// land dots: decode the bitmask and rebuild the same Fibonacci sphere
const LAND = []
{
  const bytes = atob(LAND_MASK)
  const g = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < LAND_N; i++) {
    if (!(bytes.charCodeAt(i >> 3) & (1 << (i & 7)))) continue
    const y = 1 - (i / (LAND_N - 1)) * 2
    const r = Math.sqrt(Math.max(0, 1 - y * y))
    const t = g * i
    LAND.push([Math.cos(t) * r, y, Math.sin(t) * r])
  }
}
// sparse ocean grid so the sphere still reads as a globe
const GRID = []
for (let lat = -60; lat <= 75; lat += 15) for (let lon = -180; lon < 180; lon += 4) GRID.push(toVec(lat, lon))
for (let lon = -180; lon < 180; lon += 30) for (let lat = -75; lat <= 75; lat += 4) GRID.push(toVec(lat, lon))

const PLACE_VEC = Object.fromEntries(PLACES.map((p) => [p.id, toVec(p.lat, p.lon)]))

// great-circle points between two unit vectors, lifted off the surface in the middle
function arcPoints(a, b, steps = 48) {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  const w = Math.acos(dot)
  const s = Math.sin(w) || 1
  const lift = 0.05 + w * 0.09
  const pts = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const k1 = Math.sin((1 - t) * w) / s
    const k2 = Math.sin(t * w) / s
    const h = 1 + lift * Math.sin(Math.PI * t)
    pts.push([(a[0] * k1 + b[0] * k2) * h, (a[1] * k1 + b[1] * k2) * h, (a[2] * k1 + b[2] * k2) * h])
  }
  return pts
}
const ARCS = ROUTES.map(([f, t, cur], i) => ({
  from: f,
  to: t,
  pts: arcPoints(PLACE_VEC[f], PLACE_VEC[t]),
  cur,
  speed: 0.0042 + (i % 4) * 0.0009,
  phase: (i * 0.37) % 1,
}))

function rotate(v) {
  const cy = Math.cos(yaw)
  const sy = Math.sin(yaw)
  const x1 = v[0] * cy + v[2] * sy
  const z1 = -v[0] * sy + v[2] * cy
  const cp = Math.cos(pitch)
  const sp = Math.sin(pitch)
  return [x1, v[1] * cp - z1 * sp, v[1] * sp + z1 * cp]
}

function resize() {
  const el = wrap.value
  if (!el || !canvas.value) return
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  size = el.clientWidth
  canvas.value.width = Math.round(size * dpr)
  canvas.value.height = Math.round(size * dpr)
  canvas.value.style.width = size + 'px'
  canvas.value.style.height = size + 'px'
  ctx = canvas.value.getContext('2d')
  draw(performance.now())
}

function draw(now) {
  if (!ctx) return
  const R = size * 0.38
  const cx = size / 2
  const cy = size / 2
  const proj = (p) => [cx + p[0] * R, cy - p[1] * R]
  const sel = PLACES[active.value].id
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, size, size)

  // atmosphere + ocean
  const glow = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.35)
  glow.addColorStop(0, 'rgba(126, 72, 155, 0.2)')
  glow.addColorStop(1, 'rgba(126, 72, 155, 0)')
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(cx, cy, R * 1.35, 0, TAU)
  ctx.fill()
  const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R)
  body.addColorStop(0, '#ffffff')
  body.addColorStop(0.7, '#f3edf8')
  body.addColorStop(1, '#e4d7ee')
  ctx.fillStyle = body
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, TAU)
  ctx.fill()
  ctx.strokeStyle = 'rgba(84, 42, 116, 0.14)'
  ctx.lineWidth = 1
  ctx.stroke()

  // ocean grid (faint)
  ctx.fillStyle = 'rgba(84, 42, 116, 0.1)'
  for (let i = 0; i < GRID.length; i++) {
    const p = rotate(GRID[i])
    if (p[2] <= 0.05) continue
    const [x, y] = proj(p)
    ctx.fillRect(x - 0.5, y - 0.5, 1, 1)
  }
  // continents
  const dr = Math.max(0.9, R / 190)
  for (let i = 0; i < LAND.length; i++) {
    const p = rotate(LAND[i])
    if (p[2] <= 0.02) continue
    const [x, y] = proj(p)
    ctx.fillStyle = `rgba(84, 42, 116, ${(0.22 + p[2] * 0.6).toFixed(3)})`
    ctx.beginPath()
    ctx.arc(x, y, dr * (0.75 + p[2] * 0.5), 0, TAU)
    ctx.fill()
  }

  // corridors + pulses (the selected region's corridors are highlighted)
  const t = now / 16.67
  const vis = (p) => p[2] > 0 || p[0] * p[0] + p[1] * p[1] > 1
  for (const arc of ARCS) {
    const hot = arc.from === sel || arc.to === sel
    const P = arc.pts.map(rotate)
    ctx.lineWidth = hot ? 2 : 1.2
    for (let i = 1; i < P.length; i++) {
      if (!vis(P[i]) || !vis(P[i - 1])) continue
      const [x0, y0] = proj(P[i - 1])
      const [x1, y1] = proj(P[i])
      const depth = Math.max(0.25, Math.min(1, (P[i][2] + 0.6) / 1.2))
      ctx.strokeStyle = hot ? `rgba(84, 42, 116, ${(0.85 * depth).toFixed(3)})` : `rgba(126, 72, 155, ${(0.28 * depth).toFixed(3)})`
      ctx.beginPath()
      ctx.moveTo(x0, y0)
      ctx.lineTo(x1, y1)
      ctx.stroke()
    }
    const u = (arc.phase + t * arc.speed * (hot ? 1.4 : 1)) % 1
    const hi = Math.round(u * (P.length - 1))
    const head = P[hi]
    if (!vis(head)) continue
    for (let k = 8; k >= 0; k--) {
      const q = P[Math.max(0, hi - k)]
      if (!vis(q)) continue
      const [x, y] = proj(q)
      ctx.fillStyle = `rgba(215, 154, 59, ${((1 - k / 9) * (hot ? 0.95 : 0.6)).toFixed(3)})`
      ctx.beginPath()
      ctx.arc(x, y, 1 + (1 - k / 9) * (hot ? 2.6 : 1.8), 0, TAU)
      ctx.fill()
    }
    const [hx, hy] = proj(head)
    const halo = ctx.createRadialGradient(hx, hy, 0, hx, hy, 12)
    halo.addColorStop(0, 'rgba(215, 154, 59, 0.45)')
    halo.addColorStop(1, 'rgba(215, 154, 59, 0)')
    ctx.fillStyle = halo
    ctx.beginPath()
    ctx.arc(hx, hy, 12, 0, TAU)
    ctx.fill()
    if (hot) {
      ctx.font = '600 10.5px Inter, system-ui, sans-serif'
      const w = ctx.measureText(arc.cur).width + 12
      ctx.fillStyle = 'rgba(33, 16, 47, 0.9)'
      ctx.beginPath()
      if (ctx.roundRect) ctx.roundRect(hx + 8, hy - 20, w, 17, 8.5)
      else ctx.rect(hx + 8, hy - 20, w, 17)
      ctx.fill()
      ctx.fillStyle = '#fff'
      ctx.fillText(arc.cur, hx + 14, hy - 8)
    }
  }

  // markers (canvas) + labels (HTML)
  PLACES.forEach((pl, i) => {
    const p = rotate(PLACE_VEC[pl.id])
    const [x, y] = proj(p)
    const front = p[2] > 0
    const on = i === active.value
    if (front) {
      const pulse = (Math.sin(now / 520 + i) + 1) / 2
      ctx.fillStyle = `rgba(84, 42, 116, ${((on ? 0.22 : 0.14) + pulse * 0.12).toFixed(3)})`
      ctx.beginPath()
      ctx.arc(x, y, (on ? 10 : 7) + pulse * (on ? 8 : 5), 0, TAU)
      ctx.fill()
      ctx.fillStyle = on ? '#d79a3b' : '#542a74'
      ctx.beginPath()
      ctx.arc(x, y, on ? 5 : 4, 0, TAU)
      ctx.fill()
      ctx.fillStyle = '#fff'
      ctx.beginPath()
      ctx.arc(x, y, 1.7, 0, TAU)
      ctx.fill()
    }
    const el = labelEls.value[i]
    if (el) {
      const o = front ? Math.min(1, p[2] * 4) : 0
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
      el.style.opacity = o.toFixed(2)
      el.style.visibility = o < 0.05 ? 'hidden' : 'visible'
    }
  })
}

const shortest = (from, to) => {
  let d = (to - from) % TAU
  if (d > Math.PI) d -= TAU
  if (d < -Math.PI) d += TAU
  return d
}

function frame(now) {
  raf = 0
  if (!dragging) {
    if (targetYaw !== null) {
      // turn to the selected region (yaw = -longitude, pitch ~ latitude)
      yaw += shortest(yaw, targetYaw) * 0.06
      pitch += (targetPitch - pitch) * 0.06
    } else {
      yaw += yawVel
      yawVel *= 0.95
      pitch += (targetPitch - pitch) * 0.03
    }
  }
  draw(now)
  if (visible) raf = requestAnimationFrame(frame)
}
function start() {
  if (!raf) raf = requestAnimationFrame(frame)
}
function stop() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
}

function focus(i) {
  active.value = i
  const p = PLACES[i]
  targetYaw = -p.lon * D2R
  targetPitch = Math.max(0.15, Math.min(0.85, p.lat * D2R * 0.85 + 0.12))
  if (reduced) {
    yaw = targetYaw
    pitch = targetPitch
    draw(performance.now())
  }
}
function scheduleTour(delay = 3800) {
  clearTimeout(tourTimer)
  if (reduced) return
  tourTimer = setTimeout(() => {
    focus((active.value + 1) % PLACES.length)
    scheduleTour()
  }, delay)
}
// a person picked a region: stay on it, resume the tour after a while
function pick(i) {
  focus(i)
  clearTimeout(tourTimer)
  clearTimeout(resumeTimer)
  resumeTimer = setTimeout(() => scheduleTour(0), 9000)
}

function onDown(e) {
  dragging = true
  targetYaw = null
  clearTimeout(tourTimer)
  clearTimeout(resumeTimer)
  lastX = e.clientX
  lastY = e.clientY
  lastT = performance.now()
  try {
    e.currentTarget.setPointerCapture(e.pointerId)
  } catch {}
}
function onMove(e) {
  if (!dragging) return
  const dx = e.clientX - lastX
  const dy = e.clientY - lastY
  const now = performance.now()
  const k = 1 / (size * 0.38)
  yaw += dx * k
  pitch = Math.max(-0.3, Math.min(1.2, pitch + dy * k))
  targetPitch = pitch
  yawVel = Math.max(-0.05, Math.min(0.05, (dx * k) / Math.max(1, (now - lastT) / 16.67)))
  lastX = e.clientX
  lastY = e.clientY
  lastT = now
  if (reduced) draw(now)
}
function onUp() {
  if (!dragging) return
  dragging = false
  resumeTimer = setTimeout(() => scheduleTour(0), 6000)
}
function onKey(e) {
  const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
  if (!d) return
  e.preventDefault()
  pick((active.value + d + PLACES.length) % PLACES.length)
}

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  focus(0)
  yaw = targetYaw
  pitch = targetPitch
  resize()
  ro = new ResizeObserver(resize)
  ro.observe(wrap.value)
  io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting
    visible ? start() : stop()
  })
  io.observe(wrap.value)
  start()
  scheduleTour()
})
onBeforeUnmount(() => {
  stop()
  io?.disconnect()
  ro?.disconnect()
  clearTimeout(tourTimer)
  clearTimeout(resumeTimer)
})
</script>

<template>
  <div class="mx-globe-wrap">
    <div
      ref="wrap"
      class="mx-globe"
      @pointerdown="onDown"
      @pointermove="onMove"
      @pointerup="onUp"
      @pointercancel="onUp"
    >
      <canvas
        ref="canvas"
        class="mx-globe__canvas"
        role="img"
        aria-label="World map on a globe showing Metax payment corridors between the UK, Europe, the Middle East, Asia, Africa, the US and Canada"
      ></canvas>
      <span class="mx-globe__orbit" aria-hidden="true">
        <i v-for="c in ['£', '€', '$', 'AED']" :key="c">{{ c }}</i>
      </span>
      <span
        v-for="(p, i) in PLACES"
        :key="p.id"
        :ref="(el) => (labelEls[i] = el)"
        class="mx-globe__label"
        :class="[p.side && `mx-globe__label--${p.side}`, { 'is-active': active === i }]"
      >
        <button
          type="button"
          class="mx-globe__chip"
          :aria-pressed="active === i"
          @pointerdown.stop
          @pointerenter="pick(i)"
          @click="pick(i)"
        >
          <span v-if="p.flag" class="mx-globe__flag">
            <svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[p.flag]"></svg>
          </span>
          <span v-else class="mx-globe__dot"></span>
          {{ p.label }}
        </button>
      </span>
    </div>

    <!-- region card -->
    <div class="mx-globe-card" role="group" aria-label="Where Metax operates" @keydown="onKey">
      <Transition name="mx-gc" mode="out-in">
        <div :key="place.id" class="mx-globe-card__body" aria-live="polite">
          <span class="mx-globe-card__icon" aria-hidden="true">
            <svg v-if="place.flag" viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[place.flag]"></svg>
            <svg v-else viewBox="0 0 24 24" class="mx-globe-card__glyph">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17" />
            </svg>
          </span>
          <span class="mx-globe-card__text">
            <span class="mx-globe-card__head">
              <b>{{ place.title }}</b>
              <span class="mx-globe-card__tag">{{ place.tag }}</span>
            </span>
            <span v-for="l in place.lines" :key="l" class="mx-globe-card__line">{{ l }}</span>
          </span>
        </div>
      </Transition>
      <div class="mx-globe-card__pager" role="tablist" aria-label="Regions">
        <button
          v-for="(p, i) in PLACES"
          :key="p.id"
          type="button"
          role="tab"
          class="mx-globe-card__pip"
          :class="{ 'is-on': active === i }"
          :aria-selected="active === i"
          :aria-label="p.title"
          :tabindex="active === i ? 0 : -1"
          @click="pick(i)"
        ></button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mx-globe-wrap {
  position: relative;
  width: 100%;
}
.mx-globe {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  container-type: inline-size;
  touch-action: pan-y;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
}
.mx-globe:active { cursor: grabbing; }
.mx-globe__canvas {
  position: absolute;
  inset: 0;
  display: block;
}

/* a slow outer ring with the four account currencies */
.mx-globe__orbit {
  position: absolute;
  inset: 4%;
  border: 1px dashed rgba(84, 42, 116, 0.18);
  border-radius: 50%;
  pointer-events: none;
}
.mx-globe__orbit i {
  position: absolute;
  top: 50%;
  left: 50%;
  display: grid;
  place-items: center;
  min-width: 34px;
  height: 34px;
  margin: -17px 0 0 -17px;
  padding: 0 8px;
  box-sizing: border-box;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 0 0 1px rgba(84, 42, 116, 0.12), 0 8px 18px -10px rgba(84, 42, 116, 0.5);
  color: var(--mx-brand);
  font-size: 13px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: -0.01em;
  animation: mx-globe-upright 60s linear infinite;
}
.mx-globe__orbit i:nth-child(1) { --a: 20deg; }
.mx-globe__orbit i:nth-child(2) { --a: 110deg; }
.mx-globe__orbit i:nth-child(3) { --a: 200deg; }
.mx-globe__orbit i:nth-child(4) { --a: 290deg; }
@keyframes mx-globe-upright {
  from { transform: rotate(var(--a)) translateX(46cqi) rotate(calc(-1 * var(--a))); }
  to { transform: rotate(calc(var(--a) + 360deg)) translateX(46cqi) rotate(calc(-1 * var(--a) - 360deg)); }
}

.mx-globe__label {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  opacity: 0;
  will-change: transform, opacity;
}
.mx-globe__label.is-active { z-index: 2; }
.mx-globe__chip {
  position: absolute;
  left: 10px;
  bottom: 8px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  margin: 0;
  padding: 0 10px 0 4px;
  border: 0;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  box-shadow: 0 0 0 1px rgba(84, 42, 116, 0.12), 0 8px 18px -10px rgba(33, 16, 47, 0.45);
  color: var(--mx-ink);
  font-family: var(--mx-font);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.01em;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.25s, color 0.25s, box-shadow 0.25s, transform 0.25s var(--mx-ease);
}
.mx-globe__chip:hover { transform: translateY(-1px); }
.mx-globe__label.is-active .mx-globe__chip {
  background: var(--mx-brand);
  color: #fff;
  box-shadow: 0 10px 22px -10px rgba(84, 42, 116, 0.8);
}
.mx-globe__chip:focus-visible { outline: 2px solid var(--mx-brand); outline-offset: 2px; }
.mx-globe__label--left .mx-globe__chip { left: auto; right: 10px; }
.mx-globe__label--below .mx-globe__chip { bottom: auto; top: 10px; }
.mx-globe__flag {
  display: block;
  width: 18px;
  height: 18px;
  overflow: hidden;
  border-radius: 999px;
  box-shadow: 0 0 0 1px rgba(20, 18, 23, 0.1);
}
.mx-globe__flag svg { display: block; width: 100%; height: 100%; }
.mx-globe__dot {
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: radial-gradient(circle, var(--mx-brand) 0 3px, var(--mx-brand-a11) 3.5px);
}
.mx-globe__label.is-active .mx-globe__dot { background: radial-gradient(circle, #fff 0 3px, rgba(255, 255, 255, 0.25) 3.5px); }

/* region card under the globe */
.mx-globe-card {
  position: relative;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: min(420px, 92%);
  min-height: 78px;
  margin: -44px auto 0;
  padding: 14px 16px;
  box-sizing: border-box;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.94);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  box-shadow: 0 0 0 1px rgba(84, 42, 116, 0.1), 0 22px 40px -22px rgba(33, 16, 47, 0.45);
}
.mx-globe-card__body { display: flex; align-items: center; gap: 12px; min-width: 0; }
.mx-globe-card__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 40px;
  height: 40px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--mx-brand-a07);
  box-shadow: 0 0 0 1px rgba(20, 18, 23, 0.08);
}
.mx-globe-card__icon svg { display: block; width: 100%; height: 100%; }
.mx-globe-card__icon .mx-globe-card__glyph {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: var(--mx-brand);
  stroke-width: 1.6;
  stroke-linecap: round;
}
.mx-globe-card__text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.mx-globe-card__head { display: flex; align-items: center; gap: 8px; }
.mx-globe-card__head b { color: var(--mx-ink); font-size: 15px; font-weight: 600; letter-spacing: -0.015em; }
.mx-globe-card__tag {
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--mx-brand-a11);
  color: var(--mx-brand);
  font-family: var(--mx-mono);
  font-size: 10.5px;
  line-height: 1.3;
}
.mx-globe-card__line { color: var(--mx-body); font-size: 13px; line-height: 1.35; letter-spacing: -0.01em; }
.mx-globe-card__pager { display: flex; flex: none; gap: 6px; }
.mx-globe-card__pip {
  width: 7px;
  height: 7px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: rgba(84, 42, 116, 0.2);
  cursor: pointer;
  transition: background-color 0.25s, transform 0.25s;
}
.mx-globe-card__pip.is-on { background: var(--mx-brand); transform: scale(1.25); }
.mx-globe-card__pip:focus-visible { outline: 2px solid var(--mx-brand); outline-offset: 2px; }

.mx-gc-enter-active, .mx-gc-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.mx-gc-enter-from { opacity: 0; transform: translateY(6px); }
.mx-gc-leave-to { opacity: 0; transform: translateY(-6px); }

@media (prefers-reduced-motion: reduce) {
  .mx-globe__orbit i { animation: none; transform: rotate(var(--a)) translateX(46cqi) rotate(calc(-1 * var(--a))); }
}
</style>
