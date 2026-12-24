<script setup>
// Template section "Features" (bento grid). Layout, type and motion follow the Framer template:
// - Section Header: fade up 18px (.8s, threshold 0); eyebrow slides in from x -40 (.7s, threshold .1);
//   H2 split by word.
// - Bento tiles: fade up 40px, .8s, threshold .1. Delays: Receipts 0, Bill pay .12, Budgets .24,
//   Reimbursements 0, Books .12. No hover effects in the template.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SplitWords from '@/motion/SplitWords.vue'
import { FLAGS } from './flags.js'
// local registration of the shared v-appear directive (works whether or not it is also global)
import { vAppear } from '@/motion/index.js'

// Four account cards (portal style: round flag, currency and rail, demo balance, latest transfer).
// A highlight walks across them every 2.2s while the tile is on screen; reduced motion keeps it still.
const accounts = [
  { code: 'GBP', flag: 'gb', rail: 'Faster Payments', balance: '£24,860.40', tx: '+£2,450.00', in: true },
  { code: 'EUR', flag: 'eu', rail: 'SEPA Instant', balance: '€18,240.00', tx: '−€1,200.00', in: false },
  { code: 'USD', flag: 'us', rail: 'ACH · Fedwire', balance: '$9,615.75', tx: '+$3,100.00', in: true },
  { code: 'AED', flag: 'ae', rail: 'Local AED', balance: 'AED 42,300.00', tx: '−AED 5,000.00', in: false },
]
const acctTile = ref(null)
const active = ref(0)
let acctTimer = 0
let acctIo = null
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  acctIo = new IntersectionObserver(([en]) => {
    clearInterval(acctTimer)
    if (en.isIntersecting) acctTimer = setInterval(() => (active.value = (active.value + 1) % accounts.length), 2200)
  }, { threshold: 0.2 })
  acctIo.observe(acctTile.value)
})
onBeforeUnmount(() => {
  clearInterval(acctTimer)
  acctIo?.disconnect()
})

const bills = [
  { icon: 'upload', name: 'Upload CSV or Excel', date: 'Predefined payment template', amount: 'CSV' },
  { icon: 'shield', name: 'Confirm with 2FA', date: 'Before the batch is sent', amount: '2FA' },
]

const budgets = [
  { name: 'Consult with Our Team', pct: 38 },
  { name: 'KYC/KYB Verification', pct: 64 },
  { name: 'Start Using Your Account', pct: 100, warn: true },
]

const people = [
  { initials: '£', name: 'Payment Received', note: 'GBP account', amount: 'Just now', tone: 'amber' },
  { initials: '€', name: 'Transfer Sent', note: 'EUR account', amount: '2 min ago', tone: 'red' },
]

const chips = [
  { icon: 'ledger', label: 'Web Portal' },
  { icon: 'chat', label: 'Instant Alerts' },
  { icon: 'payroll', label: 'Multi-Account' },
  { icon: 'sso', label: 'Compliant' },
  { icon: 'bank', label: 'Mobile Apps' },
]

const cardIn = (delay) => ({ y: 40, delay, duration: 0.8, amount: 0.1 })
</script>

