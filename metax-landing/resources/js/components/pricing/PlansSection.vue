<script setup>
// Template section "Plans" (1440: 1154px, 810: 1661px, 390: 2320px; starts right under the nav).
// Layout: centred page head (eyebrow, H1 in the CTA-title style, lead), plan grid
// (2 columns / 2 columns / 1 column, gap 16) and the full-width "Enterprise Strip".
// Motion (from the template bundle, measured live):
// - Appear effects, tween .8s [.23,1,.32,1] from y 18 / opacity 0: eyebrow 0, H1 .07, lead .14,
//   plans block .21 (all threshold 0). Enterprise Strip: y 30, threshold .1.
// - No hover effects on these buttons in the template.
import { navigate } from '@/pages/LandingPages/nav'
import { PORTAL_REGISTER } from '@/config/links'
import PricingHeroArt from './PricingHeroArt.vue'

// Prices from the live metaxpayments.com/pricing page ("Pricing starts from", * conditions apply).
const plans = [
  {
    key: 'personal',
    name: 'Personal',
    price: 'Free',
    period: 'forever',
    note: '£0, $0, €0 or AED 0 a month',
    description: 'Personal accounts with no monthly service fee and no hidden charges.',
    cta: 'Open an account',
    href: PORTAL_REGISTER,
    variant: 'secondary',
    features: [
      'GBP, EUR, USD and AED accounts',
      '£0 monthly service fee',
      'No hidden charges',
      'No minimum balance requirements',
      'Simple, transparent pricing',
    ],
  },
  {
    key: 'business',
    name: 'Business',
    badge: 'Open in 24h*',
    price: '£19',
    period: 'starting price*',
    note: 'Also from $19, €19 or AED 59*',
    description: 'Economical, competitive pricing for startups, SMEs and enterprises.',
    cta: 'Open an account',
    href: PORTAL_REGISTER,
    variant: 'accent',
    featured: true,
    features: [
      'Pricing from £19, $19 or €19*',
      'Pricing from AED 59*',
      'Highly competitive industry pricing',
      'Full access to premium features',
      'Scalable as your business grows',
    ],
  },
]

function go(e, plan) {
  if (plan.href.startsWith('/')) {
    e.preventDefault()
    navigate(plan.href)
  }
}
</script>

