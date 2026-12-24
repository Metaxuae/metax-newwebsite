<script setup>
// Template "Cover" component (variants Forest / Lime / Green / Sand / Cobalt / Ink / Clay): a 135deg gradient,
// two soft discs (280px at top -110 / right -80, 200px at left -60 / bottom -90) and a centred 72px line icon.
// Colours are the template's mapped onto the Metax palette (Forest/Green -> dark purple, Lime -> lilac).
const props = defineProps({
  tone: { type: String, default: 'forest' },
  icon: { type: String, default: 'chart' },
  // optional photo (src + alt) shown over the gradient
  photo: { type: Object, default: null },
  eager: { type: Boolean, default: false },
})

// Icon paths copied from the template's SVGs (24x24 grid, 1.5 stroke, round caps/joins).
const ICONS = {
  chart: [
    ['M 18 15 L 0 15 L 0 0', 'translate(3 4.5)'],
    ['M 15.75 0 L 9 6.75 L 6 3.75 L 0 9.75', 'translate(3 6.75)'],
    ['M 3.75 3.75 L 3.75 0 L 0 0', 'translate(15 6.75)'],
  ],
  calendar: [
    ['M 0.75 16.5 C 0.336 16.5 0 16.164 0 15.75 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 15.75 0 C 16.164 0 16.5 0.336 16.5 0.75 L 16.5 15.75 C 16.5 16.164 16.164 16.5 15.75 16.5 Z', 'translate(3.75 3.75)'],
    ['M 0 0 L 0 3', 'translate(16.5 2.25)'],
    ['M 0 0 L 0 3', 'translate(7.5 2.25)'],
    ['M 0 0 L 16.5 0', 'translate(3.75 8.25)'],
    ['M 0 2.25 L 2.25 4.5 L 6.75 0', 'translate(8.625 12)'],
  ],
  chat: [
    ['M 0.799 9.936 C -0.78 6.985 0.041 3.324 2.728 1.33 C 5.415 -0.664 9.157 -0.389 11.524 1.977 C 13.89 4.343 14.165 8.086 12.171 10.773 C 10.177 13.46 6.515 14.28 3.565 12.701 L 0.963 13.466 C 0.699 13.543 0.415 13.471 0.221 13.277 C 0.027 13.083 -0.046 12.798 0.032 12.535 Z', 'translate(2.247 3.002)'],
    ['M 6.739 0 C 9.043 0.125 11.124 1.419 12.256 3.431 C 13.387 5.442 13.412 7.893 12.322 9.927 L 13.088 12.53 C 13.165 12.793 13.092 13.077 12.898 13.271 C 12.704 13.465 12.42 13.538 12.157 13.461 L 9.557 12.693 C 7.819 13.622 5.762 13.746 3.925 13.033 C 2.088 12.319 0.654 10.838 0 8.979', 'translate(8.631 7.51)'],
  ],
  rocket: [
    ['M 10.417 6.833 C 12.667 4.583 12.807 1.907 12.737 0.713 C 12.713 0.337 12.413 0.037 12.037 0.013 C 10.843 -0.057 8.168 0.082 5.917 2.333 L 0 8.25 L 4.5 12.75 Z', 'translate(7.5 3.75)'],
    ['M 9.749 0 L 3.969 0 C 3.77 0 3.58 0.079 3.439 0.219 L 0.219 3.44 C 0.019 3.641 -0.051 3.938 0.039 4.207 C 0.129 4.476 0.363 4.672 0.644 4.712 L 4.499 5.25', 'translate(3.001 6.75)'],
    ['M 5.25 0 L 5.25 5.78 C 5.25 5.978 5.171 6.169 5.031 6.309 L 1.81 9.53 C 1.609 9.73 1.312 9.8 1.043 9.71 C 0.774 9.62 0.578 9.386 0.538 9.105 L 0 5.25', 'translate(12 11.25)'],
    ['M 5.115 2.473 C 4.752 3.269 3.53 5.115 0 5.115 C 0 1.585 1.846 0.363 2.642 0', 'translate(3.75 15.135)'],
  ],
  card: [
    ['M 0.75 13.5 C 0.336 13.5 0 13.164 0 12.75 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 18.75 0 C 19.164 0 19.5 0.336 19.5 0.75 L 19.5 12.75 C 19.5 13.164 19.164 13.5 18.75 13.5 Z', 'translate(2.25 5.25)'],
    ['M 0 0 L 3 0', 'translate(15.75 15.75)'],
    ['M 0 0 L 1.5 0', 'translate(11.25 15.75)'],
    ['M 0 0 L 19.5 0', 'translate(2.25 9)'],
  ],
  receipt: [
    ['M 0 0 L 9 0', 'translate(7.5 9.75)'],
    ['M 0 0 L 9 0', 'translate(7.5 12.75)'],
    ['M 0 15 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 17.25 0 C 17.664 0 18 0.336 18 0.75 L 18 15 L 15 13.5 L 12 15 L 9 13.5 L 6 15 L 3 13.5 Z', 'translate(3 4.5)'],
  ],
  flag: [['M 10.5 15.75 L 18 0 L 0 0 L 4.5 4.5 L 0 9 L 13.715 9', 'translate(3.75 5.25)']],
}

