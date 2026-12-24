<script setup>
// Template section "CTA" on /pricing (1440: 363px, 810: 403px, 390: 410px; no outer padding,
// the footer's own 128px top padding follows). Dark band (radius 26 / 26 / 18, pad 96 64 / 64 40 / 48 24)
// with two radial light blobs ("Glow" bottom-left, "Light" top-right), copy (max 720) and the
// two buttons stacked in a min-content column.
// Motion: no entrance or scroll effects on this band in the template. Buttons = template Button
// variants "Lime" (icon circle rotates -45deg on hover, .24s) and "Glass" (bg .10 -> .18 white on hover).
import { navigate } from '@/pages/LandingPages/nav'
import { PORTAL_REGISTER } from '@/config/links'
</script>

<template>
  <section class="mx-pcta" data-section="cta">
    <div class="mx-pcta__container">
      <div class="mx-pcta__band">
        <div class="mx-pcta__glow" aria-hidden="true"></div>
        <div class="mx-pcta__light" aria-hidden="true"></div>

        <div class="mx-pcta__copy">
          <h2 class="mx-cta-title mx-pcta__title">Open your Metax account today.</h2>
          <p class="mx-lead mx-pcta__lead">Free for personal use, from £19 a month for business, or ask our team for a quote.</p>
        </div>

        <div class="mx-pcta__actions">
          <a class="mx-pcta__btn mx-pcta__btn--lime" :href="PORTAL_REGISTER">
            <span class="mx-pcta__label">Open an account</span>
            <span class="mx-pcta__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path transform="translate(3.75 12)" d="M 0 0 L 9.75 0" />
                  <path transform="translate(13.5 5.25)" d="M 0 0 L 6.75 6.75 L 0 13.5 Z" />
                </g>
              </svg>
            </span>
          </a>
          <a class="mx-pcta__btn mx-pcta__btn--glass" href="/contact" @click.prevent="navigate('/contact')">
            <span class="mx-pcta__label">Request a quote</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-pcta {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 40px;
  box-sizing: border-box;
  font-feature-settings: normal;
}
.mx-pcta *,
.mx-pcta *::before,
.mx-pcta *::after {
  box-sizing: border-box;
}
.mx-pcta__container {
  width: 100%;
  max-width: 1200px;
}
.mx-pcta__band {
  position: relative;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
  width: 100%;
  padding: 96px 64px;
  overflow: clip;
  border-radius: 26px;
  background: var(--mx-dark);
}
.mx-pcta__glow {
  position: absolute;
  bottom: -330px;
  left: -160px;
  width: 820px;
  height: 620px;
  background: radial-gradient(50% 50%, #8d5aa566 0%, #8d5aa51a 55%, #8d5aa500 100%);
  pointer-events: none;
}
.mx-pcta__light {
  position: absolute;
  top: -260px;
  right: -180px;
  width: 720px;
  height: 560px;
  background: radial-gradient(50% 50%, #d9c4f229 0%, #d9c4f200 100%);
  pointer-events: none;
}
.mx-pcta__copy {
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
.mx-pcta__title {
  width: 100%;
  color: #ffffff;
}
.mx-pcta__lead {
  width: 100%;
  color: rgba(241, 234, 246, 0.72);
}
.mx-pcta__actions {
  position: relative;
  z-index: 1;
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  width: min-content;
}
.mx-pcta__btn {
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
.mx-pcta__label {
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.01em;
}
.site-shell .mx-pcta__btn--lime {
  padding: 0 6px 0 24px;
  background: var(--mx-accent);
  color: var(--mx-dark);
}
.mx-pcta__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: rgba(33, 16, 47, 0.12);
  transition: transform 0.24s cubic-bezier(0.23, 1, 0.32, 1);
}
.mx-pcta__icon svg {
  display: block;
  width: 16px;
  height: 16px;
}
.mx-pcta__btn--lime:hover .mx-pcta__icon { transform: rotate(-45deg); }
.site-shell .mx-pcta__btn--glass {
  padding: 0 24px;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  transition: background-color 0.4s cubic-bezier(0.23, 1, 0.32, 1);
}
.mx-pcta__btn--glass::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: inherit;
  pointer-events: none;
}
.site-shell .mx-pcta__btn--glass:hover { background: rgba(255, 255, 255, 0.18); }

@media (max-width: 1199.98px) {
  .mx-pcta { padding: 0 32px; }
  .mx-pcta__band {
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    gap: 40px;
    padding: 64px 40px;
  }
  .mx-pcta__copy {
    flex: none;
    width: 100%;
  }
}

@media (max-width: 809.98px) {
  .mx-pcta { padding: 0 20px; }
  .mx-pcta__band {
    gap: 32px;
    padding: 48px 24px;
    border-radius: 18px;
  }
  .mx-pcta__actions {
    flex-flow: column wrap;
    align-content: flex-start;
    align-items: flex-start;
    width: 100%;
  }
}
</style>
