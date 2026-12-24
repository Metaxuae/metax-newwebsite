<script setup>
// Template "Logos": mono eyebrow + logo ticker (Framer ticker: 40px/s leftwards, gap 72px desktop /
// 40px tablet / 36px phone, no hover slow-down) with 120px fade edges (48px on phone).
import { onBeforeUnmount, onMounted, ref } from 'vue'

// Technology partners listed on metaxpayments.com, shown with their own colour logos (public/partners).
// w/h are the files' intrinsic sizes, so the browser reserves the right box before they load.
const logos = [
  { name: 'Amazon Web Services', src: '/partners/aws.webp', w: 200, h: 120, size: 40 },
  { name: 'Amazon CloudFront', src: '/partners/cloudfront.svg', w: 359, h: 101 },
  { name: 'AWS WAF', src: '/partners/waf.webp', w: 348, h: 120 },
  { name: 'Amazon Aurora', src: '/partners/aurora.svg', w: 302, h: 104 },
  { name: 'Sumsub', src: '/partners/sumsub.webp', w: 526, h: 120, size: 28 },
  { name: 'Brevo', src: '/partners/brevo.webp', w: 407, h: 120, size: 30 },
  { name: 'Direct7 Networks', src: '/partners/d7.webp', w: 531, h: 120, size: 30 },
  { name: 'Microsoft Office 365', src: '/partners/office1.webp', w: 552, h: 120, size: 30 },
  { name: 'Firebase', src: '/partners/firebase.webp', w: 428, h: 120, size: 32 },
]

const COPIES = 4
const SPEED = 40 // px per second (template tickerEffectVelocity)

const track = ref(null)
const firstSet = ref(null)
let ro = null

function measure() {
  if (!track.value || !firstSet.value) return
  const w = firstSet.value.getBoundingClientRect().width
  track.value.style.setProperty('--mx-set', `${w}px`)
  track.value.style.setProperty('--mx-dur', `${w / SPEED}s`)
}

onMounted(() => {
  measure()
  ro = new ResizeObserver(measure)
  if (firstSet.value) ro.observe(firstSet.value)
})

onBeforeUnmount(() => ro?.disconnect())
</script>

<template>
  <section class="mx-logos" data-section="logos">
    <div class="mx-logos__container">
      <p class="mx-eyebrow mx-logos__eyebrow">Built with trusted technology partners</p>
      <div class="mx-logos__wrap">
        <div v-appear class="mx-logos__row">
          <div ref="track" class="mx-logos__track">
            <ul
              v-for="copy in COPIES"
              :key="copy"
              :ref="copy === 1 ? (el) => (firstSet = el) : undefined"
              class="mx-logos__set"
              :aria-hidden="copy > 1 ? 'true' : undefined"
            >
              <li v-for="logo in logos" :key="logo.name" class="mx-logos__logo">
                <img
                  :src="logo.src"
                  :alt="copy > 1 ? '' : logo.name"
                  :width="logo.w"
                  :height="logo.h"
                  :style="{ '--mx-logo-h': `${logo.size || 34}px` }"
                  loading="lazy"
                  decoding="async"
                />
              </li>
            </ul>
          </div>
        </div>
        <div class="mx-logos__fade mx-logos__fade--left" aria-hidden="true"></div>
        <div class="mx-logos__fade mx-logos__fade--right" aria-hidden="true"></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-logos {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 64px 40px 0;
  box-sizing: border-box;
  font-family: var(--mx-font);
}

.mx-logos__container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  width: 100%;
  max-width: 1200px;
}

.mx-logos__eyebrow { width: 100%; text-align: center; }

.mx-logos__wrap {
  position: relative;
  display: flex;
  width: 100%;
  padding: 8px 0;
  overflow: clip;
}

.mx-logos__row {
  flex: 1 0 0;
  width: 1px;
  padding: 6px 0;
  overflow: clip;
}

.mx-logos__track {
  --mx-gap: 72px;
  display: flex;
  width: max-content;
  animation: mx-logos-tick var(--mx-dur, 29s) linear infinite;
  will-change: transform;
}

.mx-logos__set {
  display: flex;
  flex: none;
  align-items: center;
  gap: var(--mx-gap);
  margin: 0;
  padding: 0 var(--mx-gap) 0 0;
  list-style: none;
}

.mx-logos__logo {
  display: flex;
  flex: none;
  align-items: center;
  height: 44px;
}
.mx-logos__logo img {
  display: block;
  width: auto;
  height: var(--mx-logo-h, 34px);
}

.mx-logos__fade {
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 2;
  width: 120px;
  pointer-events: none;
}
.mx-logos__fade--left { left: 0; background: linear-gradient(90deg, var(--mx-paper) 0%, rgba(244, 241, 246, 0) 100%); }
.mx-logos__fade--right { right: 0; background: linear-gradient(270deg, var(--mx-paper) 0%, rgba(244, 241, 246, 0) 100%); }

@keyframes mx-logos-tick {
  from { transform: translateX(0); }
  to { transform: translateX(calc(-1 * var(--mx-set, 1167px))); }
}

@media (prefers-reduced-motion: reduce) {
  .mx-logos__track { animation: none; }
}

@media (max-width: 1199.98px) {
  .mx-logos { padding: 64px 32px 0; }
  .mx-logos__track { --mx-gap: 40px; }
}

@media (max-width: 809.98px) {
  /* phone: same moving ticker, tighter gap and narrower fade edges */
  .mx-logos { padding: 56px 0 0; }
  .mx-logos__container { gap: 24px; }
  .mx-logos__eyebrow { padding: 0 20px; }
  .mx-logos__track { --mx-gap: 36px; }
  .mx-logos__logo { height: 36px; }
  .mx-logos__logo img { height: calc(var(--mx-logo-h, 34px) * 0.82); }
  .mx-logos__fade { width: 48px; }
}
</style>
