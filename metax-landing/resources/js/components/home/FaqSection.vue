<script setup>
// Template section "FAQ" (1440: 694px, 810: 879px, 390: 996px).
// Layout: head column (flex 4) + accordion (flex 8), gap 64; tablet/phone stack with gap 40.
// Motion (from the template bundle, measured live):
// - Eyebrow appear x -40 -> 0, .7s, threshold .1; H2 word split.
// - Accordion = Framer component, variants "Item N open" / "None open", one item open at a time,
//   Item 1 open initially. Transition spring { bounce: .2, duration: .4 } for everything:
//   items resize/move (layout animation, ~.4s with a slight overshoot), the "Plus" circle rotates
//   0 -> 45deg and its fill goes surface -> brand, the icon stroke body -> white.
//   The answer text is shown at once when opening and removed at once when closing.
//   Question padding is 24/24 closed, 24/12 open; answer padding 0 48 24 0.
import { onMounted, ref } from 'vue'
import SplitWords from '@/motion/SplitWords.vue'
import { animate, prefersReducedMotion } from '@/motion/index.js'
import { navigate } from '@/pages/LandingPages/nav'

const faqs = [
  {
    question: 'Is Metax Payments a bank?',
    answer:
      'No. Metax Payments is not a bank. Client funds are held in segregated accounts with regulated banking partners in the UK, Europe and the UAE, and safeguarded under UK/EU regulatory requirements.',
  },
  {
    question: 'How quickly can we open an account?',
    answer:
      'Online business accounts can be opened in just 24 hours*. It takes three steps: consult with our team, complete KYC/KYB verification, then start using your account.',
  },
  {
    question: 'What do I need for verification?',
    answer:
      'Onboarding is 100% digital. Businesses complete KYB and individuals complete KYC through a quick, secure online process, with no excessive paperwork.',
  },
  {
    question: 'Which currencies and payment rails do you support?',
    answer:
      'GBP via Faster Payments, Bacs and CHAPS; EUR via SEPA Instant; USD via ACH, Fedwire and SWIFT to 180+ countries; and AED transfers across UAE banks.',
  },
  {
    question: 'Can I manage my account on mobile?',
    answer:
      'Yes. Use the Metax web portal or our iOS and Android apps for 24/7 access, multi-account management and real-time transaction notifications.',
  },
  {
    question: 'How do I reach support?',
    answer: 'Our 24/7 support team is on +1 (778) 745 3531, or email support@metaxpayments.com.',
  },
]

const SPRING = { type: 'spring', bounce: 0.2, duration: 0.4 }
const CLOSED_REST = 12 // closed question has 12px more bottom padding than the open one

const openIndex = ref(0)
const wraps = ref([])
const answers = ref([])
const pluses = ref([])
let colors = null

function readColors() {
  const cs = getComputedStyle(document.documentElement)
  const v = (n, f) => cs.getPropertyValue(n).trim() || f
  return {
    onBg: v('--mx-brand', '#542a74'),
    offBg: v('--mx-surface', '#ebe7ee'),
    onFg: '#ffffff',
    offFg: v('--mx-body', '#514a55'),
  }
}

function setItem(i, on) {
  const wrap = wraps.value[i]
  const ans = answers.value[i]
  const plus = pluses.value[i]
  if (!wrap || !ans || !plus) return
  colors ||= readColors()
  const from = wrap.getBoundingClientRect().height
  ans.style.visibility = on ? 'visible' : 'hidden'
  const to = on ? ans.offsetHeight : CLOSED_REST
  if (prefersReducedMotion()) {
    wrap.style.height = on ? 'auto' : `${CLOSED_REST}px`
    plus.style.transform = on ? 'rotate(45deg)' : 'none'
    plus.style.backgroundColor = on ? colors.onBg : colors.offBg
    plus.style.color = on ? colors.onFg : colors.offFg
    return
  }
  wrap.style.height = `${from}px`
  animate(wrap, { height: [from, to] }, SPRING).then(() => {
    if (openIndex.value === i) wrap.style.height = 'auto'
  })
  animate(
    plus,
    // explicit start values: Vue swaps the is-open class before motion would read them
    {
      rotate: on ? [0, 45] : [45, 0],
      backgroundColor: on ? [colors.offBg, colors.onBg] : [colors.onBg, colors.offBg],
      color: on ? [colors.offFg, colors.onFg] : [colors.onFg, colors.offFg],
    },
    SPRING,
  )
}

function toggle(i) {
  const prev = openIndex.value
  const next = prev === i ? -1 : i
  openIndex.value = next
  if (prev >= 0) setItem(prev, false)
  if (next >= 0) setItem(next, true)
}

onMounted(() => {
  colors = readColors()
})
</script>

