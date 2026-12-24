<script setup>
// Pricing page, rebuilt to match the Framer template's /pricing page section by section
// (Plans, Comparison, Billing FAQ, CTA). Content from the live metaxpayments.com pricing page:
// Personal free, Business from £19 / $19 / €19 / AED 59 a month.
import PlansSection from '@/components/pricing/PlansSection.vue'
import ComparisonSection from '@/components/pricing/ComparisonSection.vue'
import BillingFaqSection from '@/components/pricing/BillingFaqSection.vue'
import PricingCtaSection from '@/components/pricing/PricingCtaSection.vue'
</script>

<template>
  <main class="mx-page mx-pricing">
    <PlansSection />
    <ComparisonSection />
    <BillingFaqSection />
    <PricingCtaSection />
  </main>
</template>
