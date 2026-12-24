<script setup>
// Framer text effect "appear, tokenization: word":
// each word starts at opacity .001 / translateY(y) and springs in
// ({ type: spring, bounce: 0, duration }) with a per-word stagger of .06s after startDelay,
// triggered when the text scrolls into view (amount 0).
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { animate, inView, prefersReducedMotion, stagger } from './index.js'

const props = defineProps({
  text: { type: String, required: true },
  y: { type: Number, default: 12 },
  startDelay: { type: Number, default: 0 },
  duration: { type: Number, default: 0.5 },
  stagger: { type: Number, default: 0.06 },
  // when false, the parent triggers play() itself (e.g. hero groups share one trigger)
  auto: { type: Boolean, default: true },
})

const root = ref(null)
const words = props.text.split(/\s+/).filter(Boolean)
let stop = null
let played = false

function play() {
  if (played || !root.value) return
  played = true
  const spans = root.value.querySelectorAll('.mx-word')
  animate(
    spans,
    { opacity: 1, y: 0 },
    { type: 'spring', bounce: 0, duration: props.duration, delay: stagger(props.stagger, { startDelay: props.startDelay }) },
  )
}

onMounted(() => {
  const spans = root.value.querySelectorAll('.mx-word')
  if (prefersReducedMotion()) return
  animate(spans, { opacity: 0.001, y: props.y }, { duration: 0 })
  if (props.auto) stop = inView(root.value, () => play(), { amount: 0 })
})

onBeforeUnmount(() => stop?.())

defineExpose({ play })
</script>

<template>
  <span ref="root" class="mx-split"><template v-for="(word, i) in words" :key="i"><span class="mx-word">{{ word }}</span><template v-if="i < words.length - 1">{{ ' ' }}</template></template></span>
</template>

<style scoped>
.mx-word {
  display: inline-block;
  will-change: transform, opacity;
}
</style>