<template>
  <section class="mx-faq" data-section="faq">
    <div class="mx-faq__container">
      <div class="mx-faq__layout">
        <div class="mx-faq__head">
          <p v-appear="{ x: -40, y: 0, duration: 0.7, amount: 0.1 }" class="mx-eyebrow">FAQ</p>
          <h2 class="mx-h2"><SplitWords text="Questions people ask us first." /></h2>
          <p class="mx-lead">Anything else? Our 24/7 support team is here to help.</p>
          <a class="mx-faq__link" href="/contact" @click.prevent="navigate('/contact')">
            <span>Contact us</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path transform="translate(3.75 12)" d="M 0 0 L 9.75 0" />
                <path transform="translate(13.5 5.25)" d="M 0 0 L 6.75 6.75 L 0 13.5 Z" />
              </g>
            </svg>
          </a>
        </div>

        <div class="mx-faq__accordion">
          <div v-for="(faq, i) in faqs" :key="faq.question" class="mx-faq__item" :class="{ 'is-open': openIndex === i }">
            <button
              :id="`mx-faq-q-${i}`"
              type="button"
              class="mx-faq__question"
              :aria-expanded="openIndex === i"
              :aria-controls="`mx-faq-a-${i}`"
              @click="toggle(i)"
            >
              <span class="mx-faq__q-text">{{ faq.question }}</span>
              <span :ref="(el) => (pluses[i] = el)" class="mx-faq__plus" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path transform="translate(3.75 12)" d="M 0 0 L 16.5 0" />
                    <path transform="translate(12 3.75)" d="M 0 0 L 0 16.5" />
                  </g>
                </svg>
              </span>
            </button>
            <div :ref="(el) => (wraps[i] = el)" class="mx-faq__answer-wrap">
              <div
                :id="`mx-faq-a-${i}`"
                :ref="(el) => (answers[i] = el)"
                class="mx-faq__answer"
                role="region"
                :aria-labelledby="`mx-faq-q-${i}`"
                :aria-hidden="openIndex !== i"
              >
                <p>{{ faq.answer }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-faq {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 40px 128px;
  box-sizing: border-box;
}
.mx-faq *,
.mx-faq *::before,
.mx-faq *::after {
  box-sizing: border-box;
}
.mx-faq__container {
  width: 100%;
  max-width: 1200px;
}
.mx-faq__layout {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 64px;
  width: 100%;
}
.mx-faq__head {
  display: flex;
  flex: 4 0 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  width: 1px;
}
.mx-faq__head .mx-h2,
.mx-faq__head .mx-lead { width: 100%; }

.mx-faq__link {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: -0.012em;
  color: var(--mx-ink);
  text-decoration: none;
  white-space: nowrap;
  font-feature-settings: normal;
}
.mx-faq__link svg {
  display: block;
  width: 16px;
  height: 16px;
  color: var(--mx-brand);
}

.mx-faq__accordion {
  position: relative;
  display: flex;
  flex: 8 0 0;
  flex-direction: column;
  width: 1px;
  box-shadow: inset 0 -1px 0 var(--mx-line-strong);
  font-feature-settings: normal;
}
.mx-faq__item {
  display: flex;
  flex-direction: column;
  width: 100%;
  box-shadow: inset 0 1px 0 var(--mx-line-strong);
}
.mx-faq__question {
  display: flex;
  align-items: center;
  gap: 24px;
  width: 100%;
  margin: 0;
  padding: 24px 0 12px;
  border: 0;
  background: none;
  font: inherit;
  text-align: left;
  color: inherit;
  cursor: pointer;
}
.mx-faq__q-text {
  flex: 1 0 0;
  width: 1px;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.02em;
  color: var(--mx-ink);
}
.mx-faq__plus {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  background-color: var(--mx-surface);
  color: var(--mx-body);
}
.mx-faq__item.is-open .mx-faq__plus {
  transform: rotate(45deg);
  background-color: var(--mx-brand);
  color: #ffffff;
}
.mx-faq__plus svg {
  display: block;
  width: 16px;
  height: 16px;
}
.mx-faq__answer-wrap {
  height: 12px;
  overflow: hidden;
}
.mx-faq__item.is-open .mx-faq__answer-wrap { height: auto; }
.mx-faq__answer {
  padding: 0 48px 24px 0;
  visibility: hidden;
}
.mx-faq__item.is-open .mx-faq__answer { visibility: visible; }
.mx-faq__answer p {
  margin: 0;
  max-width: 620px;
  font-size: 16px;
  line-height: 1.55;
  letter-spacing: -0.012em;
  color: var(--mx-body);
}

@media (max-width: 1199.98px) {
  .mx-faq { padding: 0 32px 104px; }
  .mx-faq__layout {
    flex-direction: column;
    gap: 40px;
  }
  .mx-faq__head,
  .mx-faq__accordion {
    flex: none;
    width: 100%;
  }
}

@media (max-width: 809.98px) {
  .mx-faq { padding: 0 20px 72px; }
}
</style>
