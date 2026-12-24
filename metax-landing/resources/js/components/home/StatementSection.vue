<script setup>
// Template "Statement": eyebrow (x -40 appear) followed by three tall "beats".
// Each beat's text is scrubbed opacity .16 -> 1 and y 24 -> 0 while the beat moves
// from its top at the viewport centre until its bottom reaches the viewport centre.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { scrub } from '@/motion/index.js'

const beats = [
  'Opening accounts abroad can mean weeks of paperwork, branch visits and waiting.',
  'Metax opens GBP, EUR, USD and AED accounts online, with no excessive paperwork.',
  'What is left is one platform for every currency, and a business free to grow.',
]

const beatEls = ref([])
const textEls = ref([])
const stops = []

onMounted(() => {
  beatEls.value.forEach((beat, i) => {
    stops.push(scrub(textEls.value[i], { opacity: [0.16, 1], y: [24, 0] }, { target: beat, offset: ['start center', 'end center'] }))
  })
})

onBeforeUnmount(() => stops.forEach((s) => s?.()))
</script>

<template>
  <section class="mx-st" data-section="statement">
    <div class="mx-st__container">
      <p v-appear="{ x: -40, y: 0, duration: 0.7, amount: 0.1 }" class="mx-eyebrow">The problem with going global</p>
      <div
        v-for="(text, i) in beats"
        :key="i"
        ref="beatEls"
        class="mx-st__beat"
        :class="`mx-st__beat--${i + 1}`"
      >
        <p ref="textEls" class="mx-statement mx-st__text">{{ text }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-st {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 120px 40px 40px;
  font-family: var(--mx-font);
}
.mx-st__container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  max-width: 1000px;
}
.mx-st__beat {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  height: 380px;
}
.mx-st__text {
  width: 100%;
  opacity: 0.16;
  transform: translateY(24px);
  will-change: transform, opacity;
}
.mx-st__beat--1 .mx-st__text { max-width: 980px; }
.mx-st__beat--2 .mx-st__text { max-width: 940px; }
.mx-st__beat--3 .mx-st__text { max-width: 900px; }

@media (prefers-reduced-motion: reduce) {
  .mx-st__text { opacity: 1; transform: none; }
}

@media (max-width: 1199.98px) {
  .mx-st { padding: 96px 32px 24px; }
  .mx-st__beat { height: 240px; }
}

@media (max-width: 809.98px) {
  .mx-st { padding: 72px 20px 8px; }
  .mx-st__beat { height: 190px; }
}
</style>
