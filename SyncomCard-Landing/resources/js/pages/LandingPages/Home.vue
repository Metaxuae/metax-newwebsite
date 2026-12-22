<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import SyncomLogo from '@/components/landing/SyncomLogo.vue'
import { navigate } from './nav'

const activeStep = ref(0)
const activeFaq = ref(0)
const activeDashboardTab = ref('Overview')

const dashboardTabs = ['Overview', 'Payments', 'Checkout', 'Settlements', 'Reports']
const dashboardViews = {
  Overview: {
    title: 'Good morning',
    subtitle: 'Here is a sample view of your payment activity.',
    totalLabel: 'Volume processed',
    total: '$24,680',
    pendingLabel: 'Payments today',
    pending: '1,284',
    cardsLabel: 'Success rate',
    cards: '98.4%',
    chart: 'Payment activity',
  },
  Payments: {
    title: 'Payments',
    subtitle: 'A clear view of incoming transactions.',
    totalLabel: 'Payment volume',
    total: '$24,680',
    pendingLabel: 'Payments today',
    pending: '1,284',
    cardsLabel: 'Successful',
    cards: '98.4%',
    chart: 'Recent payments',
  },
  Checkout: {
    title: 'Checkout',
    subtitle: 'See the payment experience your customers use.',
    totalLabel: 'Checkout volume',
    total: '$18,240',
    pendingLabel: 'Completed',
    pending: '932',
    cardsLabel: 'Payment methods',
    cards: '3',
    chart: 'Checkout activity',
  },
  Settlements: {
    title: 'Settlements',
    subtitle: 'Follow payment movement through your account.',
    totalLabel: 'Ready to settle',
    total: '$8,420',
    pendingLabel: 'In progress',
    pending: '2 batches',
    cardsLabel: 'This month',
    cards: '24',
    chart: 'Settlement activity',
  },
  Reports: {
    title: 'Reports',
    subtitle: 'A simple overview of payment performance.',
    totalLabel: 'Volume this month',
    total: '$24,680',
    pendingLabel: 'Transactions',
    pending: '1,284',
    cardsLabel: 'Success rate',
    cards: '98.4%',
    chart: 'Volume by day',
  },
}

 const sectionRef = ref(null);
const imageScale = ref(0.85);
 const problemSectionRef = ref(null);
 const problemStatements = [
   'Finance teams lose 14 hours a month to receipts, reminders and spreadsheets.',
   'Tessel moves the rules to the moment of purchase, so every swipe is already a yes or a no.',
   'What is left is a two-day close and a team that gets on with its work.',
 ];
 const problemScrollProgress = ref(problemStatements.map(() => 0));

const updateScrollEffects = () => {
    const windowHeight = window.innerHeight;

    if (sectionRef.value) {
        const rect = sectionRef.value.getBoundingClientRect();
        const progress =
            (windowHeight - rect.top) /
            (windowHeight + rect.height);

        const clampedProgress = Math.max(0, Math.min(1, progress));

        imageScale.value = 0.85 + clampedProgress * 0.25;
    }

    if (problemSectionRef.value) {
        problemScrollProgress.value = Array.from(
            problemSectionRef.value.querySelectorAll('.problem-headline'),
            (headline) => {
                const { top } = headline.getBoundingClientRect();
                const progress = (windowHeight * 0.85 - top) / (windowHeight * 0.75);
                const clampedProgress = Math.max(0, Math.min(1, progress));

                return clampedProgress ** 1.5;
            }
        );
    }
};

onMounted(() => {
    window.addEventListener('scroll', updateScrollEffects, {
        passive: true
    });

    updateScrollEffects();
});

onUnmounted(() => {
    window.removeEventListener('scroll', updateScrollEffects);
});

const steps = [
  {
    number: '01',
    title: 'Issue: Create a card in seconds',
    description: 'Set up a card for a project or teammate, then choose its owner, spending limit and merchant rules.',
    formTitle: 'New virtual card',
    status: 'Draft',
    cardName: 'Meta ads, Q4',
    owner: 'Dana Okafor',
    initials: 'DO',
    limit: '$8,000',
    period: 'monthly',
    controlsLabel: 'Allowed merchants',
    merchants: ['Advertising', 'Software'],
    optionalMerchants: ['Travel'],
    action: 'Issue virtual card',
  },
  {
    number: '02',
    title: 'Spend: Receipts that find themselves',
    description: 'Keep card activity and merchant details together so team spending is easier to monitor.',
    formTitle: 'Spend controls',
    status: 'Active',
    cardName: 'Team operating spend',
    owner: 'Asha Khan',
    initials: 'AK',
    limit: '$5,000',
    period: 'monthly',
    controlsLabel: 'Purchase categories',
    merchants: ['Software', 'Travel', 'Supplies'],
    action: 'Review spend',
  },
  {
    number: '03',
    title: 'Approve: Review card requests',
    description: 'Give reviewers the context they need to make timely decisions about team card requests.',
    formTitle: 'Card request',
    status: 'In review',
    cardName: 'Design software',
    owner: 'Asha Khan',
    initials: 'AK',
    limit: '$1,200',
    period: 'one-time',
    controlsLabel: 'Request details',
    merchants: ['Software', 'Pending review'],
    action: 'Review request',
  },
  {
    number: '04',
    title: 'Close: Reconcile with clarity',
    description: 'Bring card transactions and receipt details together to support a smoother month-end close.',
    formTitle: 'Month-end summary',
    status: 'Ready',
    cardName: 'May card activity',
    owner: 'Finance team',
    initials: 'FT',
    limit: '$18,420',
    period: 'this month',
    controlsLabel: 'Close checklist',
    merchants: ['Transactions', 'Receipts', 'Review'],
    action: 'View close summary',
  },
]

