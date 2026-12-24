<script setup>
// Legal pages (/legal-disclaimer, /terms-and-conditions, /privacy-policy, /cookies).
// App.vue keys this component by page, so each legal page gets a fresh instance.
import { computed } from 'vue'
import LegalPage from '@/components/legal/LegalPage.vue'
import { LEGAL_PAGES } from '@/components/legal/legalPages.js'
import legalDisclaimer from '@/components/legal/content/legal-disclaimer.js'
import termsAndConditions from '@/components/legal/content/terms-and-conditions.js'
import privacyPolicy from '@/components/legal/content/privacy-policy.js'
import cookies from '@/components/legal/content/cookies.js'
import { currentPage } from './nav'

const docs = {
  'legal-disclaimer': legalDisclaimer,
  'terms-and-conditions': termsAndConditions,
  'privacy-policy': privacyPolicy,
  cookies,
}

const page = computed(() => LEGAL_PAGES.find((p) => p.key === currentPage.value) ?? LEGAL_PAGES[0])
</script>

<template>
  <LegalPage :doc="docs[page.key]" :path="page.path" />
</template>
