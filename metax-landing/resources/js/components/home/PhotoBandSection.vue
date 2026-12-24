<script setup>
// Template "Photo Band": eyebrow (x -40 appear), split-word H2, a framed photo that
// scales .8 -> 1 / fades .4 -> 1 while it scrolls in, with photo / glass card / chip
// parallax. All scroll effects are scrubbed linearly over the frame's own height,
// from its top touching the viewport bottom until its bottom touches it.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SplitWords from '@/motion/SplitWords.vue'
import { scrub } from '@/motion/index.js'

const target = ref(null)
const frame = ref(null)
const photo = ref(null)
const glass = ref(null)
const chip = ref(null)
const stops = []

onMounted(() => {
  // Same range as ['start end', 'end end'] but written so motion uses its JS scroll
  // tracker: the preset form switches to a native ViewTimeline, which mis-scrubs here.
  const opts = { target: target.value, offset: ['start 100%', 'end 100%'] }
  stops.push(
    scrub(frame.value, { scale: [0.8, 1], opacity: [0.4, 1] }, opts),
    scrub(photo.value, { y: [-110, 0] }, opts),
    scrub(glass.value, { y: [50, 0] }, opts),
    scrub(chip.value, { y: [-40, 0] }, opts),
  )
})

onBeforeUnmount(() => stops.forEach((s) => s?.()))
</script>

<template>
  <section class="mx-pb" data-section="photo-band">
    <div class="mx-pb__container">
      <div class="mx-pb__header">
        <p v-appear="{ x: -40, y: 0, duration: 0.7, amount: 0.1 }" class="mx-eyebrow mx-pb__eyebrow">Built for modern businesses</p>
        <h2 class="mx-h2 mx-pb__title"><SplitWords text="Less paperwork. More business." /></h2>
      </div>

      <div ref="target" class="mx-pb__target">
        <div ref="frame" class="mx-pb__frame">
          <div ref="photo" class="mx-pb__photo">
            <img src="/team-photo.webp" alt="A team working together at a shared table" loading="lazy" decoding="async" />
          </div>
          <div class="mx-pb__shade" aria-hidden="true"></div>

          <div ref="glass" class="mx-pb__glass">
            <p class="mx-eyebrow">Business account</p>
            <p class="mx-pb__metric">24 hours*</p>
            <p class="mx-pb__metric-sub">to open, fully online</p>
          </div>

          <div ref="chip" class="mx-pb__chip">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M8.25 12.75 10.5 15l5.25-5.25" />
            </svg>
            <span>100% digital onboarding</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-pb {
  --pb-pad-x: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 112px var(--pb-pad-x) 0;
  font-family: var(--mx-font);
}
.mx-pb__container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 1200px;
}
.mx-pb__header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
  max-width: 760px;
  padding-bottom: 56px;
  text-align: center;
}
.mx-pb__eyebrow { text-align: center; }
.mx-pb__title { width: 100%; text-align: center; }

.mx-pb__target {
  width: 100%;
  height: 620px;
}
.mx-pb__frame {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 28px;
  background: var(--mx-surface);
  transform-origin: 50% 50%;
  will-change: transform, opacity;
}
.mx-pb__photo {
  position: absolute;
  inset: -130px 0;
  z-index: 0;
  will-change: transform;
}
.mx-pb__photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 45%;
}
.mx-pb__shade {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
  height: 260px;
  pointer-events: none;
  background: linear-gradient(rgba(33, 16, 47, 0) 0%, rgba(33, 16, 47, 0.55) 100%);
}

.mx-pb__glass {
  position: absolute;
  left: 32px;
  bottom: 32px;
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: min-content;
  padding: 22px 26px;
  border: 1px solid var(--mx-line);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 2px 4px rgba(52, 40, 10, 0.05), 0 40px 90px -30px rgba(70, 48, 87, 0.35);
  will-change: transform;
}
.mx-pb__glass p { margin: 0; white-space: nowrap; }
.mx-pb__metric {
  font-size: 64px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.06em;
  color: var(--mx-ink);
  font-feature-settings: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on;
}
.mx-pb__metric-sub {
  font-size: 14px;
  line-height: 1.3;
  letter-spacing: -0.012em;
  color: var(--mx-body);
}

.mx-pb__chip {
  position: absolute;
  top: 28px;
  right: 28px;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px 8px 10px;
  border-radius: 999px;
  background: var(--mx-accent);
  color: var(--mx-dark);
  will-change: transform;
}
.mx-pb__chip svg { flex: none; display: block; }
.mx-pb__chip span {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.012em;
  white-space: nowrap;
}

@media (max-width: 1199.98px) {
  .mx-pb { --pb-pad-x: 32px; padding-top: 88px; }
  .mx-pb__target { height: 440px; }
  .mx-pb__frame { border-radius: 22px; }
  .mx-pb__glass { left: 20px; bottom: 20px; padding: 16px 20px; }
  .mx-pb__metric { font-size: 52px; }
}

@media (max-width: 809.98px) {
  .mx-pb { --pb-pad-x: 20px; padding-top: 72px; }
  .mx-pb__target { height: 360px; }
  .mx-pb__frame { border-radius: 18px; }
  .mx-pb__glass { left: 14px; bottom: 14px; padding: 12px 16px; }
  .mx-pb__metric { font-size: 44px; }
  .mx-pb__chip { top: 14px; right: 14px; }
}
</style>
