<script setup>
// App Store / Google Play download buttons, shared by the Mobile app section and the Personal accounts card.
// `light`: white buttons for dark backgrounds.
import { APP_STORE, GOOGLE_PLAY } from '@/config/links.js'

defineProps({ light: { type: Boolean, default: false } })
</script>

<template>
  <div class="mx-stores" :class="{ 'mx-stores--light': light }">
    <a class="mx-stores__btn" :href="APP_STORE" target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.62c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.74 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.32-3.5ZM14.2 6.16c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.68-.92 2.67.97.08 1.96-.49 2.56-1.22Z" /></svg>
      <span><small>Download on the</small>App Store</span>
    </a>
    <a class="mx-stores__btn" :href="GOOGLE_PLAY" target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M3.6 1.9 13.7 12 3.6 22.1c-.35-.2-.6-.62-.6-1.15V3.05c0-.53.25-.95.6-1.15Z" /><path fill="#34A853" d="M3.6 1.9c.3-.17.7-.19 1.12.05L17.2 9.1 13.7 12 3.6 1.9Z" /><path fill="#EA4335" d="M3.6 22.1 13.7 12l3.5 2.9-12.48 7.15c-.42.24-.82.22-1.12.05Z" /><path fill="#FBBC04" d="M17.2 9.1 20.3 10.88c.93.53.93 1.71 0 2.24L17.2 14.9 13.7 12l3.5-2.9Z" /></svg>
      <span><small>Get it on</small>Google Play</span>
    </a>
  </div>
</template>

<style scoped>
.mx-stores { display: flex; flex-wrap: wrap; gap: 10px; }
.mx-stores .mx-stores__btn {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  height: 54px;
  padding: 0 20px 0 16px;
  border-radius: 14px;
  background: var(--mx-ink);
  color: var(--mx-white);
  font-size: 17px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.02em;
  white-space: nowrap;
  transition: background-color 0.2s var(--mx-ease);
}
.mx-stores .mx-stores__btn:hover { background: var(--mx-brand); }
.mx-stores .mx-stores__btn:focus-visible { outline: 2px solid var(--mx-brand); outline-offset: 3px; }
.mx-stores svg { flex: none; width: 24px; height: 24px; }
.mx-stores small { display: block; margin-bottom: 3px; font-size: 11px; font-weight: 400; letter-spacing: 0; }

.mx-stores--light .mx-stores__btn { height: 48px; background: var(--mx-white); color: var(--mx-ink); font-size: 15px; }
.mx-stores--light .mx-stores__btn:hover { background: var(--mx-brand-tint-2); }
.mx-stores--light .mx-stores__btn:focus-visible { outline-color: var(--mx-accent); }
.mx-stores--light svg { width: 22px; height: 22px; }
.mx-stores--light small { margin-bottom: 2px; font-size: 10px; }

@media (max-width: 400px) {
  .mx-stores .mx-stores__btn { gap: 8px; padding: 0 13px 0 11px; font-size: 15px; }
  .mx-stores small { font-size: 10px; }
}
</style>