const receipts = [
  { name: 'Northwind Print', amount: '$1,240.00' },
  { name: 'Skyline Hosting', amount: '$3,920.00' },
  { name: 'Harbor Kitchen', amount: '$186.40', waiting: true }
]

const bills = [
  { icon: 'power', name: 'Brightline Power', date: 'Pays Oct 14', amount: '$1,420' },
  { icon: 'office', name: 'Parkside Offices', date: 'Pays Oct 12', amount: '$9,800' }
]

const faqs = [
  {
    question: 'Is Syncom Card a bank?',
    answer:
      'No. Syncom Card is a payment-processing service, not a bank. Card issuance and fund handling depend on the providers and terms for your account. Contact our team about applicable protections.',
  },
  {
    question: 'How fast can we start spending?',
    answer:
      'Once account verification is complete, eligible team members can receive cards from the dashboard. Setup timing depends on your account and requirements.',
  },
  {
    question: 'Do you run a credit check or ask for a personal guarantee?',
    answer:
      'Requirements depend on the product and your business. Contact our team to confirm whether a credit check or personal guarantee applies to your account.',
  },
  {
    question: 'Which accounting tools do you sync with?',
    answer:
      'Accounting integrations vary by account setup. Our team can confirm which tools are supported for your business.',
  },
  {
    question: 'What happens if a card is lost or stolen?',
    answer:
      'Freeze the card from your dashboard as soon as possible, then contact our team for help with next steps or a replacement.',
  },
]

</script>

