<script setup>
// The four support-region cards for the Contact hero, shown under the intro paragraph.
// Live local time per region; hovering a card highlights its pin on the ContactClock dial;
// clicking opens that region's WhatsApp chat.
import { computed } from 'vue'
import { FLAGS } from '@/components/home/flags.js'
import { REGIONS, hover, isDay, local, useSupportTick } from './supportClock.js'

useSupportTick()

const chips = computed(() =>
  REGIONS.map((r) => {
    const t = local(r.tz)
    return { ...r, time: t.text, day: isDay(t.h) }
  }),
)
</script>

<template>
  <div class="mx-clock__chips">
    <a
      v-for="p in chips"
      :key="p.id"
      class="mx-clock__chip"
      :class="{ 'is-hot': hover === p.id }"
      :href="p.href"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="`WhatsApp ${p.label}, local time ${p.time}`"
      @pointerenter="hover = p.id"
      @pointerleave="hover = null"
      @focus="hover = p.id"
      @blur="hover = null"
    >
      <span class="mx-clock__chip-flag" aria-hidden="true">
        <svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[p.flag]"></svg>
      </span>
      <span class="mx-clock__chip-text">
        <b>{{ p.label }}</b>
        <span><i :class="p.day ? 'is-day' : 'is-night'"></i>{{ p.time }} local</span>
      </span>
    </a>
  </div>
</template>

<style scoped>
.mx-clock__chips {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  width: 100%;
}
.mx-clock__chip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 10px;
  border-radius: 14px;
  background: var(--mx-white);
  box-shadow: inset 0 0 0 1px var(--mx-line), 0 8px 18px -14px rgba(33, 16, 47, 0.4);
  color: var(--mx-ink);
  text-decoration: none;
  transition: box-shadow 0.25s, transform 0.25s var(--mx-ease);
}
.mx-clock__chip:hover,
.mx-clock__chip.is-hot { transform: translateY(-2px); box-shadow: inset 0 0 0 1.5px var(--mx-brand), 0 12px 22px -14px rgba(84, 42, 116, 0.6); }
.mx-clock__chip:focus-visible { outline: 2px solid var(--mx-brand); outline-offset: 2px; }
.mx-clock__chip-flag {
  flex: none;
  width: 28px;
  height: 28px;
  overflow: hidden;
  border-radius: 999px;
  box-shadow: 0 0 0 1px rgba(20, 18, 23, 0.1);
}
.mx-clock__chip-flag svg { display: block; width: 100%; height: 100%; }
.mx-clock__chip-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.mx-clock__chip-text b { font-size: 13.5px; font-weight: 600; letter-spacing: -0.01em; white-space: nowrap; }
.mx-clock__chip-text span {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--mx-body);
  font-family: var(--mx-mono);
  font-size: 11.5px;
}
.mx-clock__chip-text i { width: 7px; height: 7px; border-radius: 999px; }
.mx-clock__chip-text i.is-day { background: #e8a94b; box-shadow: 0 0 0 3px rgba(232, 169, 75, 0.2); }
.mx-clock__chip-text i.is-night { background: var(--mx-brand); box-shadow: 0 0 0 3px var(--mx-brand-a11); }

@media (max-width: 640px) {
  .mx-clock__chips { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
