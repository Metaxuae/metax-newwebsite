<script setup>
// Template "Tag" component: 22px chip, IBM Plex Mono 11px, radius 6.
// Default: #ece9df bg / #55534a text. "New" (used for "Featured"): brand at 9% bg / brand text.
defineProps({
  label: { type: String, required: true },
  featured: { type: Boolean, default: false },
})
</script>

<template>
  <span class="mx-jtag" :class="{ 'mx-jtag--featured': featured }">{{ label }}</span>
</template>

<style scoped>
.mx-jtag {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  height: 22px;
  padding: 0 8px;
  border-radius: 6px;
  background: var(--mx-surface);
  color: var(--mx-body);
  font-family: var(--mx-mono);
  font-size: 11px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: 0.02em;
  white-space: pre;
}
.mx-jtag--featured {
  background: rgba(84, 42, 116, 0.09);
  color: var(--mx-brand);
}
</style>