<template>
  <main class="product-main">
    <section class="hero">
      <div class="hero-glow" data-framer-name="Wash Lime" style="will-change: transform;opacity: 1;transform: none;"></div>
      <a class="announcement" href="#how-it-works">
        <span>PAYMENTS</span>
        Card processing for your businesses
        <span class="announcement-arrow" aria-hidden="true">↗</span>
      </a>
      <h1>Every shilling, <span>approved</span><br />before it is spent.</h1>
      <p class="hero-copy">
        Explore card payment processing for your online business, with a clear view of checkout activity and the tools around it.
      </p>
      <div class="hero-actions">
        <a class="button button-primary" href="#features">Open an account
          <span class="button-arrow" aria-hidden="true">
            <svg class="button-arrow-icon" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
        <a class="button button-light" href="#how-it-works">
          <span class="play-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="1.8"/>
              <path d="M10 8.5L15 12L10 15.5V8.5Z" fill="currentColor"/>
            </svg>
          </span> Take the tour</a>
      </div>
      <div class="trust-row">
        <div class="avatar-stack payment-mark-stack" aria-hidden="true"><span>DO</span><span>MD</span><span>PR</span><span>JL</span></div>
        <p>Used by finance teams at 2,400 startups</p>
      </div>

      <!-- <div class="dashboard-wrap" aria-label="Preview of the Syncom Card payment dashboard">
        <div class="dashboard-window">
          <aside class="dashboard-sidebar">
            <div class="dash-brand"><SyncomLogo icon-only /> Syncom</div>
            <p class="dash-section-label">PAYMENTS</p>
            <button
              v-for="(tab, index) in dashboardTabs"
              :key="tab"
              class="dash-nav-item"
              :class="{ selected: activeDashboardTab === tab }"
              type="button"
              :aria-pressed="activeDashboardTab === tab"
              @click="activeDashboardTab = tab"
            >
              <span>{{ ['▦', '▤', '▣', '♧', '◷'][index] }}</span>{{ tab }}
              <b v-if="tab === 'Payments'">8</b>
            </button>
            <div class="dash-spacer"></div>
            <div class="dash-profile"><span class="profile-avatar">SC</span><span><b>Sample merchant</b><small>Demo account</small></span><span class="profile-menu">···</span></div>
          </aside>
          <div class="dashboard-content">
            <div class="dash-topbar"><span>DASHBOARD DATA</span><div><span class="dash-search">⌕ &nbsp; Search transactions</span><span class="dash-notification">♧</span><span class="profile-avatar mini-avatar">SC</span></div></div>
            <div class="dash-heading"><div><p>{{ activeDashboardTab.toUpperCase() }} · SAMPLE VIEW</p><h2>{{ dashboardViews[activeDashboardTab].title }} <span>✦</span></h2><small>{{ dashboardViews[activeDashboardTab].subtitle }}</small></div><button type="button" class="dash-add" @click="navigate('/contact')">＋ &nbsp; Connect</button></div>
            <div class="metric-grid">
              <article class="metric-card"><div class="metric-top"><span>{{ dashboardViews[activeDashboardTab].totalLabel }}</span><span class="metric-icon green-icon">↗</span></div><strong>{{ dashboardViews[activeDashboardTab].total }}<span v-if="activeDashboardTab === 'Overview'">.00</span></strong><small><b>Sample</b> <span>illustrative volume</span></small><div class="sparkline green-spark"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></article>
              <article class="metric-card"><div class="metric-top"><span>{{ dashboardViews[activeDashboardTab].pendingLabel }}</span><span class="metric-icon orange-icon">◷</span></div><strong>{{ dashboardViews[activeDashboardTab].pending }}</strong><small><b class="orange-text">Sample</b><span> illustrative activity</span></small><div class="pending-dots"><i></i><i></i><i></i><i></i><i></i><i></i></div></article>
              <article class="metric-card"><div class="metric-top"><span>{{ dashboardViews[activeDashboardTab].cardsLabel }}</span><span class="metric-icon violet-icon">▣</span></div><strong>{{ dashboardViews[activeDashboardTab].cards }}</strong><small><b class="violet-text">Sample</b><span> illustrative status</span></small><div class="card-pills"><i></i><i></i><i></i><i></i></div></article>
            </div>
            <div class="dash-lower">
              <article class="payment-chart">
                <div class="chart-heading"><div><h3>{{ dashboardViews[activeDashboardTab].chart }}</h3><p>Illustrative payment activity</p></div><span>Sample view⌄</span></div>
                <div class="chart-total">$24,680 <small>volume</small></div>
                <div class="chart-area"><div class="chart-grid"><i></i><i></i><i></i><i></i></div><svg viewBox="0 0 600 130" preserveAspectRatio="none" aria-label="Illustrative payment activity chart"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#14845e" stop-opacity=".2" /><stop offset="1" stop-color="#14845e" stop-opacity="0" /></linearGradient></defs><path class="chart-fill" d="M0 105 C40 92 44 100 82 73 S130 90 170 63 S218 78 252 54 S297 72 334 48 S370 64 411 37 S463 50 498 29 S552 35 600 12 V130 H0 Z" /><path class="chart-line" d="M0 105 C40 92 44 100 82 73 S130 90 170 63 S218 78 252 54 S297 72 334 48 S370 64 411 37 S463 50 498 29 S552 35 600 12" /></svg><div class="chart-months"><span>DAY 01</span><span>DAY 05</span><span>DAY 10</span><span>DAY 14</span><span>DAY 18</span><span>DAY 24</span></div></div>
              </article>
              <article class="activity-card">
                <div class="activity-title"><div><h3>Recent payments</h3><p>Transaction activity</p></div><span>•••</span></div>
                <div class="activity-row"><span class="activity-logo violet-logo">W</span><span class="activity-description"><b>Web checkout</b><small>Card payment · Today</small></span><strong>+$840.00</strong></div>
                <div class="activity-row"><span class="activity-logo blue-logo">S</span><span class="activity-description"><b>Subscription</b><small>Card payment · Today</small></span><strong>+$128.00</strong></div>
                <div class="activity-row"><span class="activity-logo amber-logo">O</span><span class="activity-description"><b>Online order</b><small>Card payment · Recent</small></span><strong>+$64.00</strong></div>
              </article>
            </div>
          </div>
        </div>
        <div class="dashboard-caption"><span class="caption-dot"></span> View of payment activity <span>●●●</span></div>
      </div> -->
      <div class="dashboard-wrap">
        <div class="dashboard-window real-dashboard">
          <img
            src="/client-dashboard.png"
            alt="Syncom Card client dashboard preview"
            class="real-dashboard-image"
          />
        </div>

        <div class="dashboard-caption">
          <span class="caption-dot"></span>
          View of payment activity
          <span>●●●</span>
        </div>
      </div>
    </section>

    <section class="logo-strip section-wrap" aria-label="Business types Syncom Card is designed for">
      <p>Finance teams at fast-moving startups run on Syncom</p>
      <div class="partner-logos">
        <div class="partner-logo-track">
          <div class="partner-logo-group">
            <span><span class="brand-symbol">✳</span>DuskField</span>
            <span> <span class="brand-symbol">◈</span>Kelpwire</span>
            <span><span class="brand-symbol">▥</span>Halden Labs</span>
            <span> <span class="brand-symbol">◒</span>Oakmere</span>
            <span><span class="brand-symbol">✣</span> Pinewick</span>
            <span><span class="brand-symbol">✧</span> Brightloom</span>
          </div>
          <div class="partner-logo-group" aria-hidden="true">
            <span><span class="brand-symbol">✳</span>DuskField</span>
            <span> <span class="brand-symbol">◈</span>Kelpwire</span>
            <span><span class="brand-symbol">▥</span>Halden Labs</span>
            <span> <span class="brand-symbol">◒</span>Oakmere</span>
            <span><span class="brand-symbol">✣</span> Pinewick</span>
            <span><span class="brand-symbol">✧</span> Brightloom</span>
          </div>
        </div>
      </div>
    </section>

     <!-- image zoom in or out -->
    <section ref="sectionRef" class="team-section">

      <div class="team-content">
          <p class="team-label">BUILT FOR REAL TEAMS</p>
          <h2> Less chasing. More building.</h2>
      </div>

      <div class="team-image-wrapper">
        <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=85"
            alt="Team working together"
            class="team-image"
            :style="{ transform: `scale(${imageScale})` }"
        />
      </div>

    </section>

    <section ref="problemSectionRef" class="problem-section" aria-labelledby="problem-headline">
      <div class="problem-section-inner">
        <p class="problem-section-label">THE PROBLEM WITH SPEND</p>
        <h2
          v-for="(statement, index) in problemStatements"
          :id="index === 0 ? 'problem-headline' : `problem-headline-${index + 1}`"
          :key="statement"
          class="problem-headline"
          :style="{ '--problem-scroll-progress': `${problemScrollProgress[index] * 100}%` }"
        >{{ statement }}</h2>
      </div>
    </section>

    <section id="how-it-works" class="section-wrap steps-section">
      <div class="steps-heading">
        <p class="eyebrow">HOW IT WORKS</p>
        <h2>From first card to <span>closed books</span> in <br /> four steps.</h2>
        <p style="font-size: 16px;">Click through each step to see what your team sees. Nothing here is a screenshot.</p>
      </div>
      <div class="steps-layout">
        <div class="step-list" role="tablist" aria-label="How Syncom Card processing works">
          <button v-for="(step, index) in steps" :key="step.number" class="step-item" :class="{ active: activeStep === index }" type="button" role="tab" :aria-selected="activeStep === index" @click="activeStep = index">
            <span class="step-number">{{ step.number }}</span><span class="step-copy"><b>{{ step.title }}</b><small>{{ step.description }}</small></span><span class="step-plus">{{ activeStep === index ? '−' : '+' }}</span>
          </button>
        </div>
        <div class="step-demo" role="tabpanel" :aria-label="steps[activeStep].formTitle">
          <div class="card-setup">
            <div class="card-setup-heading">
              <h3>{{ steps[activeStep].formTitle }}</h3>
              <span class="card-setup-status"><i></i>{{ steps[activeStep].status }}</span>
            </div>
            <div class="setup-field">
              <span>Card name</span>
              <div class="setup-field-value">{{ steps[activeStep].cardName }}</div>
            </div>
            <div class="setup-field-row">
              <div class="setup-field">
                <span>Owner</span>
                <div class="setup-field-value"><i class="setup-owner">{{ steps[activeStep].initials }}</i>{{ steps[activeStep].owner }}</div>
              </div>
              <div class="setup-field">
                <span>Limit</span>
                <div class="setup-field-value"><b>{{ steps[activeStep].limit }}</b><small>{{ steps[activeStep].period }}</small></div>
              </div>
            </div>
            <div class="setup-merchants">
              <span>{{ steps[activeStep].controlsLabel }}</span>
              <div>
                <span v-for="merchant in steps[activeStep].merchants" :key="merchant"><i>✓</i>{{ merchant }}</span>
                <span v-for="merchant in steps[activeStep].optionalMerchants || []" :key="merchant" class="merchant-optional"><i>+</i>{{ merchant }}</span>
              </div>
            </div>
            <div class="setup-submit"><span class="setup-submit-icon" aria-hidden="true"></span>{{ steps[activeStep].action }}</div>
          </div>
          <div class="issued-card" aria-hidden="true">
            <div class="issued-card-top"><span><SyncomLogo icon-only />Syncom</span><i>◇</i></div>
            <div class="issued-card-chip"></div>
            <div class="issued-card-bottom">
              <span>CARDHOLDER<br /><b>{{ steps[activeStep].owner }}</b></span>
              <strong>•••• &nbsp; 4417</strong>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-wrap feature-section corporate-feature">
      <div class="feature-copy corporate-copy">
        <p class="eyebrow">CORPORATE CARDS</p>
        <h2>Cards that know the<br />rules before the swipe.</h2>
        <p>Issue unlimited virtual cards and ship physical ones in two days. Every card carries its own limit, its own merchants and its own off switch.</p>
        <ul class="corporate-benefits">
          <li>
            <span class="corporate-benefit-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3" /><circle cx="12" cy="14" r=".7" /></svg>
            </span>
            <span><b>Freeze in one tap</b><small>Lost a card or spotted something odd? Declines start instantly, and nothing else is affected.</small></span>
          </li>
          <li>
            <span class="corporate-benefit-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M4 7h8m4 0h4M4 17h3m4 0h9M4 12h2m4 0h10" /><circle cx="14" cy="7" r="2" /><circle cx="9" cy="12" r="2" /><circle cx="9" cy="17" r="2" /></svg>
            </span>
            <span><b>Limits per card, per person</b><small>Raise a limit for a launch week and drop it back after, with a full audit trail.</small></span>
          </li>
          <li>
            <span class="corporate-benefit-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><ellipse cx="9" cy="7" rx="6" ry="3" /><path d="M3 7v4c0 1.7 2.7 3 6 3M15 7v2M3 11v4c0 1.7 2.7 3 6 3M15 11v2" /><ellipse cx="15" cy="12" rx="6" ry="3" /><path d="M9 12v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4" /></svg>
            </span>
            <span><b>1.5% back on everything</b><small>Cashback lands monthly, with no category caps and no points to track.</small></span>
          </li>
        </ul>
      </div>
      <div class="feature-art cards-art" role="group" aria-label="Illustrative Syncom corporate card controls">
        <div class="corporate-card-summary">
          <div><h3>Meta ads</h3><span>Virtual · 4417</span></div>
          <span class="corporate-card-status"><i></i>Active</span>
        </div>
        <div class="feature-issued-card">
          <div class="feature-issued-card-top">
            <span><SyncomLogo icon-only /><b>Syncom</b></span>
            <i>◇</i>
          </div>
          <span class="feature-issued-card-chip"></span>
          <div class="feature-issued-card-bottom">
            <span>CARDHOLDER<br /><b>Dana Okafor</b></span>
            <strong>•••• &nbsp; 4417</strong>
          </div>
        </div>
        <div class="feature-card-colors">
          <span>Card color</span>
          <div role="img" aria-label="Available colors: green, black, cream, and blue">
            <i class="selected"></i><i class="swatch-black"></i><i class="swatch-cream"></i><i class="swatch-blue"></i>
          </div>
        </div>
        <div class="feature-card-controls">
          <div class="feature-card-setting">
            <span><b>Freeze card</b><small>Declines every new charge</small></span>
            <i class="is-off" aria-hidden="true"></i>
          </div>
          <div class="feature-card-setting">
            <span><b>Online payments</b><small>Allow card-not-present</small></span>
            <i aria-hidden="true"></i>
          </div>
          <div class="feature-card-setting">
            <span><b>Monthly limit</b><small>$6,560 spent so far</small></span>
            <div class="feature-card-limit-actions" aria-hidden="true">
              <i>−</i><b>$8,000</b><i>+</i>
            </div>
          </div>
          <div class="feature-card-progress" role="img" aria-label="Monthly limit progress: 6,560 of 8,000 spent"><span></span></div>
        </div>
      </div>
    </section>

    <section class="section-wrap feature-section corporate-feature checkout-feature">
      <div class="feature-copy corporate-copy checkout-copy">
        <p class="eyebrow">01 / CARDS</p>
        <h2>Every card carries its<br />own rules.</h2>
        <p>Limits, merchants and an off switch per card. Freeze <br />one in a tap, issue ten in a minute.</p>
        <ul class="check-list">
          <li><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" /><path d="m8 12.2 2.6 2.6L16.5 9" /></svg></span> Virtual and physical cards</li>
          <li><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" /><path d="m8 12.2 2.6 2.6L16.5 9" /></svg></span> Per-card limits and merchant rules</li>
          <li><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" /><path d="m8 12.2 2.6 2.6L16.5 9" /></svg></span> 1.5% back on everything</li>
        </ul>
      </div>
      <div class="feature-art checkout-art" role="group" aria-label="Illustrative Syncom checkout integration preview">
        <div class="checkout-background-card" aria-hidden="true">
          <div class="checkout-card-top"><span><SyncomLogo icon-only /><b>Syncom</b></span><i>◇</i></div>
          <span class="checkout-card-chip"></span>
          <div class="checkout-card-bottom"><span>CARDHOLDER<br /><b>Dana Okafor</b></span><strong>•••• &nbsp; 4417</strong></div>
        </div>
        <div class="checkout-settings-panel">
          <div class="checkout-settings-header">
            <span><b>Meta ads · 4417</b></span>
            <i><span></span>Active</i>
          </div>
          <div class="checkout-mini-card">
            <div class="checkout-mini-card-top"><span><SyncomLogo icon-only /><b>Syncom</b></span><i>◇</i></div>
            <span class="checkout-mini-chip"></span>
            <div class="checkout-mini-card-bottom"><span>CARDHOLDER<br /><b>Dana Okafor</b></span><strong>•••• &nbsp; 4417</strong></div>
          </div>
          <div class="checkout-setting-row"><span><b>Freeze card</b><small>Declines new charges</small></span><i class="checkout-toggle is-off"></i></div>
          <div class="checkout-setting-row"><span><b>Online payments</b></span><i class="checkout-toggle"></i></div>
          <div class="checkout-setting-row"><span><b>International</b></span><i class="checkout-toggle is-off"></i></div>
          <div class="checkout-settings-footer">
            <span><span>Spent this month</span><b>$6,560 / $8,000</b></span>
            <div class="checkout-settings-progress"><span></span></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-wrap approvals-section">
      <div class="approvals-copy">
        <p class="eyebrow">02 / APPROVALS</p>
        <h2>A yes or no from<br />where you already<br />are.</h2>
        <p>Requests land in chat with the policy check attached. Approve anything over the limit in ten seconds.</p>
        <ul class="check-list">
          <li><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" /><path d="m8 12.2 2.6 2.6L16.5 9" /></svg></span> Approve from chat or the app</li>
          <li><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" /><path d="m8 12.2 2.6 2.6L16.5 9" /></svg></span> Policies decide the easy ones</li>
          <li><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" /><path d="m8 12.2 2.6 2.6L16.5 9" /></svg></span> Full audit trail, always</li>
        </ul>
      </div>
      <div class="approvals-visual" role="group" aria-label="Illustrative travel expense approval request">
        <div class="approval-request">
          <div class="approval-avatar">MD</div>
          <div class="approval-request-copy">
            <b>Flight to Lisbon, Web Summit</b>
            <span>Requested by Marc Delgado, Growth · 2 hours ago</span>
          </div>
          <div class="approval-request-amount">
            <b>$2,408.00</b>
            <span><i></i>Needs approval</span>
          </div>
          <div class="approval-request-details">
            <span><b>CARD</b>Travel, team · 9032</span>
            <span><b>CATEGORY</b>Travel</span>
            <span><b>MERCHANT</b>Atlas Air</span>
            <span><b>BUDGET LEFT</b>$6,210</span>
          </div>
        </div>
        <div class="approval-info-grid">
          <div class="approval-policy-card">
            <div class="approval-card-heading"><b>Policy checks</b><span>3 of 4 passed</span></div>
            <div class="approval-policy-row"><i class="approval-check">✓</i><span>Within travel budget</span><small>$6.2k left</small></div>
            <div class="approval-policy-row"><i class="approval-check">✓</i><span>Receipt attached</span><small>itinerary.pdf</small></div>
            <div class="approval-policy-row"><i class="approval-check">✓</i><span>Under $5,000 single cap</span><small>$2,408</small></div>
            <div class="approval-policy-row"><i class="approval-warning">!</i><span>Booked 14+ days ahead</span><small>9 days</small></div>
          </div>
          <div class="approval-chain-card">
            <b>Approval chain</b>
            <div class="approval-chain-step"><i class="approval-check">✓</i><span>Marc Delgado</span><small>Submitted</small></div>
            <div class="approval-chain-step"><i class="approval-check">✓</i><span>Dana Okafor</span><small>Manager, ok</small></div>
            <div class="approval-chain-step"><i class="approval-pending">⌛</i><span>You, Finance</span><small>Waiting</small></div>
          </div>
        </div>
        <div class="approval-comment">
          <span class="approval-avatar">MD</span>
          <p><b>Marc:</b> Meeting three enterprise leads at the summit. Booked the refundable fare, so we can cancel at no cost if plans change.</p>
        </div>
        <div class="approval-actions">
          <button type="button" class="approval-approve"><span>✓</span>Approve $2,408</button>
          <button type="button" class="approval-decline"><span>×</span>Decline</button>
          <button type="button" class="approval-question"><span>◯</span>Ask a question</button>
        </div>
        <div class="approval-auto"><span>ϟ</span>Under $2,500: auto-approved</div>
      </div>
    </section>

    <section class="section-wrap reports-section">
      <div class="reports-copy">
        <p class="eyebrow">03 / REPORTS</p>
        <h2>Books that close<br /><span>before you ask.</span></h2>
        <p>Every swipe is coded, matched and synced, so month-end is a review instead of a project.</p>
        <ul class="check-list">
          <li><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" /><path d="m8 12.2 2.6 2.6L16.5 9" /></svg></span> Receipts matched automatically</li>
          <li><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" /><path d="m8 12.2 2.6 2.6L16.5 9" /></svg></span> Two-way sync with your ledger</li>
          <li><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" /><path d="m8 12.2 2.6 2.6L16.5 9" /></svg></span> Export a CSV for the rest</li>
        </ul>
      </div>
      <div class="reports-visual" aria-label="Illustrative Syncom Card payment activity report">
        <span class="report-match-badge">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v13l-3-1.8-3 1.8-3-1.8-3 1.8-4-1.8z" /><path d="M8 9h8M8 12.5h8" /></svg>
          94% matched
        </span>
        <div class="report-spend-card">
          <div class="report-spend-heading">
            <h3>Spend by category</h3>
            <span><i></i>Synced</span>
          </div>
          <div class="report-category"><div><span>Advertising</span><b>$31,200</b></div><i><span></span></i></div>
          <div class="report-category"><div><span>Software</span><b>$24,860</b></div><i><span></span></i></div>
          <div class="report-category"><div><span>Travel</span><b>$16,740</b></div><i><span></span></i></div>
          <div class="report-category"><div><span>Team</span><b>$12,310</b></div><i><span></span></i></div>
          <div class="report-close-note">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" /><path d="m8 12.2 2.6 2.6L16.5 9" /></svg>
            <span>October books closed in 2 days</span>
          </div>
        </div>
        <div class="report-stats">
          <div><span>MATCHED</span><b>94%</b></div>
          <div><span>OPEN ITEMS</span><b>3</b></div>
          <div><span>SYNCED ROWS</span><b>1,284</b></div>
        </div>
      </div>
    </section>

    <section id="features" class="section-wrap workflows-section">
      <div class="workflows-heading">
        <h2>The swipe, the receipt, the bill and<br />the ledger. Handled.</h2>
      </div>
      <div class="workflow-grid workflow-feature-grid">
    <article class="workflow-feature-card receipt-feature-card">
      <h2>Receipts capture themselves</h2>
      <p>Snap a photo, forward an email or let the card match it. Tessel reads the line items and attaches them to the right transaction.</p>

      <div class="receipts">
        <div v-for="item in receipts" :key="item.name" class="receipt">
          <span :class="['status', item.waiting ? 'waiting' : '']">
            ● {{ item.waiting ? 'Waiting' : 'Matched' }}
          </span>
          <div class="lines"></div>
          <b>{{ item.name }}</b>
          <small>{{ item.amount }}</small>
        </div>
      </div>
    </article>

    <article class="workflow-feature-card bill-feature-card">
      <h2>Bill pay without the inbox</h2>
      <p>Forward invoices to a private address. Tessel reads them, codes them and pays on the due date.</p>

      <div class="bill-list">
        <div v-for="bill in bills" :key="bill.name" class="bill">
        <span class="bill-icon" aria-hidden="true">
          <svg v-if="bill.icon === 'power'" viewBox="0 0 24 24"><path d="M13.5 2.5 5.5 13h5.8l-.8 8.5 8-11h-5.8l.8-8Z" /></svg>
          <svg v-else viewBox="0 0 24 24"><path d="M3 21h18M5 21V8l7-4v17M12 11h7v10M8 9v1m0 3v1m0 3v1m4-6v1m0 3v1m4-1v1m0 3v1" /></svg>
        </span>
          <div>
            <b>{{ bill.name }}</b>
            <small>{{ bill.date }}</small>
          </div>
          <strong>{{ bill.amount }}</strong>
        </div>
      </div>
    </article>
      </div>
      <div class="workflow-bottom-grid">
        <article class="workflow-detail-card budget-feature-card">
          <h3>Budgets that speak up early</h3>
          <p>Team budgets warn at 80%, not after the overspend.</p>
          <div class="budget-list">
            <div><span>Growth</span><b>92%</b><i><span></span></i></div>
            <div><span>Engineering</span><b>64%</b><i><span></span></i></div>
            <div><span>Operations</span><b>38%</b><i><span></span></i></div>
          </div>
        </article>
        <article class="workflow-detail-card reimbursement-feature-card">
          <h3>Reimbursements in one tap</h3>
          <p>Out-of-pocket spend is paid back in the next payroll run or straight to the bank.</p>
          <div class="reimbursement-list">
            <div>
              <span class="reimbursement-avatar">MD</span>
              <span><b>Marc Delgado</b><small>3 expenses</small></span>
              <strong>$412.60</strong>
            </div>
            <div>
              <span class="reimbursement-avatar avatar-rose">JL</span>
              <span><b>Jo Lindqvist</b><small>1 expense</small></span>
              <strong>$86.00</strong>
            </div>
          </div>
        </article>
        <article class="workflow-detail-card books-feature-card">
          <h3>Books that close themselves</h3>
          <p>Two-way sync with the accounting tools you already use, plus a CSV for the rest.</p>
          <div class="books-tags">
            <span><svg viewBox="0 0 24 24"><path d="M5 4h5v16H5zM14 4h5v16h-5zM5 8h5m4 8h5" /></svg>Ledger sync</span>
            <span><svg viewBox="0 0 24 24"><path d="M20 11.5a7.5 7.5 0 0 1-11.3 6.5L4 19l1.1-4A7.5 7.5 0 1 1 20 11.5Z" /><path d="M9 11h.01M13 11h.01M17 11h.01" /></svg>Chat approvals</span>
            <span><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="8" cy="11" r="2" /><path d="M5.5 16c.7-2 4.3-2 5 0m3-5h5m-5 4h5" /></svg>Payroll</span>
            <span><svg viewBox="0 0 24 24"><circle cx="8" cy="15" r="4" /><path d="m11 12 8-8 2 2-8 8m-4 1h.01" /></svg>SSO</span>
            <span><svg viewBox="0 0 24 24"><path d="M3 10h18M5 10V6l7-3 7 3v4M6 10v9m4-9v9m4-9v9m4-9v9M3 21h18" /></svg>Bank feeds</span>
          </div>
        </article>
      </div>
    </section>

    <section class="section-wrap numbers-section">
      <div class="number-grid">
        <article><strong>2 <small>days</small></strong><p>Average time to close the books, down from 11</p></article>
        <article><strong>94<small>%</small></strong><p>Of receipts matched without anyone asking</p></article>
        <article><strong>$2.1<small>B</small></strong><p>Spend moved through Tessel cards in 2025</p></article>
        <article><strong>11 <small>min</small></strong><p>Median time from signup to a working card</p></article>
      </div>
    </section>

    <section class="service-marquee-section" aria-label="Cards, receipts, bills and approvals">
      <div class="service-marquee-row">
        <div class="service-marquee-track">
          <div class="service-marquee-group" aria-hidden="true">
            <span>Cards</span><i>✳</i><span>Receipts</span><i>✳</i><span>Bills</span><i>✳</i><span>Approvals</span><i>✳</i>
          </div>
          <div class="service-marquee-group" aria-hidden="true">
            <span>Cards</span><i>✳</i><span>Receipts</span><i>✳</i><span>Bills</span><i>✳</i><span>Approvals</span><i>✳</i>
          </div>
        </div>
      </div>
      <div class="service-marquee-row service-marquee-row-reverse">
        <div class="service-marquee-track">
          <div class="service-marquee-group" aria-hidden="true">
            <span>Approvals</span><i>✳</i><span>Bills</span><i>✳</i><span>Receipts</span><i>✳</i><span>Cards</span><i>✳</i>
          </div>
          <div class="service-marquee-group" aria-hidden="true">
            <span>Approvals</span><i>✳</i><span>Bills</span><i>✳</i><span>Receipts</span><i>✳</i><span>Cards</span><i>✳</i>
          </div>
        </div>
      </div>
    </section>

    <section id="teams" class="section-wrap audience-section">
      <div class="audience-heading">
        <p class="eyebrow">BUILT FOR TEAMS</p>
        <h2>However your team is shaped,<br />spend stays in view.</h2>
      </div>
      <article class="audience-panel" aria-label="Finance team spending overview">
        <div class="audience-panel-copy">
          <p class="eyebrow">FOR FINANCE LEADS</p>
          <h3>Close the month without the chase.</h3>
          <p>Receipts match themselves, budgets warn at 80% and the ledger stays in sync. Month-end becomes a review.</p>
          <div class="audience-metrics">
            <div><b>2 days</b><span>to close</span></div>
            <div><b>94%</b><span>receipts matched</span></div>
          </div>
        </div>
        <div class="audience-photo">
          <img src="/team-photo.jpg" alt="A team collaborating around a table" loading="lazy" />
        </div>
      </article>
    </section>

    <section class="founder-feature" aria-label="Spending tools for founders">
      <article class="founder-panel">
        <div class="founder-panel-copy">
          <p class="eyebrow">FOR FOUNDERS</p>
          <h2>Spend on the move, still<br />in control.</h2>
          <p>Issue a card for a launch week, set the limit, and let policy say yes or no from your phone.</p>
          <div class="founder-metrics">
            <div><b>10 sec</b><span>to approve</span></div>
            <div><b>1.5%</b><span>back on spend</span></div>
          </div>
        </div>
        <div class="founder-photo">
          <img src="/founder-spend-photo.jpg" alt="Two founders working together on a laptop in a cafe" loading="lazy" />
        </div>
      </article>
    </section>

    <section class="ops-feature" aria-label="Cards for teams and operations">
      <article class="ops-panel">
        <div class="ops-panel-copy">
          <p class="eyebrow">FOR OPS AND TEAMS</p>
          <h2>Everyone gets a card.<br />Nobody gets a surprise.</h2>
          <p>Per-person limits, vendor cards and reimbursements in one tap, so teams buy what they need.</p>
          <div class="ops-metrics">
            <div><b>5 free</b><span>team members</span></div>
            <div><b>11 min</b><span>to first card</span></div>
          </div>
        </div>
        <div class="ops-photo">
          <img src="/ops-cards-photo.jpg" alt="A bright office workspace with desks and chairs" loading="lazy" />
        </div>
      </article>
    </section>

    <section id="customers" class="testimonial-section" aria-label="Customer stories">
      <div class="audience-heading" style="margin-left: 50px;">
        <p class="eyebrow">Customers</p>
        <h2 style="font-size: 50px;">Finance teams stop chasing <br />receipts.</h2>
      </div>
      <div class="testimonial-layout">
        <article class="featured-testimonial">
          <span class="featured-quote-mark" aria-hidden="true">“</span>
          <blockquote>We used to spend the first week of every month chasing people for receipts. Last month we closed on day two and nobody got a reminder email from me.</blockquote>
          <footer class="featured-testimonial-footer">
            <div class="review-person">
              <span class="review-avatar review-avatar-sand" aria-hidden="true">MQ</span>
              <span><strong>Marisol Quade</strong><small>VP Finance, Brightloom</small></span>
            </div>
            <div class="review-company">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.75 20 7.4v9.2L12 21.25 4 16.6V7.4L12 2.75Z" stroke="currentColor" stroke-width="1.7" /></svg>
              <span>Brightloom</span>
            </div>
          </footer>
        </article>
        <div class="review-stack">
          <article class="review-card">
            <blockquote>Approvals in chat changed how our founders spend. Yes or no in ten seconds, with the policy checks right there.</blockquote>
            <div class="review-person">
              <span class="review-avatar review-avatar-mint" aria-hidden="true">ET</span>
              <span><strong>Evan Tolliver</strong><small>Co-founder, Pinewick Labs</small></span>
            </div>
          </article>
          <article class="review-card">
            <blockquote>Setting a card per vendor means I can cancel a subscription by freezing a card. Nobody argues with that.</blockquote>
            <div class="review-person">
              <span class="review-avatar review-avatar-lilac" aria-hidden="true">HR</span>
              <span><strong>Hana Reyes</strong><small>Head of Ops, Duskfield</small></span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="pricing-section">
      <div class="pricing-heading">
        <p class="eyebrow">PRICING</p>
        <h2>Free to start. Pay<br />when you grow.</h2>
        <p>Cards, receipts and bill pay are free for your first five people. Upgrade for deeper controls and automation.</p>
        <a href="/pricing" @click.prevent="navigate('/pricing')">See full pricing <span aria-hidden="true">→</span></a>
      </div>
      <div class="pricing-grid">
        <article class="pricing-plan">
          <h3>Start</h3>
          <div class="plan-price"><strong>$0</strong><span>for 5 people</span></div>
          <p class="plan-description">Cards and receipts for tiny teams.</p>
          <ul>
            <li>Unlimited virtual cards</li>
            <li>1% cashback</li>
            <li>Receipt capture</li>
          </ul>
        </article>
        <article class="pricing-plan pricing-plan-featured">
          <div class="plan-heading"><h3>Growth</h3><span>Most teams</span></div>
          <div class="plan-price"><strong>$12</strong><span>per person / mo</span></div>
          <p class="plan-description">Approvals, budgets and bill pay.</p>
          <ul>
            <li>Approval workflows</li>
            <li>1.5% cashback</li>
            <li>Bill pay and sync</li>
          </ul>
        </article>
        <article class="pricing-plan">
          <h3>Scale</h3>
          <div class="plan-price"><strong>$28</strong><span>per person / mo</span></div>
          <p class="plan-description">Multi-entity and advanced controls.</p>
          <ul>
            <li>2% cashback</li>
            <li>Multi-entity books</li>
            <li>Priority support</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="section-wrap faq-section">
      <div class="faq-copy">
        <p class="eyebrow">FAQ</p>
        <h2>Questions<br />finance leads<br />ask first.</h2>
        <p class="faq-intro">Anything else? Our team replies within one business day.</p>
        <a class="faq-contact" href="/contact" @click.prevent="navigate('/contact')">Contact us <span aria-hidden="true">→</span></a>
      </div>
      <div class="faq-list">
        <article v-for="(faq, index) in faqs" :key="faq.question" class="faq-item" :class="{ open: activeFaq === index }">
          <button type="button" :aria-expanded="activeFaq === index" @click="activeFaq = activeFaq === index ? -1 : index"><span>{{ faq.question }}</span><i>{{ activeFaq === index ? '×' : '+' }}</i></button>
          <p v-if="activeFaq === index">{{ faq.answer }}</p>
        </article>
      </div>
    </section>

    <section id="get-started" class="final-cta">
      <img class="final-cta-background" src="/final-cta-background.jpg" alt="" aria-hidden="true" loading="lazy" />
      <div class="final-cta-content">
        <h2>Close this month in two<br />days, not two weeks.</h2>
        <div class="final-cta-bottom">
          <p>Open an account in ten minutes. Free for your first 5 team members, no setup fees, no minimum balance.</p>
          <div class="final-cta-actions">
            <a class="button button-cream final-cta-primary" href="/register" @click.prevent="navigate('/register')">Open an account <span class="button-arrow" aria-hidden="true">→</span></a>
            <a class="button final-cta-secondary" href="/contact" @click.prevent="navigate('/contact')">Talk to sales</a>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