<template>
  <section class="mx-features" data-section="features">
    <div class="mx-features__container">
      <div v-appear class="mx-features__header">
        <p v-appear="{ x: -40, y: 0, duration: 0.7, amount: 0.1 }" class="mx-eyebrow">Everything you get</p>
        <h2 class="mx-h2 mx-features__title">
          <SplitWords text="Accounts, transfers, payouts and alerts. All in one place." />
        </h2>
      </div>

      <div class="mx-bento">
        <!-- Receipts -->
        <article v-appear="cardIn(0)" class="mx-feat-card mx-feat-card--receipts">
          <div class="mx-feat-card__text">
            <h3 class="mx-h3">Instant Transfers, Four Currencies</h3>
            <p class="mx-feat-card__copy">
              Send and receive in GBP, EUR, USD and AED over FPS, Bacs, CHAPS, SEPA Instant, ACH, Fedwire
              and SWIFT.
            </p>
          </div>
          <div ref="acctTile" class="mx-feat-accts" aria-hidden="true">
            <div v-for="(acc, i) in accounts" :key="acc.code" class="mx-feat-acct" :class="{ 'is-active': active === i }">
              <div class="mx-feat-acct__top">
                <span class="mx-feat-acct__flag">
                  <svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[acc.flag]"></svg>
                </span>
                <span class="mx-feat-acct__id">
                  <b>{{ acc.code }}</b>
                  <small>{{ acc.rail }}</small>
                </span>
              </div>
              <p class="mx-feat-acct__bal">{{ acc.balance }}</p>
              <p class="mx-feat-acct__tx" :class="acc.in ? 'is-in' : 'is-out'">
                <svg viewBox="0 0 24 24"><path :d="acc.in ? 'M12 5v14m0 0-5-5m5 5 5-5' : 'M12 19V5m0 0-5 5m5-5 5 5'" /></svg>
                {{ acc.tx }}
              </p>
              <span class="mx-feat-acct__pill"><i></i>{{ acc.in ? 'Received' : 'Sent' }}</span>
            </div>
          </div>
        </article>

        <!-- Bill pay -->
        <article v-appear="cardIn(0.12)" class="mx-feat-card mx-feat-card--bills">
          <div class="mx-feat-card__text">
            <h3 class="mx-h3">Mass Payouts, Made Simple</h3>
            <p class="mx-feat-card__copy">
              Upload our predefined CSV or Excel template and pay staff, vendors and partners in one run, confirmed with 2FA.
            </p>
          </div>
          <div class="mx-feat-list">
            <div v-for="bill in bills" :key="bill.name" class="mx-feat-list__row">
              <span class="mx-feat-list__logo" aria-hidden="true">
                <svg v-if="bill.icon === 'upload'" viewBox="0 0 24 24">
                  <path d="M12 15V3.75M7.5 8.25 12 3.75l4.5 4.5" />
                  <path d="M20.25 14.25v4.5a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5v-4.5" />
                </svg>
                <svg v-else-if="bill.icon === 'shield'" viewBox="0 0 24 24">
                  <path d="M12 21s-7.5-3.4-7.5-9.75V5.25L12 2.25l7.5 3v6C19.5 17.6 12 21 12 21Z" />
                  <path d="m8.75 11.75 2.25 2.25 4.25-4.5" />
                </svg>
                <svg v-else viewBox="0 0 24 24">
                  <path transform="translate(3.75 2.25)" d="M 9 18 L 9 0.75 C 9 0.473 8.847 0.219 8.604 0.089 C 8.36 -0.042 8.064 -0.027 7.834 0.126 L 0.334 5.126 C 0.125 5.265 0 5.5 0 5.751 L 0 18" />
                  <path transform="translate(12.75 8.25)" d="M 0 0 L 6.75 0 C 7.164 0 7.5 0.336 7.5 0.75 L 7.5 12" />
                  <path transform="translate(1.5 20.25)" d="M 0 0 L 21 0" />
                  <path d="M 9.75 10.5 L 9.75 12 M 6.75 10.5 L 6.75 12 M 6.75 15.75 L 6.75 17.25 M 9.75 15.75 L 9.75 17.25" />
                </svg>
              </span>
              <span class="mx-feat-list__name">
                <b>{{ bill.name }}</b>
                <small>{{ bill.date }}</small>
              </span>
              <strong class="mx-feat-list__amount">{{ bill.amount }}</strong>
            </div>
          </div>
        </article>

        <!-- Budgets -->
        <article v-appear="cardIn(0.24)" class="mx-feat-card mx-feat-card--budgets">
          <div class="mx-feat-card__text">
            <h3 class="mx-h3">Open Online in 3 Steps</h3>
            <p class="mx-feat-card__copy">100% digital onboarding. No excessive paperwork.</p>
          </div>
          <div class="mx-feat-bars">
            <div v-for="b in budgets" :key="b.name" class="mx-feat-bar">
              <div class="mx-feat-bar__label">
                <span>{{ b.name }}</span>
                <b>{{ b.pct }}%</b>
              </div>
              <div class="mx-feat-bar__track">
                <i :class="{ 'is-warn': b.warn }" :style="{ width: b.pct + '%' }"></i>
              </div>
            </div>
          </div>
        </article>

        <!-- Reimbursements -->
        <article v-appear="cardIn(0)" class="mx-feat-card mx-feat-card--reimburse">
          <div class="mx-feat-card__text">
            <h3 class="mx-h3">Real-Time Notifications</h3>
            <p class="mx-feat-card__copy">
              Instant alerts for every transaction, so you always know when money moves.
            </p>
          </div>
          <div class="mx-feat-list">
            <div v-for="p in people" :key="p.name" class="mx-feat-list__row">
              <span :class="['mx-feat-list__avatar', 'mx-feat-list__avatar--' + p.tone]" aria-hidden="true">{{ p.initials }}</span>
              <span class="mx-feat-list__name">
                <b>{{ p.name }}</b>
                <small>{{ p.note }}</small>
              </span>
              <strong class="mx-feat-list__amount">{{ p.amount }}</strong>
            </div>
          </div>
        </article>

        <!-- Books -->
        <article v-appear="cardIn(0.12)" class="mx-feat-card mx-feat-card--books">
          <div class="mx-feat-card__text">
            <h3 class="mx-h3">Every Account, One Login</h3>
            <p class="mx-feat-card__copy">
              Manage all your accounts 24/7 from the web portal or the Metax mobile apps.
            </p>
          </div>
          <div class="mx-feat-chips">
            <span v-for="c in chips" :key="c.label" class="mx-feat-chip">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <template v-if="c.icon === 'ledger'">
                  <path transform="translate(4.5 3.75)" d="M 0.75 16.5 C 0.336 16.5 0 16.164 0 15.75 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 5.25 0 C 5.664 0 6 0.336 6 0.75 L 6 15.75 C 6 16.164 5.664 16.5 5.25 16.5 Z" />
                  <path transform="translate(12 3.005)" d="M 8.407 16.286 L 4.018 17.223 C 3.823 17.265 3.619 17.227 3.452 17.117 C 3.285 17.008 3.168 16.837 3.128 16.641 L 0.017 1.851 C -0.07 1.444 0.187 1.044 0.593 0.954 L 4.982 0.016 C 5.177 -0.025 5.381 0.013 5.548 0.122 C 5.716 0.232 5.832 0.403 5.873 0.599 L 8.983 15.389 C 9.07 15.795 8.813 16.196 8.407 16.286 Z" />
                  <path d="M 4.5 6.75 L 10.5 6.75 M 4.5 17.25 L 10.5 17.25" />
                  <path transform="translate(12.484 5.818)" d="M 0 1.258 L 5.855 0" />
                  <path transform="translate(13.105 8.777)" d="M 0 1.258 L 5.856 0" />
                  <path transform="translate(14.662 16.174)" d="M 0 1.258 L 5.855 0" />
                </template>
                <template v-else-if="c.icon === 'chat'">
                  <path transform="translate(2.247 3.002)" d="M 0.799 9.936 C -0.78 6.985 0.041 3.324 2.728 1.33 C 5.415 -0.664 9.157 -0.389 11.524 1.977 C 13.89 4.343 14.165 8.086 12.171 10.773 C 10.177 13.46 6.515 14.28 3.565 12.701 L 0.963 13.466 C 0.699 13.543 0.415 13.471 0.221 13.277 C 0.027 13.083 -0.046 12.798 0.032 12.535 Z" />
                  <path transform="translate(8.631 7.51)" d="M 6.739 0 C 9.043 0.125 11.124 1.419 12.256 3.431 C 13.387 5.442 13.412 7.893 12.322 9.927 L 13.088 12.53 C 13.165 12.793 13.092 13.077 12.898 13.271 C 12.704 13.465 12.42 13.538 12.157 13.461 L 9.557 12.693 C 7.819 13.622 5.762 13.746 3.925 13.033 C 2.088 12.319 0.654 10.838 0 8.979" />
                </template>
                <template v-else-if="c.icon === 'payroll'">
                  <path transform="translate(3 4.5)" d="M 0.75 15 C 0.336 15 0 14.664 0 14.25 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 17.25 0 C 17.664 0 18 0.336 18 0.75 L 18 14.25 C 18 14.664 17.664 15 17.25 15 Z" />
                  <path d="M 14.25 10.5 L 18 10.5 M 14.25 13.5 L 18 13.5" />
                  <path transform="translate(6.75 9)" d="M 0 2.25 C 0 1.007 1.007 0 2.25 0 C 3.493 0 4.5 1.007 4.5 2.25 C 4.5 3.493 3.493 4.5 2.25 4.5 C 1.007 4.5 0 3.493 0 2.25 Z" />
                  <path transform="translate(6 13.5)" d="M 0 2.25 C 0.333 0.956 1.602 0 3 0 C 4.398 0 5.668 0.955 6 2.25" />
                </template>
                <template v-else-if="c.icon === 'sso'">
                  <path transform="translate(3 2.25)" d="M 5.735 9.265 C 5.412 8.463 5.248 7.606 5.25 6.742 C 5.25 3.125 8.164 0.119 11.779 0.004 C 13.645 -0.058 15.454 0.655 16.775 1.976 C 18.096 3.296 18.811 5.105 18.75 6.971 C 18.631 10.586 15.625 13.5 12.008 13.5 C 11.144 13.502 10.287 13.338 9.485 13.015 L 9.485 13.015 L 8.25 14.25 L 6 14.25 L 6 16.5 L 3.75 16.5 L 3.75 18.75 L 0.75 18.75 C 0.336 18.75 0 18.414 0 18 L 0 15.31 C 0 15.112 0.079 14.921 0.219 14.781 Z" />
                  <circle class="is-fill" cx="16.875" cy="7.125" r="1.125" />
                </template>
                <template v-else>
                  <path transform="translate(2.25 3)" d="M 0 6 L 19.5 6 L 9.75 0 Z" />
                  <path d="M 5.25 9 L 5.25 16.5 M 9.75 9 L 9.75 16.5 M 14.25 9 L 14.25 16.5 M 18.75 9 L 18.75 16.5 M 3 16.5 L 21 16.5 M 1.5 19.5 L 22.5 19.5" />
                </template>
              </svg>
              <span>{{ c.label }}</span>
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-features {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 128px 40px 128px; /* top padding added (template has 0, so it butted against the pinned scene) */
  box-sizing: border-box;
}
.mx-features__container {
  width: 100%;
  max-width: 1200px;
}

