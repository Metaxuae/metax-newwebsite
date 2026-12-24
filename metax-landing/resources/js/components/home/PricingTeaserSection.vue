<script setup>
// Template section "Pricing Teaser" (1440: 438px, 810: 649px, 390: 1245px).
// Layout: head column (flex 4, sticky top 110px on desktop) + 2-column plan grid (flex 8), gap 64.
// Motion (from the template bundle): eyebrow appear x -40 -> 0, .7s, threshold .1; H2 word split.
// Plans and link have no effects/hovers in the template.
import SplitWords from '@/motion/SplitWords.vue'
import { navigate } from '@/pages/LandingPages/nav'

const plans = [
  {
    key: 'personal',
    name: 'Personal',
    price: '£0',
    period: 'per month, forever',
    description: 'Free GBP, EUR, USD and AED accounts.',
    features: ['No monthly service fee', 'No hidden charges', 'No minimum balance'],
  },
  {
    key: 'business',
    name: 'Business',
    badge: 'All features',
    price: '£19',
    period: 'starts from*',
    description: 'Also from $19, €19 or AED 59.',
    features: ['Competitive rates', 'Full premium features', 'Scales as you grow'],
    featured: true,
  },
]
</script>

<template>
  <section class="mx-pricing-teaser" data-section="pricing-teaser">
    <div class="mx-pt__container">
      <div class="mx-pt__layout">
        <div class="mx-pt__head">
          <p v-appear="{ x: -40, y: 0, duration: 0.7, amount: 0.1 }" class="mx-eyebrow">Pricing</p>
          <h2 class="mx-h2"><SplitWords text="Free for personal. Fair for business." /></h2>
          <p class="mx-lead">Personal accounts have no monthly fee. Business pricing starts from £19*.</p>
          <a class="mx-pt__link" href="/pricing" @click.prevent="navigate('/pricing')">
            <span>See full pricing</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path transform="translate(3.75 12)" d="M 0 0 L 9.75 0" />
                <path transform="translate(13.5 5.25)" d="M 0 0 L 6.75 6.75 L 0 13.5 Z" />
              </g>
            </svg>
          </a>
        </div>

        <div class="mx-pt__plans">
          <article v-for="plan in plans" :key="plan.key" class="mx-pt__plan" :class="{ 'mx-pt__plan--featured': plan.featured }">
            <div class="mx-pt__top">
              <h3 class="mx-pt__name">{{ plan.name }}</h3>
              <span v-if="plan.badge" class="mx-pt__badge">{{ plan.badge }}</span>
            </div>
            <div class="mx-pt__price-row">
              <p class="mx-pt__price">{{ plan.price }}</p>
              <span class="mx-pt__period">{{ plan.period }}</span>
            </div>
            <p class="mx-pt__desc">{{ plan.description }}</p>
            <ul class="mx-pt__features">
              <li v-for="f in plan.features" :key="f" class="mx-pt__feature">
                <span class="mx-pt__check">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                      <path transform="translate(6 7.5)" d="M 0 5.25 L 3.75 9 L 12.75 0" />
                    </g>
                  </svg>
                </span>
                <span class="mx-pt__feature-text">{{ f }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-pricing-teaser {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 40px 128px;
  box-sizing: border-box;
}
.mx-pricing-teaser *,
.mx-pricing-teaser *::before,
.mx-pricing-teaser *::after {
  box-sizing: border-box;
}
.mx-pt__container {
  width: 100%;
  max-width: 1200px;
}
.mx-pt__layout {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 64px;
  width: 100%;
}

.mx-pt__head {
  position: sticky;
  top: 110px;
  display: flex;
  flex: 4 0 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  width: 1px;
}
.mx-pt__head .mx-h2,
.mx-pt__head .mx-lead { width: 100%; }

.mx-pt__link {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: -0.012em;
  color: var(--mx-ink);
  text-decoration: none;
  white-space: nowrap;
  font-feature-settings: normal;
}
.mx-pt__link svg {
  display: block;
  width: 16px;
  height: 16px;
  color: var(--mx-brand);
}

.mx-pt__plans {
  display: grid;
  flex: 8 0 0;
  grid-template-columns: repeat(2, minmax(50px, 1fr));
  grid-auto-rows: min-content;
  gap: 16px;
  width: 1px;
  font-feature-settings: normal;
}
.mx-pt__plan {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: start;
  gap: 16px;
  width: 100%;
  padding: 24px;
  border-radius: 18px;
  background: var(--mx-white);
  box-shadow: 0 1px 2px #34280a0d, 0 8px 24px -12px #34280a1a;
}
.mx-pt__plan::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--mx-line);
  border-radius: inherit;
  pointer-events: none;
}
.mx-pt__plan--featured {
  background: var(--mx-dark);
  box-shadow: none;
}
.mx-pt__plan--featured::after { display: none; }

