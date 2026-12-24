<script setup>
// Template section "Comparison" (1440: 1416px, 810: 1383px, 390: 1290px).
// Layout: centred header (max 760, pad-bottom 64 / 64 / 40) + one white table card (radius 18):
// head row 64px (phone 56) and group rows 44px on the off-white tint, feature rows 56px
// (phone min 52, pad 8 16). Columns: label flex 1.7 + two value columns flex 1, gap 16, pad 0 32;
// phone: label fills, value columns 44px, gap 8, pad 0 16. Hairline above every row.
// Motion (from the template bundle): header appear y 18 (threshold 0), table appear y 40
// (threshold .1), .8s [.23,1,.32,1]. No hovers.
// Content: from the live metaxpayments.com pricing page (Personal / Business) and the
// account features listed on the home, business and personal pages.
const columns = ['Personal', 'Business']
const short = ['Pers.', 'Bus.']

const groups = [
  {
    name: 'Monthly Fees',
    rows: [
      ['£0 monthly service fee, forever', [1, 0]],
      ['No minimum balance requirements', [1, 0]],
      ['Pricing from £19, $19 or €19*', [0, 1]],
      ['Pricing from AED 59*', [0, 1]],
    ],
  },
  {
    name: 'Accounts',
    rows: [
      ['GBP, EUR, USD and AED accounts', [1, 1]],
      ['No hidden charges', [1, 1]],
      ['Full access to premium features', [0, 1]],
      ['Scalable as your business grows', [0, 1]],
    ],
  },
  {
    name: 'Every Account',
    rows: [
      ['100% digital onboarding', [1, 1]],
      ['iOS, Android and web access', [1, 1]],
      ['Real-time notifications', [1, 1]],
      ['24/7 support', [1, 1]],
    ],
  },
]
</script>

<template>
  <section class="mx-cmp" data-section="comparison">
    <div class="mx-cmp__container">
      <div v-appear class="mx-cmp__header">
        <p class="mx-eyebrow mx-cmp__ff">Compare accounts</p>
        <h2 class="mx-h2 mx-cmp__title">Every account, side by side.</h2>
      </div>

      <div v-appear="{ y: 40, amount: 0.1 }" class="mx-cmp__table" role="table" aria-label="Compare accounts">
        <div class="mx-cmp__head" role="row">
          <span class="mx-cmp__label" role="columnheader"><span class="mx-cmp__sr">Topic</span></span>
          <span v-for="(c, i) in columns" :key="c" class="mx-cmp__col" role="columnheader">
            <span class="mx-cmp__col-long">{{ c }}</span>
            <span class="mx-cmp__col-short" aria-hidden="true">{{ short[i] }}</span>
          </span>
        </div>
        <template v-for="g in groups" :key="g.name">
          <div class="mx-cmp__group" role="row">
            <span class="mx-cmp__group-name" role="rowheader">{{ g.name }}</span>
          </div>
          <div v-for="[label, marks] in g.rows" :key="g.name + label" class="mx-cmp__row" role="row">
            <span class="mx-cmp__label" role="rowheader">{{ label }}</span>
            <span v-for="(m, i) in marks" :key="i" class="mx-cmp__cell" role="cell">
              <svg v-if="m" class="mx-cmp__check" viewBox="0 0 24 24" :aria-label="`Included: ${columns[i]}`" role="img">
                <path
                  transform="translate(6 7.5)"
                  d="M 0 5.25 L 3.75 9 L 12.75 0"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <svg v-else class="mx-cmp__dash" viewBox="0 0 24 24" :aria-label="`Not the focus: ${columns[i]}`" role="img">
                <path transform="translate(3.75 12)" d="M 0 0 L 16.5 0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
              </svg>
            </span>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-cmp {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 128px 40px 128px;
  box-sizing: border-box;
  font-feature-settings: normal;
}
.mx-cmp *,
.mx-cmp *::before,
.mx-cmp *::after {
  box-sizing: border-box;
}
.mx-cmp__container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 1200px;
}
.mx-cmp__ff {
  font-feature-settings: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on;
}
.mx-cmp__header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
  max-width: 760px;
  padding-bottom: 64px;
  text-align: center;
}
.mx-cmp__title { width: 100%; }

.mx-cmp__table {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
  border-radius: 18px;
  background: var(--mx-white);
  box-shadow: 0 1px 2px 0 rgba(52, 40, 10, 0.05), 0 8px 24px -12px rgba(52, 40, 10, 0.1);
}
.mx-cmp__table::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--mx-line);
  border-radius: inherit;
  pointer-events: none;
}
.mx-cmp__head,
.mx-cmp__row {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: 0 32px;
}
.mx-cmp__head {
  height: 64px;
  background: var(--mx-offwhite);
}
.mx-cmp__row {
  min-height: 56px;
  box-shadow: inset 0 1px 0 var(--mx-line);
}
.mx-cmp__group {
  display: flex;
  align-items: center;
  width: 100%;
  height: 44px;
  padding: 0 32px;
  background: var(--mx-brand-a07);
  box-shadow: inset 0 1px 0 rgba(84, 42, 116, 0.14), inset 3px 0 0 var(--mx-brand);
}
.mx-cmp__group-name {
  /* same type as the column headers (Personal / Business), in brand purple */
  font-family: var(--mx-font);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: -0.012em;
  text-transform: none;
  color: var(--mx-brand);
}
.mx-cmp__label {
  flex: 1.7 0 0;
  width: 1px;
  font-size: 15px;
  line-height: 1.4;
  letter-spacing: -0.012em;
  color: var(--mx-ink);
}
.mx-cmp__col {
  flex: 1 0 0;
  width: 1px;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: -0.012em;
  text-align: center;
  color: var(--mx-ink);
}
.mx-cmp__col-short { display: none; }
.mx-cmp__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
.mx-cmp__cell {
  display: flex;
  flex: 1 0 0;
  align-items: center;
  justify-content: center;
  width: 1px;
}
.mx-cmp__check {
  display: block;
  width: 18px;
  height: 18px;
  color: var(--mx-brand);
}
.mx-cmp__dash {
  display: block;
  width: 15px;
  height: 15px;
  color: var(--mx-muted);
  opacity: 0.6;
}

@media (max-width: 1199.98px) {
  .mx-cmp { padding: 104px 32px 104px; }
}

@media (max-width: 809.98px) {
  .mx-cmp { padding: 72px 20px 72px; }
  .mx-cmp__header {
    max-width: none;
    padding-bottom: 40px;
  }
  .mx-cmp__head,
  .mx-cmp__row {
    gap: 8px;
    padding: 0 16px;
  }
  .mx-cmp__head { height: 56px; }
  .mx-cmp__row {
    min-height: 52px;
    padding: 8px 16px;
  }
  .mx-cmp__group { padding: 0 16px; }
  .mx-cmp__label {
    flex: 1 0 0;
    font-size: 13.5px;
  }
  .mx-cmp__col,
  .mx-cmp__cell {
    flex: none;
    width: 44px;
  }
  .mx-cmp__col {
    display: flex;
    justify-content: center;
    font-size: 12px;
    white-space: nowrap;
  }
  .mx-cmp__col-long { display: none; }
  .mx-cmp__col-short { display: inline; }
}
</style>
