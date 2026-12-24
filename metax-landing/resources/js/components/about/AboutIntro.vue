<script setup>
// Template section "Intro" (1440: 597px, 810: 563px, 390: 686px).
// Motion (template bundle): eyebrow / title / lead appear y 18 -> 0 (.8s, delays 0 / .07 / .14, threshold 0);
// the Stats row appears y 30 -> 0 (.8s, delay .2, threshold .1).
// Stat figures are true facts from metaxpayments.com (business account in 24 hours; GBP, EUR, USD and AED
// accounts; SWIFT payments to 180+ countries). No customer, volume or headcount numbers are invented.
import AboutGlobe from './AboutGlobe.vue'

const stats = [
  { value: '24h*', label: 'to open an online business account' },
  { value: '4', label: 'account currencies: GBP, EUR, USD, AED' },
  { value: '180+', label: 'countries reachable through SWIFT' },
]
</script>

<template>
  <section class="mx-about-intro" data-section="about-intro">
    <div class="mx-about-intro__container">
      <div class="mx-about-intro__hero">
      <div class="mx-about-intro__head">
        <p v-appear class="mx-eyebrow">About Metax Payments</p>
        <h1 v-appear="{ delay: 0.07 }" class="mx-about-intro__title">
          Fast, secure and <span class="mx-about-intro__muted">borderless payments.</span>
        </h1>
        <p v-appear="{ delay: 0.14 }" class="mx-lead mx-about-intro__lead">
          Metax empowers global commerce with fast, secure and borderless payment solutions, backed by leading regulated financial institutions in the UK, Europe and the UAE.
        </p>
      </div>
      <div v-appear="{ y: 24, delay: 0.1, duration: 1 }" class="mx-about-intro__visual">
        <AboutGlobe />
      </div>
      </div>
      <div v-appear="{ y: 30, delay: 0.2, amount: 0.1 }" class="mx-about-intro__stats">
        <div v-for="s in stats" :key="s.label" class="mx-about-intro__stat">
          <p class="mx-about-intro__value">{{ s.value }}</p>
          <p class="mx-about-intro__label">{{ s.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-about-intro {
  display: flex;
  justify-content: center;
  padding: 96px 40px 0;
  box-sizing: border-box;
}
.mx-about-intro *,
.mx-about-intro *::before,
.mx-about-intro *::after { box-sizing: border-box; }
.mx-about-intro__container {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1200px;
}
.mx-about-intro__hero {
  display: flex;
  align-items: center;
  gap: 48px;
  padding-bottom: 48px;
}
.mx-about-intro__head {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  min-width: 0;
}
.mx-about-intro__visual {
  flex: none;
  width: 500px;
  margin: 0 -16px 0 0;
}
.mx-about-intro__title {
  width: 100%;
  max-width: 830px;
  margin: 0;
  font-size: 60px;
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--mx-ink);
}
.mx-about-intro__muted { color: var(--mx-muted); }
.mx-about-intro__lead { max-width: 620px; }
.mx-about-intro__stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(50px, 1fr));
  gap: 16px;
}
.mx-about-intro__stat {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 32px;
  border-radius: 18px;
  background: var(--mx-white);
  box-shadow: 0 1px 2px 0 rgba(52, 40, 10, 0.05), 0 8px 24px -12px rgba(52, 40, 10, 0.1);
}
.mx-about-intro__stat::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--mx-line);
  border-radius: inherit;
  pointer-events: none;
}
.mx-about-intro__value {
  margin: 0;
  font-size: 64px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.05em;
  color: var(--mx-ink);
}
.mx-about-intro__label {
  margin: 0;
  font-size: 15px;
  line-height: 1.4;
  letter-spacing: -0.012em;
  color: var(--mx-body);
}

@media (max-width: 1199.98px) {
  .mx-about-intro { padding: 96px 32px 0; }
  .mx-about-intro__title { font-size: 52px; }
  .mx-about-intro__hero { flex-direction: column; align-items: stretch; gap: 16px; }
  .mx-about-intro__visual { width: min(480px, 100%); margin: 0 auto; }
  .mx-about-intro__value { font-size: 52px; }
}
@media (max-width: 809.98px) {
  .mx-about-intro { padding: 56px 20px 0; }
  .mx-about-intro__head { gap: 20px; }
  .mx-about-intro__hero { padding-bottom: 32px; }
  .mx-about-intro__title { font-size: 38px; }
  .mx-about-intro__stats { grid-template-columns: minmax(50px, 1fr); }
  .mx-about-intro__stat {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-end;
    padding: 24px;
  }
  .mx-about-intro__value { font-size: 44px; }
}
</style>
