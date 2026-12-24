<script setup>
import { FLAGS } from './flags.js'
// Hero visual: the Metax platform at the centre, wired to its accounts, rails and products.
// Nodes sit on an ellipse sized to the container (12 nodes when wide, 8 when narrow). Glowing pulses run
// along the spokes (to and from the centre) and around the ring; the centre breathes. SVG + SMIL, no images.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({ compact: { type: Boolean, default: false } })

const ALL_NODES = [
  { title: 'GBP Accounts', sub: 'Faster Payments', key: true, flag: 'gb' },
  { title: 'EUR Accounts', sub: 'SEPA Instant', key: true, flag: 'eu' },
  { title: 'AED Accounts', sub: 'UAE Dirham', key: true, flag: 'ae' },
  { title: 'CHAPS', sub: 'Same-day', icon: 'clock', logo: '/logos/chaps.svg' },
  { title: 'Bacs', sub: 'UK transfers', icon: 'bank', logo: '/logos/bacs.png' },
  { title: 'Mass Payouts', sub: 'CSV · Excel upload', key: true, icon: 'users', logo: '/logos/mass-payouts.svg' },
  { title: 'Cards', sub: 'Coming soon', icon: 'card', mid: false, brands: ['card'] },
  { title: 'SWIFT', sub: '180+ countries', key: true, icon: 'globe', logo: '/logos/swift.svg' },
  { title: 'Affiliates', sub: 'Refer · Earn', icon: 'share', mid: false, logo: '/logos/affiliates.svg' },
  { title: 'Multi-Currency', sub: '4 currencies', key: true, icon: 'exchange', flags: ['gb', 'eu', 'us', 'ae'] },
  { title: 'Mobile Apps', sub: 'iOS · Android', key: true, icon: 'phone', brands: ['apple', 'play'] },
  { title: 'USD Accounts', sub: 'ACH · Fedwire', key: true, flag: 'us' },
]

// Real store marks (24px grid, filled) for nodes that have an official logo
const BRANDS = {
  card: '<defs><linearGradient id="mxCardG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9b5fc0"/><stop offset="1" stop-color="#542a74"/></linearGradient></defs><rect x="1.5" y="5" width="21" height="14" rx="2.4" fill="url(#mxCardG)"/><rect x="4" y="8.6" width="4.6" height="3.6" rx=".8" fill="#F5C451"/><path d="M4 15.6h6M12 15.6h3" stroke="#fff" stroke-opacity=".75" stroke-width="1.2" stroke-linecap="round"/><circle cx="17.4" cy="9.6" r="1.6" fill="#fff" fill-opacity=".55"/>',
  apple: '<path fill="#000" d="M16.37 12.62c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.74 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.32-3.5ZM14.2 6.16c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.68-.92 2.67.97.08 1.96-.49 2.56-1.22Z"/>',
  play: '<path fill="#4285F4" d="M3.6 1.9 13.7 12 3.6 22.1c-.35-.2-.6-.62-.6-1.15V3.05c0-.53.25-.95.6-1.15Z"/><path fill="#34A853" d="M3.6 1.9c.3-.17.7-.19 1.12.05L17.2 9.1 13.7 12 3.6 1.9Z"/><path fill="#EA4335" d="M3.6 22.1 13.7 12l3.5 2.9-12.48 7.15c-.42.24-.82.22-1.12.05Z"/><path fill="#FBBC04" d="M17.2 9.1 20.3 10.88c.93.53.93 1.71 0 2.24L17.2 14.9 13.7 12l3.5-2.9Z"/>',
}

// Line icons (24px grid, stroke = currentColor)
const ICONS = {
  exchange: '<path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  users: '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M15.5 5.6a3 3 0 0 1 0 5.8M20.5 19a5.5 5.5 0 0 0-3.2-5"/>',
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 14.5h3"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17"/>',
  share: '<circle cx="6.5" cy="12" r="2.5"/><circle cx="17.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/><path d="M8.7 10.9l6.6-3.3M8.7 13.1l6.6 3.3"/>',
  phone: '<rect x="7" y="3" width="10" height="18" rx="2.2"/><path d="M11 17.5h2"/>',
  bank: '<path d="M3.5 9.5 12 4l8.5 5.5M5.5 10v7.5M10 10v7.5M14 10v7.5M18.5 10v7.5M3.5 20h17"/>',
}

// Flags (60x40 artwork, cropped into a circle by CSS)

