<script setup>
// Stroke icons used inside the pinned-scene windows. Geometry copied from the template's
// inline SVG symbols (24x24 viewBox, 1.5 stroke, colour = currentColor).
defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 18 },
})
</script>

<template>
  <svg
    class="mx-scene-icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <template v-if="name === 'check-circle'">
      <circle cx="12" cy="12" r="9" />
      <path d="M8.25 12.75 10.5 15l5.25-5.25" />
    </template>
    <template v-else-if="name === 'x-circle'">
      <circle cx="12" cy="12" r="9" />
      <path d="m9 9 6 6M15 9l-6 6" />
    </template>
    <path v-else-if="name === 'check'" d="M6 12.75 9.75 16.5 18.75 7.5" />
    <path v-else-if="name === 'x'" d="M18.75 5.25 5.25 18.75M5.25 5.25l13.5 13.5" />
    <path
      v-else-if="name === 'diamond'"
      transform="translate(1.498 3.75)"
      d="M 11.078 16.23 L 20.828 4.471 C 20.956 4.317 21.016 4.118 20.992 3.919 C 20.969 3.721 20.866 3.54 20.706 3.42 C 14.664 -1.14 6.331 -1.14 0.289 3.42 C 0.13 3.541 0.027 3.722 0.005 3.92 C -0.018 4.119 0.042 4.318 0.171 4.471 L 9.925 16.23 C 10.068 16.401 10.279 16.5 10.502 16.5 C 10.725 16.5 10.936 16.401 11.078 16.23 Z"
    />
    <template v-else-if="name === 'warning'">
      <path
        transform="translate(2.251 3)"
        d="M 11.1 0.771 L 19.299 15.008 C 19.874 16.012 19.131 17.25 17.948 17.25 L 1.549 17.25 C 0.366 17.25 -0.376 16.012 0.198 15.008 L 8.398 0.771 C 8.988 -0.257 10.509 -0.257 11.1 0.771 Z"
      />
      <path d="M12 9.75v3.75" />
      <circle cx="12" cy="16.875" r="1.125" fill="currentColor" stroke="none" />
    </template>
    <template v-else-if="name === 'hourglass'">
      <path transform="translate(6 3)" d="M 6 9 L 0.3 4.725 C 0.111 4.583 0 4.361 0 4.125 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 11.25 0 C 11.664 0 12 0.336 12 0.75 L 12 4.091 C 11.999 4.326 11.889 4.546 11.702 4.688 L 6 9" />
      <path transform="translate(6 12)" d="M 6 0 L 0.3 4.275 C 0.111 4.417 0 4.639 0 4.875 L 0 8.25 C 0 8.664 0.336 9 0.75 9 L 11.25 9 C 11.664 9 12 8.664 12 8.25 L 12 4.909 C 12 4.674 11.889 4.452 11.702 4.311 L 6 0" />
      <path d="M12 12v3.75M7 8.25h9.96" />
    </template>
    <path
      v-else-if="name === 'chat'"
      transform="translate(3.001 3.002)"
      d="M 4.493 16.79 C 8.403 19.053 13.386 18.066 16.138 14.483 C 18.891 10.9 18.56 5.831 15.365 2.636 C 12.17 -0.559 7.101 -0.89 3.518 1.863 C -0.065 4.615 -1.052 9.598 1.211 13.508 L 0.039 17.01 C -0.051 17.279 0.019 17.577 0.22 17.777 C 0.421 17.978 0.718 18.049 0.987 17.959 Z"
    />
    <path v-else-if="name === 'bolt'" transform="translate(4.5 1.5)" d="M10.5 0 9 7.5l6 2.25L4.5 21 6 13.5 0 11.25Z" />
    <template v-else-if="name === 'receipt'">
      <path transform="translate(3 4.5)" d="M 0 15 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 17.25 0 C 17.664 0 18 0.336 18 0.75 L 18 15 L 15 13.5 L 12 15 L 9 13.5 L 6 15 L 3 13.5 Z" />
      <path d="M7.5 9.75h9M7.5 12.75h9" />
    </template>
    <template v-else-if="name === 'arrow'">
      <path d="M3.75 12h9.75" />
      <path d="M13.5 5.25 20.25 12 13.5 18.75Z" />
    </template>
    <template v-else-if="name === 'snowflake'">
      <path d="M12 2.25v19.5M3.56 7.13l16.88 9.74M3.56 16.87l16.88-9.74" />
      <path d="m9.75 3.75 2.25 2.25 2.25-2.25M9.75 20.25 12 18l2.25 2.25" />
      <path d="m4.17 10.1 3.07-.82-.82-3.08M19.83 13.9l-3.07.82.82 3.08" />
      <path d="m6.42 17.8.82-3.08-3.07-.82M17.58 6.2l-.82 3.08 3.07.82" />
    </template>
  </svg>
</template>

<style scoped>
.mx-scene-icon {
  display: block;
  flex: none;
  overflow: visible;
}
</style>
