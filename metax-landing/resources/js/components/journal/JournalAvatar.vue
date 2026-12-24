<script setup>
// Template "Avatar" component: initials in a tinted circle. Small = 22px / 9px text, Large = 40px / 13px text.
// Template author tint (#dcefe4 / #0a4f34) mapped to the Metax brand tint.
defineProps({
  initials: { type: String, required: true },
  large: { type: Boolean, default: false },
})
</script>

<template>
  <span class="mx-javatar" :class="{ 'mx-javatar--large': large }" aria-hidden="true">{{ initials }}</span>
</template>

<style scoped>
.mx-javatar {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--mx-brand-tint-2);
  color: var(--mx-brand-hover);
  font-family: var(--mx-font);
  font-size: 9px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: normal;
}
.mx-javatar--large {
  width: 40px;
  height: 40px;
  font-size: 13px;
}
</style>
