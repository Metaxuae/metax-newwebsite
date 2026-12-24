<script setup>
// Template section "Gallery" (1440: 1275px, 810: 986px, 390: 1287px).
// Motion (template bundle + live measurement):
// - eyebrow appears from x -40 (.7s, threshold .1); the H2 is split by word (SplitWords defaults).
// - "Wide Target" photo is scrubbed scale .82 -> 1, opacity .5 -> 1; "Rise 1/2/3" photos y 90/150/210 -> 0,
//   opacity .2 -> 1. Each effect runs linearly while its own frame travels from "top at viewport bottom" to
//   "bottom at viewport bottom" (Framer onScrollTarget, viewport threshold 1).
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { prefersReducedMotion, scroll } from '@/motion/index.js'
import SplitWords from '@/motion/SplitWords.vue'

const wide = ref(null)
const wideImg = ref(null)
const rises = ref([])
const risePhotos = ref([])
const photos = [
  { src: '/team-photo.webp', alt: 'A team working together on laptops', y: 90 },
  { src: '/founder-spend-photo.webp', alt: 'Two colleagues reviewing details on a laptop', y: 150 },
  { src: '/ops-cards-photo.webp', alt: 'An open-plan office', y: 210 },
]
let stopScroll = null

const pageTop = (el) => {
  let n = 0
  for (let r = el; r instanceof HTMLElement; r = r.offsetParent) n += r.offsetTop
  return n
}
const progress = (el) => {
  const c = pageTop(el) - 1 - window.innerHeight
  const a = Math.max(c, 0)
  const b = Math.max(c + el.clientHeight, 0)
  if (b <= a) return window.scrollY >= b ? 1 : 0
  return Math.min(1, Math.max(0, (window.scrollY - a) / (b - a)))
}

function update() {
  if (wide.value && wideImg.value) {
    const p = progress(wide.value)
    wideImg.value.style.transform = `scale(${0.82 + 0.18 * p})`
    wideImg.value.style.opacity = String(0.5 + 0.5 * p)
  }
  rises.value.forEach((el, i) => {
    const ph = risePhotos.value[i]
    if (!el || !ph) return
    const p = progress(el)
    ph.style.transform = `translateY(${photos[i].y * (1 - p)}px)`
    ph.style.opacity = String(0.2 + 0.8 * p)
  })
}

onMounted(() => {
  if (prefersReducedMotion()) return
  update()
  stopScroll = scroll(() => update())
  window.addEventListener('resize', update)
})

onBeforeUnmount(() => {
  stopScroll?.()
  window.removeEventListener('resize', update)
})
</script>

<template>
  <section class="mx-about-gallery" data-section="about-gallery">
    <div class="mx-about-gallery__container">
      <div class="mx-about-gallery__header">
        <p v-appear="{ x: -40, y: 0, duration: 0.7, amount: 0.1 }" class="mx-eyebrow">Our approach</p>
        <h2 class="mx-h2 mx-about-gallery__title"><SplitWords text="Empowering businesses with smarter tools." /></h2>
      </div>
      <div ref="wide" class="mx-about-gallery__wide">
        <div ref="wideImg" class="mx-about-gallery__photo">
          <img src="/final-cta-background.webp" alt="A bright, plant-filled office atrium" loading="lazy" decoding="async" />
        </div>
      </div>
      <div class="mx-about-gallery__trio">
        <div v-for="(p, i) in photos" :key="p.src" ref="rises" class="mx-about-gallery__rise">
          <div ref="risePhotos" class="mx-about-gallery__photo mx-about-gallery__photo--rise">
            <img :src="p.src" :alt="p.alt" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-about-gallery {
  display: flex;
  justify-content: center;
  padding: 96px 40px 32px;
  box-sizing: border-box;
}
.mx-about-gallery *,
.mx-about-gallery *::before,
.mx-about-gallery *::after { box-sizing: border-box; }
.mx-about-gallery__container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
  max-width: 1200px;
}
.mx-about-gallery__header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
  max-width: 720px;
  padding-bottom: 48px;
  text-align: center;
}
.mx-about-gallery__title { width: 100%; }
.mx-about-gallery__wide {
  width: 100%;
  height: 520px;
}
.mx-about-gallery__photo {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: clip;
  border-radius: 26px;
  will-change: transform, opacity;
}
.mx-about-gallery__photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}
.mx-about-gallery__trio {
  display: flex;
  gap: 20px;
  width: 100%;
  height: 400px;
  padding-top: 20px;
}
.mx-about-gallery__rise {
  flex: 1 0 0;
  width: 1px;
  height: 100%;
}

@media (max-width: 1199.98px) {
  .mx-about-gallery { padding: 72px 32px 24px; }
  .mx-about-gallery__wide { height: 400px; }
  .mx-about-gallery__wide .mx-about-gallery__photo { border-radius: 20px; }
  .mx-about-gallery__trio { gap: 12px; height: 280px; }
}
@media (max-width: 809.98px) {
  .mx-about-gallery { padding: 56px 20px 16px; }
  .mx-about-gallery__wide { height: 280px; }
  .mx-about-gallery__wide .mx-about-gallery__photo { border-radius: 16px; }
  .mx-about-gallery__trio {
    flex-direction: column;
    gap: 14px;
    height: auto;
  }
  .mx-about-gallery__rise {
    flex: none;
    width: 100%;
    height: 220px;
  }
}
</style>
