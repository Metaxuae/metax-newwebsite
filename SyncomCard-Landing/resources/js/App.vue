<script setup>
import { computed, watch } from 'vue'
import LandingLayout from '@/layouts/LandingLayout.vue'
import About from '@/pages/LandingPages/About.vue'
import Contact from '@/pages/LandingPages/Contact.vue'
import Home from '@/pages/LandingPages/Home.vue'
import Journal from '@/pages/LandingPages/Journal.vue'
import Pricing from '@/pages/LandingPages/Pricing.vue'
import { currentPage } from '@/pages/LandingPages/nav'

const pages = {
  product: Home,
  pricing: Pricing,
  journal: Journal,
  about: About,
  contact: Contact,
}

const titles = {
  product: 'Syncom CardProcessor',
  pricing: 'Pricing | Syncom CardProcessor',
  journal: 'Journal | Syncom CardProcessor',
  about: 'About | Syncom CardProcessor',
  contact: 'Contact | Syncom CardProcessor',
}

const pageComponent = computed(() => pages[currentPage.value])

watch(
  currentPage,
  (page) => {
    document.title = titles[page]
  },
  { immediate: true },
)
</script>

<template>
  <LandingLayout>
    <component :is="pageComponent" />
  </LandingLayout>
</template>

