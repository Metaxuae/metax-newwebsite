<script setup>
// Template section "CTA" on /about (1440: 391px, 810: 396px, 390: 449px). Same band as the home CTA but
// without the photo layer (dark fill + glow + light only) and with a 640px copy column. No entrance effects.
// Buttons = template Button variants "Lime" (icon circle rotates -45deg on hover, .24s tween) and
// "Glass" (background .10 -> .18 white on hover).
import { PORTAL_REGISTER, BOOK_APPOINTMENT } from '@/config/links'
</script>

<template>
  <section class="mx-cta" data-section="about-cta">
    <div class="mx-cta__container">
      <div class="mx-cta__band">
        <div class="mx-cta__glow" aria-hidden="true"></div>
        <div class="mx-cta__light" aria-hidden="true"></div>

        <div class="mx-cta__copy">
          <h2 class="mx-cta-title mx-cta__title">Open your Metax account today.</h2>
          <p class="mx-lead mx-cta__lead">Open a business account online in just 24 hours*, or book a call and our team will help you choose the right account.</p>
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
            <span class="mx-cta__label">Book a call</span>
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
  max-width: 640px;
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