/* ---------- header ---------- */
.mx-features__header {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 760px;
  padding-bottom: 64px;
}

/* template text styles for H2/H3 carry these Inter features */
.mx-features__title,
.mx-feat-card .mx-h3 {
  font-feature-settings: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on;
}

/* ---------- bento ---------- */
.mx-bento {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-rows: 310px;
  gap: 16px;
}
.mx-feat-card--receipts {
  grid-column: span 2;
}

.mx-feat-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  min-width: 0;
  padding: 32px;
  box-sizing: border-box;
  overflow: clip;
  border-radius: 18px;
  background: var(--mx-white);
  box-shadow: 0 1px 2px 0 rgba(52, 40, 10, 0.05), 0 8px 24px -12px rgba(52, 40, 10, 0.1);
}
.mx-feat-card::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--mx-line);
  border-radius: inherit;
  pointer-events: none;
}
.mx-feat-card--books {
  background: var(--mx-dark);
  box-shadow: none;
}
.mx-feat-card--books::after {
  display: none;
}

.mx-feat-card__text {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}
.mx-feat-card__copy {
  margin: 0;
  max-width: 380px;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.55;
  letter-spacing: 0;
  color: var(--mx-body);
}
.mx-feat-card--books .mx-h3 {
  color: var(--mx-white);
}
.mx-feat-card--books .mx-feat-card__copy {
  color: rgba(241, 234, 246, 0.72);
}

