<script setup>
defineProps({
  iconOnly: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <span class="brand-logo" :class="{ 'brand-logo--icon-only': iconOnly }">
    <img
      v-if="iconOnly"
      class="brand-logo__icon"
      src="/metax-mark-light.svg"
      alt=""
      aria-hidden="true"
    />
    <img
      v-else
      class="brand-logo__wordmark"
      src="/metax-logo.svg"
      alt="Metax Payments"
      width="866"
      height="283"
    />
  </span>
</template>

<style scoped>
.brand-logo {
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  line-height: 1;
}

.brand-logo__wordmark {
  display: block;
  width: auto;
  height: 44px;
}

.brand-logo__icon {
  display: block;
  flex: 0 0 auto;
  width: 34px;
  height: 34px;
  object-fit: contain;
}

@media (max-width: 680px) {
  .brand-logo__wordmark {
    height: 40px;
  }
}
</style>