const paths = () => ICONS[props.icon] || ICONS.chart
</script>

<template>
  <div class="mx-jcover" :class="`mx-jcover--${tone}`" :aria-hidden="photo ? null : 'true'">
    <span class="mx-jcover__disc mx-jcover__disc--1"></span>
    <span class="mx-jcover__disc mx-jcover__disc--2"></span>
    <svg class="mx-jcover__icon" viewBox="0 0 24 24">
      <path
        v-for="(p, i) in paths()"
        :key="i"
        :d="p[0]"
        :transform="p[1]"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    <img
      v-if="photo"
      class="mx-jcover__photo"
      :src="photo.src"
      :alt="photo.alt"
      width="1200"
      height="750"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
    />
  </div>
</template>

<style scoped>
.mx-jcover {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
  overflow: clip;
}
.mx-jcover__photo {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.mx-jcover__disc {
  position: absolute;
  border-radius: 999px;
  pointer-events: none;
}
.mx-jcover__disc--1 {
  top: -110px;
  right: -80px;
  width: 280px;
  height: 280px;
  background: rgba(255, 255, 255, 0.1);
}
.mx-jcover__disc--2 {
  bottom: -90px;
  left: -60px;
  width: 200px;
  height: 200px;
  background: rgba(255, 255, 255, 0.07);
}
.mx-jcover__icon {
  position: relative;
  display: block;
  flex: none;
  width: 72px;
  height: 72px;
}
/* template Forest / Green: #14573a -> #0b2a1e */
.mx-jcover--forest,
.mx-jcover--green {
  background: linear-gradient(135deg, #532a73 0%, #21102f 100%);
  color: rgba(255, 255, 255, 0.9);
}
/* template Lime: #d8f59b -> #a9d05b, icon #0b2a1e */
.mx-jcover--lime {
  background: linear-gradient(135deg, #d5a6ea 0%, #a864c7 100%);
  color: var(--mx-dark);
}
/* template Sand: #ede5cf -> #d3c8a6, icon #4a4022 */
.mx-jcover--sand {
  background: linear-gradient(135deg, #ede5cf 0%, #d3c8a6 100%);
  color: #4a4022;
}
/* template Cobalt: #3b55d9 -> #1b2a86 */
.mx-jcover--cobalt {
  background: linear-gradient(135deg, #3b55d9 0%, #1b2a86 100%);
  color: rgba(255, 255, 255, 0.9);
}
/* template Ink: #2a2923 -> #0f0e0b */
.mx-jcover--ink {
  background: linear-gradient(135deg, #27232a 0%, #0e0b0f 100%);
  color: rgba(255, 255, 255, 0.9);
}
/* template Clay: #e9b79f -> #c9694a, icon white */
.mx-jcover--clay {
  background: linear-gradient(135deg, #e9b79f 0%, #c9694a 100%);
  color: #ffffff;
}
</style>
