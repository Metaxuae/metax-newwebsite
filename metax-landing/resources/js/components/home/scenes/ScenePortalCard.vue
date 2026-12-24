<script setup>
// Metax portal account card (same design as the Multi-currency section's card): round flag, currency + rail,
// balance, account number / IBAN and a status footer. Illustrative only: demo balances, masked numbers.
// `small` is the compact version used inside the settings panel; `frozen` frosts it ("<rail> paused").
import { computed } from 'vue'
import { FLAGS } from '../flags.js'

const props = defineProps({
  account: { type: Object, required: true },
  small: { type: Boolean, default: false },
  frozen: { type: Boolean, default: false },
})

const STAR = 'M12 3.4l2.62 5.31 5.86.85-4.24 4.13 1 5.84L12 16.77l-5.24 2.76 1-5.84-4.24-4.13 5.86-.85Z'
const balance = computed(() => {
  const a = props.account
  return `${a.symbol} ${a.balance.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
})
</script>

<template>
  <div class="mx-pcard" :class="{ 'mx-pcard--sm': small, 'is-frozen': frozen }" aria-hidden="true">
    <div class="mx-pcard__top">
      <span class="mx-pcard__flag">
        <svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[account.flag]"></svg>
      </span>
      <span class="mx-pcard__id">
        <span class="mx-pcard__rail">{{ account.code }} - {{ account.rail }}</span>
        <b class="mx-pcard__bal">{{ balance }}</b>
      </span>
      <svg class="mx-pcard__star" :class="{ 'is-on': account.starred }" viewBox="0 0 24 24"><path :d="STAR" /></svg>
    </div>

    <div class="mx-pcard__num">
      <span class="mx-pcard__num-label">{{ account.numLabel }}</span>
      <span class="mx-pcard__num-row">
        <b>{{ account.number }}</b>
        <svg viewBox="0 0 24 24"><rect x="8.25" y="8.25" width="12" height="12" rx="2" /><path d="M15.75 8.25V5.25a1.5 1.5 0 0 0-1.5-1.5h-9a1.5 1.5 0 0 0-1.5 1.5v9a1.5 1.5 0 0 0 1.5 1.5h3" /></svg>
      </span>
    </div>

    <div class="mx-pcard__foot">
      <span class="mx-pcard__status" :class="{ 'is-paused': frozen }"><i></i>{{ frozen ? 'Paused' : 'Active' }}</span>
      <span class="mx-pcard__details">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 11v5.25M12 7.75v.01" /></svg>Acc Details
      </span>
      <span class="mx-pcard__view">View <svg viewBox="0 0 24 24"><path d="M4.5 12h15m0 0-5.25-5.25M19.5 12l-5.25 5.25" /></svg></span>
    </div>

    <div class="mx-pcard__frost">
      <svg viewBox="0 0 24 24">
        <path d="M12 2.5v19M9.5 3.75 12 6.25l2.5-2.5M9.5 20.25 12 17.75l2.5 2.5" />
        <g transform="rotate(60 12 12)"><path d="M12 2.5v19M9.5 3.75 12 6.25l2.5-2.5M9.5 20.25 12 17.75l2.5 2.5" /></g>
        <g transform="rotate(120 12 12)"><path d="M12 2.5v19M9.5 3.75 12 6.25l2.5-2.5M9.5 20.25 12 17.75l2.5 2.5" /></g>
      </svg>
      <b>{{ account.railName }} paused</b>
    </div>
  </div>
</template>

<style scoped>
.mx-pcard {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 400px;
  padding: 18px 20px 14px;
  box-sizing: border-box;
  overflow: clip;
  border-radius: 18px;
  background: var(--mx-white);
  box-shadow: inset 0 0 0 1px rgba(20, 18, 23, 0.1), 0 24px 44px -22px rgba(84, 42, 116, 0.55), 0 2px 6px rgba(20, 18, 23, 0.05);
  font-feature-settings: normal;
  text-align: left;
}
.mx-pcard svg { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }

.mx-pcard__top { display: flex; align-items: center; gap: 14px; }
.mx-pcard__flag {
  display: block;
  flex: none;
  width: 52px;
  height: 52px;
  overflow: hidden;
  border-radius: 999px;
  box-shadow: 0 0 0 1px rgba(20, 18, 23, 0.1), 0 4px 10px -4px rgba(20, 18, 23, 0.3);
}
.mx-pcard__flag svg { display: block; width: 100%; height: 100%; stroke: none; }
.mx-pcard__id { display: flex; flex: 1 1 auto; flex-direction: column; gap: 4px; min-width: 0; }
.mx-pcard__rail { color: #5f6b7a; font-size: 15px; font-weight: 500; line-height: 1.2; letter-spacing: -0.01em; white-space: nowrap; }
.mx-pcard__bal {
  color: var(--mx-ink);
  font-size: 21px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.mx-pcard__star { align-self: flex-start; flex: none; width: 22px; height: 22px; color: #c9bfd3; }
.mx-pcard__star.is-on { color: #7e3fc9; fill: currentColor; }

.mx-pcard__num { display: flex; flex-direction: column; gap: 4px; }
.mx-pcard__num-label { color: #5f6b7a; font-size: 14px; line-height: 1.2; letter-spacing: -0.01em; }
.mx-pcard__num-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; color: #4b5563; }
.mx-pcard__num-row b {
  color: var(--mx-ink);
  font-size: 15.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.mx-pcard__num-row svg { flex: none; width: 18px; height: 18px; }

.mx-pcard__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid rgba(20, 18, 23, 0.07);
  font-size: 13.5px;
  line-height: 1.2;
}
.mx-pcard__status { display: flex; align-items: center; gap: 8px; color: #374151; font-weight: 600; }
.mx-pcard__status i { width: 8px; height: 8px; border-radius: 999px; background: #22c55e; box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.18); }
.mx-pcard__status.is-paused i { background: #ef4444; box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.18); }
.mx-pcard__details { display: flex; align-items: center; gap: 6px; color: #6b7280; }
.mx-pcard__details svg { width: 16px; height: 16px; }
.mx-pcard__view { display: flex; align-items: center; gap: 4px; color: #8b95a5; }
.mx-pcard__view svg { width: 14px; height: 14px; }

.mx-pcard__frost {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: rgba(220, 235, 244, 0.7);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  color: #12384f;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.35s var(--mx-ease);
}
.mx-pcard.is-frozen .mx-pcard__frost { opacity: 1; }
.mx-pcard__frost svg { width: 30px; height: 30px; }
.mx-pcard__frost b { font-size: 14px; font-weight: 600; line-height: 1; letter-spacing: -0.01em; }

/* compact: inside the 288px settings panel */
.mx-pcard--sm {
  width: 100%;
  gap: 12px;
  padding: 14px 14px 10px;
  border-radius: 14px;
  box-shadow: inset 0 0 0 1px rgba(20, 18, 23, 0.1), 0 14px 28px -18px rgba(84, 42, 116, 0.5);
}
.mx-pcard--sm .mx-pcard__top { gap: 10px; }
.mx-pcard--sm .mx-pcard__flag { width: 38px; height: 38px; }
.mx-pcard--sm .mx-pcard__rail { font-size: 12.5px; }
.mx-pcard--sm .mx-pcard__bal { font-size: 17px; }
.mx-pcard--sm .mx-pcard__star { width: 18px; height: 18px; }
.mx-pcard--sm .mx-pcard__num-label { font-size: 11.5px; }
.mx-pcard--sm .mx-pcard__num-row b { font-size: 12.5px; }
.mx-pcard--sm .mx-pcard__num-row svg { width: 15px; height: 15px; }
.mx-pcard--sm .mx-pcard__foot { padding-top: 8px; font-size: 11.5px; }
.mx-pcard--sm .mx-pcard__details svg { width: 13px; height: 13px; }
.mx-pcard--sm .mx-pcard__view svg { width: 12px; height: 12px; }
.mx-pcard--sm .mx-pcard__frost svg { width: 24px; height: 24px; }
.mx-pcard--sm .mx-pcard__frost b { font-size: 12.5px; }
</style>
