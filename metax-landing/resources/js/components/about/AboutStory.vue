<script setup>
// Template section "Story" (1440: 852px, 810: 924px, 390: 1008px): sticky heading (top 110px, desktop only)
// beside a bordered timeline. Motion: heading and each timeline row appear y 18 -> 0 (.8s, threshold 0).
// The template's dated company history is replaced by the four capability blocks on metaxpayments.com/about.
const steps = [
  { label: '01', title: 'Multi-Currency Business Accounts', body: 'Accounts in EUR, GBP, USD and AED, with dedicated IBANs and UK account details.' },
  { label: '02', title: 'Cross-Border Payments and FX', body: 'Global payouts via SEPA, SWIFT and local banking channels, including high-volume mass payouts.' },
  { label: '03', title: 'API-Driven Platform', body: 'Automated beneficiary management, real-time payment initiation and unified API connectivity.' },
  { label: '04', title: 'Compliance and Safeguarding', body: 'Funds held with regulated institutions in the UK, EU and UAE, in segregated client accounts.' },
]
</script>

<template>
  <section class="mx-about-story" data-section="about-story">
    <div class="mx-about-story__container">
      <div v-appear class="mx-about-story__head">
        <p class="mx-eyebrow">About Metax Payments</p>
        <h2 class="mx-h2">Stronger infrastructure, smarter capabilities.</h2>
      </div>
      <div class="mx-about-story__timeline">
        <div v-for="s in steps" :key="s.label" v-appear class="mx-about-story__row">
          <p class="mx-about-story__label">{{ s.label }}</p>
          <div class="mx-about-story__body">
            <h3 class="mx-about-story__title">{{ s.title }}</h3>
            <p class="mx-about-story__text">{{ s.body }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-about-story {
  display: flex;
  justify-content: center;
  padding: 128px 40px;
  box-sizing: border-box;
}
.mx-about-story *,
.mx-about-story *::before,
.mx-about-story *::after { box-sizing: border-box; }
.mx-about-story__container {
  display: flex;
  align-items: flex-start;
  gap: 64px;
  width: 100%;
  max-width: 1200px;
}
.mx-about-story__head {
  position: sticky;
  top: 110px;
  display: flex;
  flex: 4 0 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  width: 1px;
}
.mx-about-story__timeline {
  flex: 8 0 0;
  width: 1px;
  box-shadow: inset 0 -1px 0 var(--mx-line-strong); /* template draws hairlines as overlays (no layout) */
}
.mx-about-story__row {
  display: flex;
  gap: 32px;
  padding: 32px 0;
  box-shadow: inset 0 1px 0 var(--mx-line-strong);
}
.mx-about-story__label {
  flex: none;
  width: 110px;
  margin: 0;
  font-family: var(--mx-mono);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
  color: var(--mx-brand);
}
.mx-about-story__body {
  display: flex;
  flex: 1 0 0;
  flex-direction: column;
  gap: 8px;
  width: 1px;
}
.mx-about-story__title {
  margin: 0;
  font-size: 22px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: var(--mx-ink);
}
.mx-about-story__text {
  max-width: 460px;
  margin: 0;
  font-size: 16px;
  line-height: 1.55;
  letter-spacing: -0.015em;
  color: var(--mx-body);
}

@media (max-width: 1199.98px) {
  .mx-about-story { padding: 104px 32px; }
  .mx-about-story__container { flex-direction: column; gap: 40px; }
  .mx-about-story__head { position: relative; top: auto; flex: none; width: 100%; }
  .mx-about-story__timeline { flex: none; width: 100%; }
}
@media (max-width: 809.98px) {
  .mx-about-story { padding: 72px 20px; }
  .mx-about-story__row { flex-direction: column; gap: 8px; padding: 24px 0; }
  .mx-about-story__label { width: 100%; }
  .mx-about-story__body { flex: none; width: 100%; }
}
</style>