const root = ref(null)
const size = ref({ w: 0, h: 0 })
let ro

onMounted(() => {
  ro = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect
    size.value = { w: Math.round(width), h: Math.round(height) }
  })
  ro.observe(root.value)
})
onBeforeUnmount(() => ro?.disconnect())

const narrow = computed(() => props.compact && size.value.w < 560)
const mid = computed(() => !narrow.value && size.value.w < 1000)
const nodeBox = computed(() => (narrow.value ? { w: 136, h: 46 } : mid.value ? { w: 150, h: 50 } : { w: 176, h: 54 }))
const centerR = computed(() => (narrow.value ? 40 : 58))

const layout = computed(() => {
  const { w, h } = size.value
  if (!w || !h) return null
  const cx = w / 2
  const cy = h / 2
  const box = nodeBox.value
  let nodes
  if (narrow.value) {
    // Phone: two columns of four, clockwise from the top right, the X between them.
    const list = ALL_NODES.filter((n) => n.key).slice(0, 8)
    const pad = 10
    const colX = w / 2 - box.w / 2 - pad
    const rows = [-0.84, -0.4, 0.4, 0.84].map((f) => f * (h / 2 - box.h / 2 - pad) / 0.84)
    const slots = [
      ...rows.map((y) => ({ x: cx + colX, y: cy + y })),
      ...rows.slice().reverse().map((y) => ({ x: cx - colX, y: cy + y })),
    ]
    nodes = list.map((n, i) => ({ ...n, ...slots[i], i }))
  } else {
    // Wide: an ellipse; 12 nodes on desktop, 10 on tablet widths.
    const list = mid.value ? ALL_NODES.filter((n) => n.mid !== false) : ALL_NODES
    const pad = 24
    const rx = w / 2 - box.w / 2 - pad
    const ry = h / 2 - box.h / 2 - pad
    nodes = list.map((n, i) => {
      const t = -Math.PI / 2 + (i * 2 * Math.PI) / list.length
      return { ...n, x: cx + rx * Math.cos(t), y: cy + ry * Math.sin(t), i }
    })
  }
  // Pulses: every spoke gets one (alternating inbound / outbound), every second ring edge gets one.
  const spokes = nodes.map((n, i) => {
    const inbound = i % 2 === 0
    const from = inbound ? n : { x: cx, y: cy }
    const to = inbound ? { x: cx, y: cy } : n
    return { from, to, dur: 5.2 + ((i * 7) % 5) * 0.7, begin: (i * 1.07) % 6 }
  })
  const ring = nodes
    .map((n, i) => ({ from: n, to: nodes[(i + 1) % nodes.length], dur: 7.6 + (i % 3) * 1.2, begin: (i * 1.8) % 8 }))
    .filter((_, i) => i % 2 === 1)
  return { cx, cy, nodes, spokes, ring }
})

const pts = (a, b) => `${a.x.toFixed(1)};${b.x.toFixed(1)}`
const ptsY = (a, b) => `${a.y.toFixed(1)};${b.y.toFixed(1)}`
</script>

