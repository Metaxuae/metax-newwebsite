<script setup>
// Template section "CTA" (1440: 391px, 810: 456px, 390: 449px). The closing dark band.
// Motion (from the template bundle, measured live): the band has no entrance effects. Its photo
// (absolute, inset -90px 0) is scrubbed y -80 -> 0 while the band travels from the viewport bottom
// until its bottom reaches the viewport bottom (Framer onScrollTarget, ref = CTA Band, threshold 1).
// Buttons = template Button variants "Lime" (icon circle rotates -45deg on hover, .24s tween) and
// "Glass" (background .10 -> .18 white on hover, spring .4 / bounce .2).
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { prefersReducedMotion, scroll } from '@/motion/index.js'
import { PORTAL_REGISTER, BOOK_APPOINTMENT } from '@/config/links'

const band = ref(null)
const photo = ref(null)
let stopScroll = null

const pageTop = (el) => {
  let n = 0
  for (let r = el; r instanceof HTMLElement; r = r.offsetParent) n += r.offsetTop
  return n
}

function update() {
  const el = band.value
  if (!el || !photo.value) return
  const c = pageTop(el) - 1 - window.innerHeight
  const a = Math.max(c, 0)
  const b = Math.max(c + el.clientHeight, 0)
  const p = b <= a ? (window.scrollY >= b ? 1 : 0) : Math.min(1, Math.max(0, (window.scrollY - a) / (b - a)))
  photo.value.style.transform = `translateY(${-80 * (1 - p)}px)`
}

onMounted(() => {
  if (prefersReducedMotion()) return
  update()
  stopScroll = scroll(() => update())
})

onBeforeUnmount(() => stopScroll?.())
</script>

<template>
  <section id="get-started" class="mx-cta" data-section="cta">
    <div class="mx-cta__container">
      <div ref="band" class="mx-cta__band">
        <div ref="photo" class="mx-cta__photo" aria-hidden="true">
          <img src="/final-cta-background.webp" alt="" loading="lazy" decoding="async" />
        </div>
        <div class="mx-cta__shade" aria-hidden="true"></div>
        <div class="mx-cta__glow" aria-hidden="true"></div>
        <div class="mx-cta__light" aria-hidden="true"></div>

        <div class="mx-cta__copy">
          <h2 class="mx-cta-title mx-cta__title">Get an online business account in 24 hours*.</h2>
          <p class="mx-lead mx-cta__lead">Business and personal accounts in GBP, EUR, USD and AED. Fully digital onboarding, no excessive paperwork.</p>
        </div>

        <div class="mx-cta__actions">
          <a class="mx-cta__btn mx-cta__btn--lime" :href="PORTAL_REGISTER">
            <span class="mx-cta__label">Open an account</span>
            <span class="mx-cta__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path transform="translate(3.75 12)" d="M 0 0 L 9.75 0" />
                  <path transform="translate(13.5 5.25)" d="M 0 0 L 6.75 6.75 L 0 13.5 Z" />
                </g>
              </svg>
            </span>
          </a>
          <a class="mx-cta__btn mx-cta__btn--glass" :href="BOOK_APPOINTMENT" target="_blank" rel="noopener noreferrer">
            <span class="mx-cta__label">Make an appointment</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-cta {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 40px;
  box-sizing: border-box;
}
.mx-cta *,
.mx-cta *::before,
.mx-cta *::after {
  box-sizing: border-box;
}
.mx-cta__container {
  width: 100%;
  max-width: 1200px;
}
.mx-cta__band {
  position: relative;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-end;
  width: 100%;
  padding: 96px 64px;
  overflow: clip;
  border-radius: 26px;
  background: var(--mx-dark);
  will-change: transform;
}
.mx-cta__photo {
  position: absolute;
  inset: -90px 0;
  z-index: 0;
  transform: translateY(-80px);
  will-change: transform;
}
.mx-cta__photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}
/* template: linear-gradient(90deg, #0b2a1ef7, #0b2a1edb 55%, #0b2a1e8c) */
.mx-cta__shade {
  position: absolute;
  inset: 0;
  z-index: 0;
  background: linear-gradient(90deg, #21102ff7 0%, #21102fdb 55%, #21102f8c 100%);
  pointer-events: none;
}
.mx-cta__glow {
  position: absolute;
  bottom: -330px;
  left: -160px;
  z-index: 0;
  width: 820px;
  height: 620px;
  background: radial-gradient(50% 50%, #8d5aa566 0%, #8d5aa51a 55%, #8d5aa500 100%);
  pointer-events: none;
}
.mx-cta__light {
  position: absolute;
  top: -260px;
  right: -180px;
  z-index: 0;
  width: 720px;
  height: 560px;
  background: radial-gradient(50% 50%, #d9c4f229 0%, #d9c4f200 100%);
  pointer-events: none;
}

.mx-cta__copy {
  position: relative;
  z-index: 1;
  display: flex;
  flex: 1 0 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  width: 1px;
  max-width: 720px;
}
.mx-cta__title {
  width: 100%;
  color: #ffffff;
}
.mx-cta__lead {
  width: 100%;
  color: rgba(241, 234, 246, 0.72);
}

.mx-cta__actions {
  position: relative;
  z-index: 1;
  display: flex;
  flex: none;
  flex-direction: row;
  align-items: center;
  gap: 12px;
}
.mx-cta__btn {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 12px;
  height: 48px;
  border-radius: 999px;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
}
.mx-cta__label {
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.01em;
  font-feature-settings: normal;
}
/* "Lime" variant (template #c9f27a -> Metax lilac) */
.mx-cta__btn--lime {
  padding: 0 6px 0 24px;
  background: var(--mx-accent);
  color: var(--mx-dark);
}
.mx-cta__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: rgba(33, 16, 47, 0.12);
  transition: transform 0.24s cubic-bezier(0.23, 1, 0.32, 1);
}
.mx-cta__icon svg {
  display: block;
  width: 16px;
  height: 16px;
}
.mx-cta__btn--lime:hover .mx-cta__icon { transform: rotate(-45deg); }
/* "Glass" variant */
.mx-cta__btn--glass {
  padding: 0 24px;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  transition: background-color 0.4s cubic-bezier(0.23, 1, 0.32, 1);
}
.mx-cta__btn--glass::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: inherit;
  pointer-events: none;
}
.mx-cta__btn--glass:hover { background: rgba(255, 255, 255, 0.18); }

@media (max-width: 1199.98px) {
  .mx-cta { padding: 0 32px; }
  .mx-cta__band {
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    gap: 40px;
    padding: 64px 40px;
  }
  .mx-cta__copy {
    flex: none;
    width: 100%;
  }
  .mx-cta__actions {
    flex-wrap: wrap;
    width: min-content;
  }
}

@media (max-width: 809.98px) {
  .mx-cta { padding: 0 20px; }
  .mx-cta__band {
    gap: 32px;
    padding: 48px 24px;
    border-radius: 18px;
  }
  .mx-cta__actions {
    flex-flow: column wrap;
    align-content: flex-start;
    align-items: flex-start;
    width: 100%;
  }
}
</style>
