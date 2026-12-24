<script setup>
// Template article-page "CTA" band (1440: 363px, 810: 403px, 390: 410px): dark band without a photo, a purple
// glow (bottom-left) and a lilac light (top-right), title + lead on the left and two stacked buttons
// (Actions = min-content wrap row) aligned to the bottom. No scroll or appear effects in the template.
// Buttons: "Lime" (icon circle rotates -45deg on hover, .24s) and "Glass" (background .10 -> .18 on hover).
import { PORTAL_REGISTER } from '@/config/links'
import { navigate } from '@/pages/LandingPages/nav'
</script>

<template>
  <section class="mx-jcta" data-section="cta">
    <div class="mx-jcta__container">
      <div class="mx-jcta__band">
        <div class="mx-jcta__glow" aria-hidden="true"></div>
        <div class="mx-jcta__light" aria-hidden="true"></div>

        <div class="mx-jcta__copy">
          <h2 class="mx-cta-title mx-jcta__title">Let's talk about your setup.</h2>
          <p class="mx-lead mx-jcta__lead">Questions about accounts, transfers or payouts? Our team is happy to talk them through, 24/7.</p>
        </div>

        <div class="mx-jcta__actions">
          <a class="mx-jcta__btn mx-jcta__btn--lime" :href="PORTAL_REGISTER">
            <span class="mx-jcta__label">Open an account</span>
            <span class="mx-jcta__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path transform="translate(3.75 12)" d="M 0 0 L 9.75 0" />
                  <path transform="translate(13.5 5.25)" d="M 0 0 L 6.75 6.75 L 0 13.5 Z" />
                </g>
              </svg>
            </span>
          </a>
          <a class="mx-jcta__btn mx-jcta__btn--glass" href="/contact" @click.prevent="navigate('/contact')">
            <span class="mx-jcta__label">Talk to sales</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-jcta {
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  padding: 0 var(--mx-gutter);
}
.mx-jcta *,
.mx-jcta *::before,
.mx-jcta *::after {
  box-sizing: border-box;
}
.mx-jcta__container {
  width: 100%;
  max-width: 1200px;
}
.mx-jcta__band {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  width: 100%;
  padding: 96px 64px;
  overflow: hidden;
  overflow: clip;
  border-radius: 26px;
  background: var(--mx-dark);
}
/* template Glow: radial #4da073 66% / 1a 55% -> mapped */
.mx-jcta__glow {
  position: absolute;
  bottom: -330px;
  left: -160px;
  width: 820px;
  height: 620px;
  background: radial-gradient(50% 50%, #8d5aa566 0%, #8d5aa51a 55%, #8d5aa500 100%);
  pointer-events: none;
}
/* template Light: radial #c9f27a 16% -> lilac */
.mx-jcta__light {
  position: absolute;
  top: -260px;
  right: -180px;
  width: 720px;
  height: 560px;
  background: radial-gradient(50% 50%, #d9c4f229 0%, #d9c4f200 100%);
  pointer-events: none;
}
.mx-jcta__copy {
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
.mx-jcta__title {
  width: 100%;
  color: #ffffff;
}
.mx-jcta__lead {
  width: 100%;
  color: rgba(241, 234, 246, 0.72);
}
.mx-jcta__actions {
  position: relative;
  z-index: 1;
  display: flex;
  flex: none;
  flex-flow: row wrap;
  align-content: flex-start;
  align-items: flex-start;
  gap: 12px;
  width: min-content;
}
.mx-jcta__btn {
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
.mx-jcta__label {
  font-family: var(--mx-font);
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.01em;
}
.mx-jcta__btn--lime {
  padding: 0 6px 0 24px;
  background: var(--mx-accent);
  color: var(--mx-dark);
}
.mx-jcta__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: rgba(33, 16, 47, 0.12);
  transition: transform 0.24s cubic-bezier(0.23, 1, 0.32, 1);
}
.mx-jcta__icon svg {
  display: block;
  width: 16px;
  height: 16px;
}
.mx-jcta__btn--lime:hover .mx-jcta__icon { transform: rotate(-45deg); }
.mx-jcta__btn--glass {
  padding: 0 24px;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  transition: background-color 0.4s cubic-bezier(0.23, 1, 0.32, 1);
}
.mx-jcta__btn--glass::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: inherit;
  pointer-events: none;
}
.mx-jcta__btn--glass:hover { background: rgba(255, 255, 255, 0.18); }
.mx-jcta__btn:focus-visible {
  outline: 2px solid var(--mx-accent);
  outline-offset: 3px;
}

@media (max-width: 1199.98px) {
  .mx-jcta__band {
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 40px;
    padding: 64px 40px;
  }
  .mx-jcta__copy {
    flex: none;
    width: 100%;
  }
}

@media (max-width: 809.98px) {
  .mx-jcta__band {
    gap: 32px;
    padding: 48px 24px;
    border-radius: 18px;
  }
  .mx-jcta__actions {
    flex-flow: column nowrap;
    width: 100%;
  }
}
</style>