<template>
  <div ref="root" class="mx-net" :class="{ 'is-narrow': narrow, 'is-mid': mid }" role="img" aria-label="The Metax platform connects GBP, EUR, USD and AED accounts, multi-currency, mass payouts, SWIFT, CHAPS, Bacs, mobile apps and affiliates.">
    <template v-if="layout">
      <svg class="mx-net__svg" :viewBox="`0 0 ${size.w} ${size.h}`" :width="size.w" :height="size.h" aria-hidden="true">
        <defs>
          <radialGradient id="mx-net-dot">
            <stop offset="0%" stop-color="#7e489b" />
            <stop offset="40%" stop-color="#a36fc4" stop-opacity="0.55" />
            <stop offset="100%" stop-color="#d9c4f2" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- ring between neighbouring nodes -->
        <polygon
          class="mx-net__ring"
          :points="layout.nodes.map((n) => `${n.x.toFixed(1)},${n.y.toFixed(1)}`).join(' ')"
        />
        <!-- spokes -->
        <line
          v-for="n in layout.nodes"
          :key="`s${n.i}`"
          class="mx-net__spoke"
          :x1="layout.cx"
          :y1="layout.cy"
          :x2="n.x"
          :y2="n.y"
        />

        <!-- travelling pulses -->
        <g class="mx-net__pulses">
          <g v-for="(p, i) in [...layout.spokes, ...layout.ring]" :key="`p${i}-${size.w}`">
            <circle r="9" fill="url(#mx-net-dot)" opacity="0">
              <animate attributeName="cx" :values="pts(p.from, p.to)" :dur="`${p.dur}s`" :begin="`${p.begin}s`" repeatCount="indefinite" />
              <animate attributeName="cy" :values="ptsY(p.from, p.to)" :dur="`${p.dur}s`" :begin="`${p.begin}s`" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" :dur="`${p.dur}s`" :begin="`${p.begin}s`" repeatCount="indefinite" />
            </circle>
            <circle r="2.4" fill="#542a74" opacity="0">
              <animate attributeName="cx" :values="pts(p.from, p.to)" :dur="`${p.dur}s`" :begin="`${p.begin}s`" repeatCount="indefinite" />
              <animate attributeName="cy" :values="ptsY(p.from, p.to)" :dur="`${p.dur}s`" :begin="`${p.begin}s`" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" :dur="`${p.dur}s`" :begin="`${p.begin}s`" repeatCount="indefinite" />
            </circle>
          </g>
        </g>
      </svg>

      <!-- centre -->
      <div
        class="mx-net__core"
        :style="{ left: `${layout.cx}px`, top: `${layout.cy}px`, width: `${centerR * 2}px`, height: `${centerR * 2}px` }"
      >
        <span class="mx-net__halo" aria-hidden="true"></span>
        <span class="mx-net__halo mx-net__halo--late" aria-hidden="true"></span>
        <img class="mx-net__logo" src="/metax-mark.svg" alt="" width="128" height="128" />
      </div>

      <!-- nodes -->
      <div
        v-for="n in layout.nodes"
        :key="`n${n.i}-${n.title}`"
        class="mx-net__node"
        :class="{ 'is-soon': n.sub === 'Coming soon' }"
        :style="{
          left: `${n.x}px`,
          top: `${n.y}px`,
          width: `${nodeBox.w}px`,
          height: `${nodeBox.h}px`,
          animationDelay: `${0.35 + n.i * 0.06}s`,
        }"
      >
        <span v-if="n.flag" class="mx-net__flag" aria-hidden="true">
          <svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[n.flag]"></svg>
        </span>
        <span v-else-if="n.flags" class="mx-net__flag" aria-hidden="true">
          <svg viewBox="0 0 40 40">
            <svg
              v-for="(f, fi) in n.flags"
              :key="f"
              :x="(fi % 2) * 20"
              :y="Math.floor(fi / 2) * 20"
              width="20"
              height="20"
              viewBox="0 0 60 40"
              preserveAspectRatio="xMidYMid slice"
              v-html="FLAGS[f]"
            ></svg>
            <path d="M20 0v40M0 20h40" stroke="#fff" stroke-width="1.6" />
          </svg>
        </span>
        <span v-else-if="n.logo" class="mx-net__brand" aria-hidden="true">
          <img :src="n.logo" alt="" width="18" height="18" />
        </span>
        <span v-else-if="n.brands" class="mx-net__brands" aria-hidden="true">
          <span v-for="b in n.brands" :key="b" class="mx-net__brand" :class="`is-${b}`">
            <svg viewBox="0 0 24 24" v-html="BRANDS[b]"></svg>
          </span>
        </span>
        <span v-else class="mx-net__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" v-html="ICONS[n.icon]"></svg>
        </span>
        <span class="mx-net__text">
          <b>{{ n.title }}</b>
          <span>{{ n.sub }}</span>
        </span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.mx-net {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: visible;
  background: radial-gradient(50% 60% at 50% 50%, rgba(217, 196, 242, 0.55) 0%, rgba(217, 196, 242, 0) 70%);
  font-family: var(--mx-font);
  -webkit-font-smoothing: antialiased;
}
.mx-net__svg { position: absolute; inset: 0; display: block; }
.mx-net__ring { fill: none; stroke: rgba(84, 42, 116, 0.12); stroke-width: 1; }
.mx-net__spoke { stroke: rgba(84, 42, 116, 0.16); stroke-width: 1; }

