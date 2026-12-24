<script setup>
// Template "Switch" component: 36x22 pill, 3px padding, 16px knob. Tap toggles Off <-> On
// (tween .24s, ease [.23,1,.32,1]). Off has a 1px strong hairline border, On is solid brand.
const on = defineModel({ type: Boolean, default: false })
defineProps({ label: { type: String, default: '' } })
</script>

<template>
  <button
    type="button"
    class="mx-switch"
    :class="{ 'is-on': on }"
    role="switch"
    :aria-checked="on ? 'true' : 'false'"
    :aria-label="label"
    @click="on = !on"
  >
    <span class="mx-switch__knob" />
  </button>
</template>

<style scoped>
.mx-switch {
  position: relative;
  flex: none;
  display: flex;
  align-items: center;
  width: 36px;
  height: 22px;
  padding: 3px;
  margin: 0;
  border: 0;
  border-radius: 999px;
  background: var(--mx-surface);
  cursor: pointer;
  transition: background-color 0.24s var(--mx-ease);
  -webkit-tap-highlight-color: transparent;
}
.mx-switch::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--mx-line-strong);
  border-radius: inherit;
  pointer-events: none;
  transition: opacity 0.24s var(--mx-ease);
}
.mx-switch.is-on {
  background: var(--mx-brand);
}
.mx-switch.is-on::after {
  opacity: 0;
}
.mx-switch__knob {
  width: 16px;
  height: 16px;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.25);
  transition: transform 0.24s var(--mx-ease);
}
.mx-switch.is-on .mx-switch__knob {
  transform: translateX(14px);
}
.mx-switch:focus-visible {
  outline: 2px solid var(--mx-brand-light);
  outline-offset: 2px;
}
</style>