<template>
  <section class="mx-pp" data-section="plans">
    <div class="mx-pp__container">
      <div class="mx-pp__head">
        <PricingHeroArt v-appear="{ y: 24, delay: 0.2, duration: 1 }" part="tags" />
        <p v-appear class="mx-eyebrow mx-pp__eyebrow">Pricing</p>
        <h1 v-appear="{ delay: 0.07 }" class="mx-cta-title mx-pp__title">Simple, transparent pricing.</h1>
        <p v-appear="{ delay: 0.14 }" class="mx-lead mx-pp__lead">
          Personal accounts are free forever. Business pricing starts from £19, $19 or €19, or AED 59.
        </p>
        <div v-appear="{ delay: 0.18 }" class="mx-pp__roll"><PricingHeroArt part="roller" /></div>
      </div>

      <div v-appear="{ delay: 0.21 }" class="mx-pp__block">

        <div class="mx-pp__grid">
          <article v-for="plan in plans" :key="plan.key" class="mx-pp__plan" :class="{ 'mx-pp__plan--featured': plan.featured }">
            <div class="mx-pp__top">
              <h2 class="mx-pp__name">{{ plan.name }}</h2>
              <span v-if="plan.badge" class="mx-pp__badge">{{ plan.badge }}</span>
            </div>
            <div class="mx-pp__price-note">
              <div class="mx-pp__price-row">
                <p class="mx-pp__price">{{ plan.price }}</p>
                <span v-if="plan.period" class="mx-pp__period">{{ plan.period }}</span>
              </div>
              <p class="mx-pp__note">{{ plan.note }}</p>
            </div>
            <p class="mx-pp__desc">{{ plan.description }}</p>
            <a
              class="mx-pp__btn"
              :class="`mx-pp__btn--${plan.variant}`"
              :href="plan.href"
              @click="go($event, plan)"
            >
              <span class="mx-pp__btn-label">{{ plan.cta }}</span>
              <span v-if="plan.variant !== 'secondary'" class="mx-pp__btn-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path transform="translate(3.75 12)" d="M 0 0 L 9.75 0" />
                    <path transform="translate(13.5 5.25)" d="M 0 0 L 6.75 6.75 L 0 13.5 Z" />
                  </g>
                </svg>
              </span>
            </a>
            <ul class="mx-pp__features">
              <li v-for="f in plan.features" :key="f" class="mx-pp__feature">
                <svg class="mx-pp__check" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    transform="translate(6 7.5)"
                    d="M 0 5.25 L 3.75 9 L 12.75 0"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span class="mx-pp__feature-text">{{ f }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>

      <div v-appear="{ y: 30, amount: 0.1 }" class="mx-pp__strip">
        <div class="mx-pp__strip-text">
          <span class="mx-pp__strip-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path transform="translate(3.75 2.25)" d="M 9 18 L 9 0.75 C 9 0.473 8.847 0.219 8.604 0.089 C 8.36 -0.042 8.064 -0.027 7.834 0.126 L 0.334 5.126 C 0.125 5.265 0 5.5 0 5.751 L 0 18" />
                <path transform="translate(12.75 8.25)" d="M 0 0 L 6.75 0 C 7.164 0 7.5 0.336 7.5 0.75 L 7.5 12" />
                <path transform="translate(1.5 20.25)" d="M 0 0 L 21 0" />
                <path transform="translate(9.75 10.5)" d="M 0 0 L 0 1.5" />
                <path transform="translate(6.75 10.5)" d="M 0 0 L 0 1.5" />
                <path transform="translate(6.75 15.75)" d="M 0 0 L 0 1.5" />
                <path transform="translate(9.75 15.75)" d="M 0 0 L 0 1.5" />
              </g>
            </svg>
          </span>
          <div class="mx-pp__strip-copy">
            <h2 class="mx-pp__strip-title">Specific, complex or high-volume needs?</h2>
          </div>
        </div>
        <a class="mx-pp__btn mx-pp__btn--secondary mx-pp__strip-btn" href="/contact" @click.prevent="navigate('/contact')">
          <span class="mx-pp__btn-label">Contact us</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-pp {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 96px 40px 0;
  box-sizing: border-box;
  font-feature-settings: normal;
}
.mx-pp *,
.mx-pp *::before,
.mx-pp *::after {
  box-sizing: border-box;
}
.mx-pp__container {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 1200px;
}

/* ---------- page head ---------- */
.mx-pp__head {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: 100%;
  padding-bottom: 48px;
}
.mx-pp__eyebrow,
.mx-pp__title,
.mx-pp__lead {
  text-align: center;
  font-feature-settings: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on;
}
.mx-pp__title {
  width: 100%;
  max-width: 560px;
  color: var(--mx-ink);
}
.mx-pp__lead {
  width: 100%;
  max-width: 640px;
}
.mx-pp__eyebrow,
.mx-pp__title,
.mx-pp__lead,
.mx-pp__roll { position: relative; z-index: 1; }

/* ---------- plans ---------- */
.mx-pp__block {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  width: 100%;
}

.mx-pp__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(50px, 1fr));
  gap: 16px;
  width: 100%;
}
.mx-pp__plan {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  width: 100%;
  padding: 32px;
  border-radius: 18px;
  background: var(--mx-white);
  box-shadow: 0 1px 2px 0 rgba(52, 40, 10, 0.05), 0 8px 24px -12px rgba(52, 40, 10, 0.1);
}
.mx-pp__plan::after,
.mx-pp__strip::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--mx-line);
  border-radius: inherit;
  pointer-events: none;
}
.mx-pp__plan--featured {
  background: var(--mx-dark);
  box-shadow: none;
}
.mx-pp__plan--featured::after { display: none; }

.mx-pp__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  min-height: 24px;
}
.mx-pp__name {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--mx-ink);
  white-space: nowrap;
}
.mx-pp__badge {
  display: flex;
  flex: none;
  align-items: center;
  height: 24px;
  padding: 0 10px;
  border-radius: 999px;
  background: var(--mx-accent);
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  color: var(--mx-dark);
  white-space: nowrap;
}
.mx-pp__price-note {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}
.mx-pp__price-row {
  display: flex;
  align-items: flex-end;
  gap: 6px;
}
.mx-pp__price {
  margin: 0;
  font-size: 52px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.05em;
  font-feature-settings: 'tnum' on;
  color: var(--mx-ink);
  white-space: nowrap;
}
.mx-pp__period {
  padding-bottom: 6px;
  font-size: 14px;
  line-height: 1.2;
  letter-spacing: -0.012em;
  color: var(--mx-muted);
  white-space: nowrap;
}
.mx-pp__note {
  margin: 0;
  font-family: var(--mx-mono);
  font-size: 11.5px;
  line-height: 1.4;
  color: var(--mx-muted);
}
.mx-pp__desc {
  margin: 0;
  width: 100%;
  font-size: 15px;
  line-height: 1.5;
  letter-spacing: -0.012em;
  color: var(--mx-body);
}