/* ---------- account cards ---------- */
.mx-feat-accts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  width: 100%;
}
.mx-feat-acct {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  padding: 12px 12px 10px;
  border-radius: 14px;
  background: var(--mx-white);
  box-shadow: inset 0 0 0 1px rgba(20, 18, 23, 0.1), 0 2px 6px rgba(20, 18, 23, 0.04);
  transition: transform 0.5s var(--mx-ease), box-shadow 0.5s var(--mx-ease);
}
.mx-feat-acct.is-active {
  transform: translateY(-6px);
  box-shadow: inset 0 0 0 1.5px var(--mx-brand-a30), 0 18px 30px -18px rgba(84, 42, 116, 0.55);
}
.mx-feat-acct__top { display: flex; align-items: center; gap: 8px; min-width: 0; }
.mx-feat-acct__flag {
  flex: none;
  width: 28px;
  height: 28px;
  overflow: hidden;
  border-radius: 999px;
  box-shadow: 0 0 0 1px rgba(20, 18, 23, 0.12);
}
.mx-feat-acct__flag svg { display: block; width: 100%; height: 100%; }
.mx-feat-acct__id { display: flex; flex-direction: column; min-width: 0; line-height: 1.15; }
.mx-feat-acct__id b { font-size: 13px; font-weight: 700; letter-spacing: -0.01em; color: var(--mx-ink); }
.mx-feat-acct__id small {
  overflow: hidden;
  font-size: 11px;
  color: var(--mx-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.mx-feat-acct__bal {
  margin: 0;
  overflow: hidden;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-feature-settings: 'tnum' on;
  color: var(--mx-ink);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.mx-feat-acct__tx {
  display: flex;
  align-items: center;
  gap: 4px;
  margin: 0;
  padding-top: 8px;
  border-top: 1px dashed var(--mx-line-strong);
  overflow: hidden;
  font-size: 11.5px;
  font-weight: 600;
  font-feature-settings: 'tnum' on;
  white-space: nowrap;
}
.mx-feat-acct__tx svg { flex: none; width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.mx-feat-acct__tx.is-in { color: #1d8a4e; }
.mx-feat-acct__tx.is-out { color: var(--mx-body); }
.mx-feat-acct__pill {
  position: absolute;
  top: -10px;
  right: 10px;
  display: flex;
  align-items: center;
  gap: 5px;
  height: 20px;
  padding: 0 8px;
  border-radius: 999px;
  background: var(--mx-brand);
  color: #fff;
  font-size: 10.5px;
  font-weight: 600;
  opacity: 0;
  transform: translateY(4px) scale(0.9);
  transition: opacity 0.3s, transform 0.4s cubic-bezier(0.34, 1.6, 0.5, 1);
}
.mx-feat-acct__pill i { width: 5px; height: 5px; border-radius: 999px; background: var(--mx-accent); }
.mx-feat-acct.is-active .mx-feat-acct__pill { opacity: 1; transform: none; }

/* ---------- mini list (bill pay, reimbursements) ---------- */
.mx-feat-list {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 4px 14px;
  box-sizing: border-box;
  border-radius: 12px;
  background: var(--mx-offwhite);
  box-shadow: inset 0 0 0 1px var(--mx-line);
}
.mx-feat-list__row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
}
.mx-feat-list__row + .mx-feat-list__row::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--mx-line);
}
.mx-feat-list__logo,
.mx-feat-list__avatar {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
}
.mx-feat-list__logo {
  border-radius: 8px;
  background: var(--mx-surface);
  color: var(--mx-body);
}
.mx-feat-list__logo svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.mx-feat-list__avatar {
  border-radius: 999px;
  overflow: clip;
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
}
.mx-feat-list__avatar--amber {
  background: var(--mx-amber-soft);
  color: var(--mx-brown);
}
.mx-feat-list__avatar--red {
  background: var(--mx-red-soft);
  color: var(--mx-red-deep);
}
.mx-feat-list__name {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.mx-feat-list__name b {
  font-size: 13px;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.012em;
  color: var(--mx-ink);
}
.mx-feat-list__name small {
  font-size: 11.5px;
  font-weight: 400;
  line-height: 1.3;
  letter-spacing: -0.012em;
  color: var(--mx-muted);
}
.mx-feat-list__amount {
  flex: none;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.012em;
  font-feature-settings: 'tnum' on;
  white-space: nowrap;
  color: var(--mx-ink);
}

/* ---------- budgets ---------- */
.mx-feat-bars {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}
.mx-feat-bar {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mx-feat-bar__label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
  font-weight: 400;
  letter-spacing: -0.012em;
  white-space: nowrap;
}
.mx-feat-bar__label span {
  line-height: 1.3;
  color: var(--mx-ink);
}
.mx-feat-bar__label b {
  font-weight: 400;
  line-height: 1.2;
  font-feature-settings: 'tnum' on;
  color: var(--mx-body);
}
.mx-feat-bar__track {
  display: flex;
  align-items: center;
  height: 6px;
  border-radius: 3px;
  overflow: clip;
  background: var(--mx-surface);
}
.mx-feat-bar__track i {
  display: block;
  height: 100%;
  border-radius: 3px;
  background: var(--mx-brand);
}
.mx-feat-bar__track i.is-warn {
  background: var(--mx-gold);
}

/* ---------- books chips ---------- */
.mx-feat-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
}
.mx-feat-chip {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  box-sizing: border-box;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.14);
  font-size: 13px;
  font-weight: 400;
  line-height: 1.3;
  letter-spacing: -0.012em;
  white-space: nowrap;
  color: var(--mx-brand-tint);
}
.mx-feat-chip svg {
  flex: none;
  width: 15px;
  height: 15px;
  fill: none;
  stroke: var(--mx-accent);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.mx-feat-chip svg .is-fill {
  fill: var(--mx-accent);
  stroke: none;
}

/* ---------- tablet 810-1199 ---------- */
@media (max-width: 1199.98px) {
  .mx-features {
    padding: 104px 32px 104px;
  }
  .mx-features__header {
    max-width: none;
  }
  .mx-bento {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: 1fr;
  }
  .mx-feat-card--books {
    grid-column: span 2;
  }
  .mx-feat-card {
    justify-content: flex-start;
    gap: 28px;
  }
}

/* ---------- phone <= 809 ---------- */
@media (prefers-reduced-motion: reduce) {
  .mx-feat-acct,
  .mx-feat-acct__pill { transition: none; }
}

@media (max-width: 809.98px) {
  .mx-features {
    padding: 72px 20px 72px;
  }
  .mx-features__header {
    gap: 16px;
    padding-bottom: 40px;
  }
  .mx-bento {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .mx-feat-card {
    width: 100%;
    padding: 24px;
  }
  .mx-feat-accts { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 16px; }
}
</style>