.mx-pt__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}
.mx-pt__name {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: var(--mx-ink);
}
.mx-pt__badge {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 24px;
  padding: 0 10px;
  border-radius: 999px;
  background: var(--mx-accent);
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.012em;
  color: var(--mx-dark);
  white-space: nowrap;
}
.mx-pt__price-row {
  display: flex;
  align-items: flex-end;
  gap: 6px;
}
.mx-pt__price {
  margin: 0;
  font-size: 40px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.05em;
  font-feature-settings: 'tnum';
  color: var(--mx-ink);
  white-space: nowrap;
}
.mx-pt__period {
  display: flex;
  align-items: center;
  padding-bottom: 5px;
  font-size: 14px;
  line-height: 1.2;
  letter-spacing: -0.012em;
  color: var(--mx-muted);
  white-space: nowrap;
}
.mx-pt__desc {
  margin: 0;
  width: 100%;
  font-size: 15px;
  line-height: 1.55;
  letter-spacing: -0.012em;
  color: var(--mx-body);
}
.mx-pt__features {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  margin: 0;
  padding: 16px 0 0;
  list-style: none;
  box-shadow: inset 0 1px 0 var(--mx-line);
}
.mx-pt__feature {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
}
.mx-pt__check {
  display: flex;
  align-items: center;
  padding-top: 2px;
  color: var(--mx-brand);
}
.mx-pt__check svg {
  display: block;
  width: 16px;
  height: 16px;
}
.mx-pt__feature-text {
  flex: 1 0 0;
  width: 1px;
  font-size: 14px;
  line-height: 1.5;
  letter-spacing: -0.012em;
  color: var(--mx-body);
}

/* highlighted middle plan (template bg #0b2a1e, accents #c9f27a) */
.mx-pt__plan--featured .mx-pt__name,
.mx-pt__plan--featured .mx-pt__price { color: #ffffff; }
.mx-pt__plan--featured .mx-pt__period { color: rgba(241, 234, 246, 0.6); }
.mx-pt__plan--featured .mx-pt__desc,
.mx-pt__plan--featured .mx-pt__feature-text { color: rgba(241, 234, 246, 0.75); }
.mx-pt__plan--featured .mx-pt__features { box-shadow: inset 0 1px 0 #ffffff24; }
.mx-pt__plan--featured .mx-pt__check { color: var(--mx-accent); }

@media (max-width: 1199.98px) {
  .mx-pricing-teaser { padding: 0 32px 104px; }
  .mx-pt__layout {
    flex-direction: column;
    gap: 40px;
  }
  .mx-pt__head {
    position: relative;
    top: auto;
    flex: none;
    width: 100%;
  }
  .mx-pt__plans {
    flex: none;
    width: 100%;
  }
}

@media (max-width: 809.98px) {
  .mx-pricing-teaser { padding: 0 20px 72px; }
  .mx-pt__plans {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  .mx-pt__plan { align-self: auto; }
}
</style>