/* plan buttons (template Button variants "Secondary Block", "Lime Block", "Dark Block") */
.mx-pp__btn {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  height: 48px;
  padding: 0 6px 0 24px;
  border-radius: 999px;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
}
.mx-pp__btn-label {
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.01em;
}
.mx-pp__btn-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
}
.mx-pp__btn-icon svg {
  display: block;
  width: 16px;
  height: 16px;
}
.site-shell .mx-pp__btn--secondary {
  justify-content: center;
  padding: 0 24px;
  background: var(--mx-white);
  box-shadow: 0 1px 2px 0 rgba(52, 40, 10, 0.04);
  color: var(--mx-ink);
}
.mx-pp__btn--secondary::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--mx-line-strong);
  border-radius: inherit;
  pointer-events: none;
}
.site-shell .mx-pp__btn--accent {
  background: var(--mx-accent);
  color: var(--mx-dark);
}
.mx-pp__btn--accent .mx-pp__btn-icon { background: rgba(33, 16, 47, 0.12); }
.site-shell .mx-pp__btn--dark {
  background: var(--mx-ink);
  color: var(--mx-paper);
}
.mx-pp__btn--dark .mx-pp__btn-icon {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
}

.mx-pp__features {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 24px 0 0;
  list-style: none;
  box-shadow: inset 0 1px 0 var(--mx-line);
}
.mx-pp__feature {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
}
.mx-pp__check {
  display: block;
  flex: none;
  width: 16px;
  height: 16px;
  color: var(--mx-brand);
}
.mx-pp__feature-text {
  flex: 1 0 0;
  width: 1px;
  font-size: 14.5px;
  line-height: 1.4;
  letter-spacing: -0.012em;
  color: var(--mx-body);
}

/* featured (dark) plan: template #0b2a1e card, #c9f27a accents, #eaf3ec text alphas */
.mx-pp__plan--featured .mx-pp__name,
.mx-pp__plan--featured .mx-pp__price { color: #ffffff; }
.mx-pp__plan--featured .mx-pp__period,
.mx-pp__plan--featured .mx-pp__note { color: rgba(241, 234, 246, 0.6); }
.mx-pp__plan--featured .mx-pp__desc,
.mx-pp__plan--featured .mx-pp__feature-text { color: rgba(241, 234, 246, 0.75); }
.mx-pp__plan--featured .mx-pp__features { box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14); }
.mx-pp__plan--featured .mx-pp__check { color: var(--mx-accent); }

/* ---------- enterprise strip ---------- */
.mx-pp__strip {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  width: 100%;
  padding: 32px;
  border-radius: 18px;
  background: var(--mx-white);
  box-shadow: 0 1px 2px 0 rgba(52, 40, 10, 0.05), 0 8px 24px -12px rgba(52, 40, 10, 0.1);
}
.mx-pp__strip-text {
  display: flex;
  flex: 1 0 0;
  align-items: center;
  gap: 20px;
  width: 1px;
}
.mx-pp__strip-icon {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 999px;
  background: var(--mx-brand-a07);
  color: var(--mx-brand);
}
.mx-pp__strip-icon svg {
  display: block;
  width: 24px;
  height: 24px;
}
.mx-pp__strip-copy {
  display: flex;
  flex: 1 0 0;
  flex-direction: column;
  gap: 4px;
  width: 1px;
}
.mx-pp__strip-title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: var(--mx-ink);
}
.mx-pp__strip-body {
  margin: 0;
  max-width: 480px;
  font-size: 15px;
  line-height: 1.5;
  letter-spacing: -0.012em;
  color: var(--mx-body);
}
.mx-pp__strip-btn {
  width: auto;
}

@media (max-width: 1199.98px) {
  .mx-pp { padding: 96px 32px 0; }
  .mx-pp__grid { grid-template-columns: repeat(2, minmax(50px, 1fr)); }
}

@media (max-width: 809.98px) {
  .mx-pp { padding: 56px 20px 0; }
  .mx-pp__head {
    gap: 20px;
    padding-bottom: 40px;
  }
  .mx-pp__grid { grid-template-columns: minmax(50px, 1fr); }
  .mx-pp__strip {
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
    padding: 24px;
  }
  .mx-pp__strip-text {
    flex: none;
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    width: 100%;
  }
  .mx-pp__strip-copy {
    flex: none;
    width: 100%;
  }
}
</style>