.mx-net__core {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  border-radius: 999px;
  transform: translate(-50%, -50%);
  background: radial-gradient(circle at 50% 35%, #ffffff 0%, #f6f0fb 75%);
  box-shadow:
    0 0 0 1px rgba(84, 42, 116, 0.18),
    0 0 44px 8px rgba(126, 72, 155, 0.22),
    0 12px 30px -12px rgba(84, 42, 116, 0.35);
  animation: mx-net-in 0.8s cubic-bezier(0.23, 1, 0.32, 1) both;
}
.mx-net__logo { width: 52%; height: auto; }
.mx-net__core-label { color: var(--mx-muted); font-size: 11px; font-weight: 500; letter-spacing: 0.02em; }
.mx-net__halo {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 1px solid rgba(126, 72, 155, 0.4);
  animation: mx-net-halo 5s ease-out infinite;
  pointer-events: none;
}
.mx-net__halo--late { animation-delay: 2.5s; }

.mx-net__node {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 10px;
  box-sizing: border-box;
  padding: 0 12px 0 10px;
  border-radius: 10px;
  transform: translate(-50%, -50%);
  background: #ffffff;
  box-shadow: 0 0 0 1px rgba(84, 42, 116, 0.12), 0 8px 24px -12px rgba(84, 42, 116, 0.3);
  white-space: nowrap;
  animation: mx-net-in 0.8s cubic-bezier(0.23, 1, 0.32, 1) both;
  transition: box-shadow 0.24s var(--mx-ease), background-color 0.24s var(--mx-ease);
}
.mx-net__node:hover { box-shadow: 0 0 0 1px rgba(84, 42, 116, 0.4), 0 10px 28px -10px rgba(84, 42, 116, 0.45); }
.mx-net__flag,
.mx-net__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  overflow: hidden;
  border-radius: 999px;
}
.mx-net__flag { box-shadow: 0 0 0 1px rgba(20, 18, 23, 0.1); }
.mx-net__flag svg { display: block; width: 100%; height: 100%; }
.mx-net__icon { background: var(--mx-brand-a11); color: var(--mx-brand); }
.mx-net__brands { display: flex; flex: none; }
.mx-net__brand {
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 0 0 1px rgba(20, 18, 23, 0.12);
}
.mx-net__brand + .mx-net__brand { margin-left: -8px; }
.mx-net__brand svg, .mx-net__brand img { display: block; width: 15px; height: 15px; }
.mx-net__brand img { width: 20px; height: 20px; }
.mx-net__brand.is-card svg { width: 20px; height: 20px; }
.mx-net__brand img[src$='chaps.svg'] { width: 24px; height: 24px; }
.is-mid .mx-net__brand, .is-narrow .mx-net__brand { width: 24px; height: 24px; }
.is-mid .mx-net__brand svg, .is-narrow .mx-net__brand svg { width: 13px; height: 13px; }
.is-mid .mx-net__brand img[src$='chaps.svg'], .is-narrow .mx-net__brand img[src$='chaps.svg'] { width: 21px; height: 21px; }
.is-mid .mx-net__brand img, .is-narrow .mx-net__brand img, .is-mid .mx-net__brand.is-card svg, .is-narrow .mx-net__brand.is-card svg { width: 17px; height: 17px; }
.mx-net__icon svg { width: 16px; height: 16px; }
.mx-net__text { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.mx-net__node b { color: var(--mx-ink); font-size: 13px; font-weight: 600; line-height: 1.1; letter-spacing: -0.01em; }
.mx-net__node span { color: var(--mx-muted); font-size: 11px; line-height: 1.1; }
.mx-net__node.is-soon span { color: var(--mx-brand); font-style: italic; }

.is-mid .mx-net__node { gap: 8px; padding: 0 10px 0 8px; }
.is-mid .mx-net__flag, .is-mid .mx-net__icon { width: 24px; height: 24px; }
.is-mid .mx-net__icon svg { width: 14px; height: 14px; }
.is-narrow .mx-net__node { gap: 7px; border-radius: 9px; padding: 0 8px 0 7px; }
.is-narrow .mx-net__flag, .is-narrow .mx-net__icon { width: 24px; height: 24px; }
.is-narrow .mx-net__icon svg { width: 14px; height: 14px; }
.is-narrow .mx-net__node b { font-size: 12px; }
.is-narrow .mx-net__node span { font-size: 10px; }
.is-narrow .mx-net__core-label { font-size: 10px; }

@keyframes mx-net-in {
  from { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
  to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}
@keyframes mx-net-halo {
  0% { transform: scale(1); opacity: 0.8; }
  100% { transform: scale(1.9); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .mx-net__pulses { display: none; }
  .mx-net__halo { animation: none; opacity: 0; }
  .mx-net__node, .mx-net__core { animation: none; }
}
</style>
