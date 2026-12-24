<script setup>
// Template section "Metrics". Motion (from the template bundle):
// - Metrics Row: fade up 18px, .8s, threshold 0.
// - Metric 1..4: fade up 30px, .8s, threshold .1, delays 0 / .1 / .2 / .3.
// Numbers are static text in the template (no count-up).
import { vAppear } from '@/motion/index.js'
const metrics = [
  { value: '24', unit: 'hrs', text: 'To open an online business account with Metax' },
  { value: '4', unit: 'currencies', text: 'GBP, EUR, USD and AED accounts in one place' },
  { value: '180', unit: '+', text: 'Countries you can reach with SWIFT payments' },
  { value: '7', unit: 'rails', text: 'From Faster Payments and SEPA Instant to SWIFT' },
]
</script>

<template>
  <section class="mx-metrics" data-section="metrics">
    <div class="mx-metrics__container">
      <div v-appear class="mx-metrics__row">
        <div
          v-for="(m, i) in metrics"
          :key="m.unit"
          v-appear="{ y: 30, delay: i * 0.1, duration: 0.8, amount: 0.1 }"
          class="mx-metric"
        >
          <p class="mx-metric__number">
            <span class="mx-metric__value">{{ m.value }}</span><span class="mx-metric__unit">{{ m.unit }}</span>
          </p>
          <p class="mx-metric__text">{{ m.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-metrics {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 40px 128px;
  box-sizing: border-box;
}
.mx-metrics__container {
  width: 100%;
  max-width: 1200px;
}
.mx-metrics__row {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.mx-metrics__row::after {
  content: '';
  position: absolute;
  inset: 0;
  border-top: 1px solid var(--mx-line-strong);
  border-bottom: 1px solid var(--mx-line-strong);
  pointer-events: none;
}

.mx-metric {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 40px 24px;
  min-width: 0;
}
.mx-metric:first-child {
  padding-left: 0;
}
.mx-metric + .mx-metric::after {
  content: '';
  position: absolute;
  inset: 0;
  border-left: 1px solid var(--mx-line);
  pointer-events: none;
}

.mx-metric__number {
  margin: 0;
  display: flex;
  align-items: flex-end;
  gap: 2px;
  font-family: var(--mx-font);
  font-weight: 600;
  white-space: nowrap;
}
.mx-metric__value {
  font-size: 64px;
  line-height: 1;
  letter-spacing: -0.05em;
  font-feature-settings: 'tnum' on;
  color: var(--mx-ink);
}
.mx-metric__unit {
  padding-bottom: 7px;
  font-size: 28.8px;
  line-height: 1;
  letter-spacing: -0.02em;
  color: var(--mx-brand);
}
.mx-metric__text {
  margin: 0;
  font-feature-settings: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on;
  width: 200px;
  max-width: 100%;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.55;
  letter-spacing: 0;
  color: var(--mx-body);
}

/* ---------- tablet 810-1199: 2 x 2 ---------- */
@media (max-width: 1199.98px) {
  .mx-metrics {
    padding: 0 32px 104px;
  }
  .mx-metrics__row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .mx-metric:nth-child(3) {
    padding-left: 0;
  }
  .mx-metric + .mx-metric::after {
    border-left: 0;
  }
  .mx-metric:nth-child(2)::after,
  .mx-metric:nth-child(4)::after {
    border-left: 1px solid var(--mx-line);
  }
  .mx-metric:nth-child(3)::after,
  .mx-metric:nth-child(4)::after {
    border-top: 1px solid var(--mx-line);
  }
  .mx-metric__value {
    font-size: 52px;
  }
  .mx-metric__unit {
    padding-bottom: 6px;
    font-size: 23.4px;
  }
}

/* ---------- phone <= 809: stacked ---------- */
@media (max-width: 809.98px) {
  .mx-metrics {
    padding: 0 20px 72px;
  }
  .mx-metrics__row {
    display: flex;
    flex-direction: column;
  }
  .mx-metric {
    padding: 24px 0;
  }
  .mx-metric + .mx-metric::after,
  .mx-metric:nth-child(2)::after,
  .mx-metric:nth-child(4)::after {
    border-left: 0;
    border-top: 1px solid var(--mx-line);
  }
  .mx-metric__value {
    font-size: 44px;
  }
  .mx-metric__unit {
    padding-bottom: 5px;
    font-size: 19.8px;
  }
}
</style>
