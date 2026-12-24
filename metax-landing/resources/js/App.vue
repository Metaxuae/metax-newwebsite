<script setup>
import { computed, watch } from 'vue'
import LandingLayout from '@/layouts/LandingLayout.vue'
import { pageComponent as componentFor } from '@/pages/pageRegistry.js'
import { applySeo } from '@/seo.js'
import { currentPage, currentPath } from '@/pages/LandingPages/nav'

const pageComponent = computed(() => componentFor(currentPage.value))
// Each article gets a fresh instance (so its entrance effects replay when moving between articles).
const pageKey = computed(() => (currentPage.value === 'journal-article' ? currentPath.value : currentPage.value))

// Title, description, canonical, Open Graph and JSON-LD for the current route (see seo.js).
watch([currentPage, currentPath], ([page, path]) => applySeo(page, path), { immediate: true })
</script>

<template>
  <LandingLayout>
    <component :is="pageComponent" :key="pageKey" />
  </LandingLayout>
</template>
