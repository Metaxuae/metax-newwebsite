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
    <svg
      class="brand-logo__icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      role="img"
      :aria-hidden="iconOnly"
      :aria-label="iconOnly ? undefined : 'Syncom CardProcessor'"
    >
      <rect width="48" height="48" rx="12" fill="#23744a" />
      <g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <rect x="11.5" y="14" width="25" height="20" rx="3.5" />
        <path d="M11.5 20.5h25" />
        <path d="M16 27.5h4.5" />
        <path d="m24.5 27.5 2.4 2.4 4.6-4.6" />
      </g>
    </svg>
    <span v-if="!iconOnly" class="brand-logo__text" aria-hidden="true">
      <span class="brand-logo__title">Syncom</span>
      <span class="brand-logo__sub">CardProcessor</span>
    </span>
  </span>
</template>

<style scoped>
.brand-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  white-space: nowrap;
  line-height: 1;
}

.brand-logo__icon {
  display: block;
  flex: 0 0 auto;
  width: 42px;
  height: 42px;
}

.brand-logo__text {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
}

.brand-logo__title {
  color: #18201a;
  font-family: 'Manrope', 'DM Sans', 'Segoe UI', sans-serif;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -1px;
  line-height: 1;
}

.brand-logo__sub {
  color: #23744a;
  font-family: 'DM Sans', 'Segoe UI', sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 1;
}

.brand-logo--icon-only {
  gap: 0;
}

.brand-logo--icon-only .brand-logo__icon {
  width: 34px;
  height: 34px;
}

@media (max-width: 680px) {
  .brand-logo:not(.brand-logo--icon-only) {
    gap: 10px;
  }

  .brand-logo:not(.brand-logo--icon-only) .brand-logo__icon {
    width: 46px;
    height: 46px;
  }

  .brand-logo:not(.brand-logo--icon-only) .brand-logo__title {
    font-size: 24px;
    letter-spacing: -1.1px;
  }

  .brand-logo:not(.brand-logo--icon-only) .brand-logo__sub {
    font-size: 13px;
  }
}

@media (min-width: 681px) and (max-width: 900px) {
  .brand-logo:not(.brand-logo--icon-only) {
    gap: 11px;
  }

  .brand-logo:not(.brand-logo--icon-only) .brand-logo__icon {
    width: 48px;
    height: 48px;
  }

  .brand-logo:not(.brand-logo--icon-only) .brand-logo__title {
    font-size: 25px;
  }

  .brand-logo:not(.brand-logo--icon-only) .brand-logo__sub {
    font-size: 13px;
  }
}
</style>
