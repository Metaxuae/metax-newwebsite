<script setup>
// About page, rebuilt section by section from the Framer template's /about page
// (Intro, Gallery, Story, Values, CTA). Each section lives in components/about/.
import AboutIntro from '@/components/about/AboutIntro.vue'
import AboutGallery from '@/components/about/AboutGallery.vue'
import AboutStory from '@/components/about/AboutStory.vue'
import AboutValues from '@/components/about/AboutValues.vue'
import AboutCta from '@/components/about/AboutCta.vue'
</script>

<template>
  <main class="mx-page mx-about">
    <AboutIntro />
    <AboutGallery />
    <AboutStory />
    <AboutValues />
    <AboutCta />
  </main>
</template>

<style scoped>
.mx-page {
  display: block;
  font-family: var(--mx-font);
  color: var(--mx-ink);
  font-feature-settings: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on;
}
</style>
