<script setup>
// "Accounts" scene composition (640x450): the EUR Metax portal account card at the left, and the 320x430 settings panel for the GBP account at (300,10). The panel's rail switch
// (UK Faster Payments) pauses the account and frosts its card; the other switches toggle on their own.
// All figures are illustrative: demo balances, masked account numbers.
import { ref } from 'vue'
import ScenePortalCard from './ScenePortalCard.vue'
import SceneSwitch from './SceneSwitch.vue'

const eur = { code: 'EUR', flag: 'eu', rail: 'SEPA Instant', railName: 'SEPA Payments', symbol: '€', balance: 18240.75, numLabel: 'IBAN', number: '•••• •••• •••• •••• 7305' }
const gbp = { code: 'GBP', flag: 'gb', rail: 'UK Faster', railName: 'UK Faster Payments', symbol: '£', balance: 24860.4, numLabel: 'Account No/IBAN', number: 'GB•• •••• •••• •••• 4821', starred: true }

const railOn = ref(true)
const alerts = ref(true)
const swift = ref(false)
</script>

<template>
  <div class="mx-cards-comp" role="group" aria-label="Illustrative Metax account controls">
    <ScenePortalCard :account="eur" class="mx-cards-comp__card" />
    <div class="mx-cards-panel">
      <div class="mx-cards-panel__header">
        <p class="mx-cards-panel__title">GBP account · 4821</p>
        <span v-if="!railOn" class="mx-badge mx-badge--frozen"><i />Paused</span>
        <span v-else class="mx-badge"><i />Active</span>
      </div>
      <ScenePortalCard small :account="gbp" :frozen="!railOn" />
      <div class="mx-cards-panel__row">
        <span class="mx-cards-panel__text">
          <span class="mx-cards-panel__label">UK Faster Payments</span>
          <span class="mx-cards-panel__sub">{{ railOn ? 'Send and receive GBP in seconds' : 'Paused for this account' }}</span>
        </span>
        <SceneSwitch v-model="railOn" label="UK Faster Payments" />
      </div>
      <div class="mx-cards-panel__row">
        <span class="mx-cards-panel__label">Instant alerts</span>
        <SceneSwitch v-model="alerts" label="Instant alerts" />
      </div>
      <div class="mx-cards-panel__row">
        <span class="mx-cards-panel__label">SWIFT payments</span>
        <SceneSwitch v-model="swift" label="SWIFT payments" />
      </div>
      <div class="mx-cards-panel__limit">
        <div class="mx-cards-panel__limit-row">
          <span>Sent this month</span>
          <b>£6,560 / £8,000</b>
        </div>
        <div class="mx-cards-panel__progress"><span /></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mx-cards-comp {
  position: relative;
  flex: none;
  width: 640px;
  height: 450px;
}
.mx-cards-comp__card {
  position: absolute;
  left: 0;
  top: 120px;
}

.mx-cards-panel {
  position: absolute;
  left: 300px;
  top: 10px;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 320px;
  height: 430px;
  padding: 14px 16px;
  box-sizing: border-box;
  overflow: clip;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 24px 48px -24px rgba(33, 16, 47, 0.35);
}
.mx-cards-panel > * {
  flex: none;
}
.mx-cards-panel::after,
.mx-cards-panel__row::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--mx-line);
  border-radius: inherit;
  pointer-events: none;
}
.mx-cards-panel__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 22px;
}
.mx-cards-panel__title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.012em;
  color: var(--mx-ink);
}
.mx-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  background: var(--mx-brand-a11);
  color: var(--mx-brand);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
}
.mx-badge i {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: currentColor;
}
.mx-badge--frozen {
  background: #dcebf4;
  color: #1d5476;
}
.mx-cards-panel__row {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 42px;
  padding: 7px 12px;
  box-sizing: border-box;
  border-radius: 12px;
  background: #fff;
}
.mx-cards-panel__text {
  display: flex;
  flex-direction: column;
}
.mx-cards-panel__label {
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.012em;
  color: var(--mx-ink);
}
.mx-cards-panel__sub {
  font-size: 12px;
  line-height: 1.35;
  color: var(--mx-muted);
}
.mx-cards-panel__limit {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 2px 2px 0;
}
.mx-cards-panel__limit-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  line-height: 1.3;
  color: var(--mx-body);
}
.mx-cards-panel__limit-row b {
  font-feature-settings: 'tnum' on;
  font-weight: 600;
  line-height: 1.2;
  color: var(--mx-ink);
}
.mx-cards-panel__progress {
  height: 6px;
  overflow: clip;
  border-radius: 3px;
  background: var(--mx-surface);
}
.mx-cards-panel__progress span {
  display: block;
  width: 82%;
  height: 100%;
  border-radius: 3px;
  background: var(--mx-gold);
}
</style>
