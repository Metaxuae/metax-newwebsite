<script setup>
// Template section "Billing FAQ" (1440: 590px, 810: 774px, 390: 787px).
// Layout: intro column (flex 4) + accordion (flex 8), gap 64; tablet/phone stacked with gap 40.
// Motion (from the template bundle, measured live):
// - Intro block appear y 18 (delay 0), accordion appear y 18 (delay .07), .8s [.23,1,.32,1], threshold 0.
//   No word-split text effect on this page.
// - Accordion = Framer component, variants "Item N open" / "None open", one item open at a time,
//   Item 1 open initially, spring { bounce .2, duration .4 }: item heights animate, the plus circle
//   rotates 0 -> 45deg and its fill goes surface -> brand, icon body -> white. The answer text is
//   shown at once when opening and hidden at once when closing. Question padding 24/24 closed,
//   24/12 open; answer padding 0 0 24, answer text max 560px.
import { onMounted, ref } from 'vue'
import { animate, prefersReducedMotion } from '@/motion/index.js'
import { navigate } from '@/pages/LandingPages/nav'

const faqs = [
  {
    question: 'Is a personal account really free?',
    answer: 'Yes. Personal accounts have no monthly fee, no hidden charges and no minimum balance.',
  },
  {
    question: 'What is the business fee?',
    answer: 'Business pricing starts from £19, $19 or €19, or AED 59. Conditions apply.',
  },
  {
    question: 'Are there hidden charges?',
    answer: 'No. Our fee structure is flexible and transparent, so you know what you pay.',
  },
]

const SPRING = { type: 'spring', bounce: 0.2, duration: 0.4 }
const CLOSED_REST = 12 // a closed question has 12px more bottom padding than an open one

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
  <section class="mx-bfaq" data-section="billing-faq">
    <div class="mx-bfaq__container">
      <div v-appear class="mx-bfaq__intro">
        <p class="mx-eyebrow mx-bfaq__ff">Pricing FAQ</p>
        <h2 class="mx-h2">What affects what you pay?</h2>
        <p class="mx-lead">Your account type, currency and volume.</p>
        <a class="mx-bfaq__link" href="/contact" @click.prevent="navigate('/contact')">
          <span>Contact us</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path transform="translate(3.75 12)" d="M 0 0 L 9.75 0" />
              <path transform="translate(13.5 5.25)" d="M 0 0 L 6.75 6.75 L 0 13.5 Z" />
            </g>
          </svg>
        </a>
      </div>

      <div v-appear="{ delay: 0.07 }" class="mx-bfaq__accordion">
        <div v-for="(faq, i) in faqs" :key="faq.question" class="mx-bfaq__item" :class="{ 'is-open': openIndex === i }">
          <button
            :id="`mx-bfaq-q-${i}`"
            type="button"
            class="mx-bfaq__question"
            :aria-expanded="openIndex === i"
            :aria-controls="`mx-bfaq-a-${i}`"
            @click="toggle(i)"
          >
            <span class="mx-bfaq__q-text">{{ faq.question }}</span>
            <span :ref="(el) => (pluses[i] = el)" class="mx-bfaq__plus" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path transform="translate(3.75 12)" d="M 0 0 L 16.5 0" />
                  <path transform="translate(12 3.75)" d="M 0 0 L 0 16.5" />
                </g>
              </svg>
            </span>
          </button>
          <div :ref="(el) => (wraps[i] = el)" class="mx-bfaq__answer-wrap">
            <div
              :id="`mx-bfaq-a-${i}`"
              :ref="(el) => (answers[i] = el)"
              class="mx-bfaq__answer"
              role="region"
              :aria-labelledby="`mx-bfaq-q-${i}`"
              :aria-hidden="openIndex !== i"
            >
              <p>{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-bfaq {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 40px 128px;
  box-sizing: border-box;
  font-feature-settings: normal;
}
.mx-bfaq *,
.mx-bfaq *::before,
.mx-bfaq *::after {
  box-sizing: border-box;
}
.mx-bfaq__container {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 64px;
  width: 100%;
  max-width: 1200px;
}
.mx-bfaq__ff {
  font-feature-settings: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on;
}
.mx-bfaq__intro {
  display: flex;
  flex: 4 0 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  width: 1px;
}
.mx-bfaq__intro .mx-h2,
.mx-bfaq__intro .mx-lead { width: 100%; }

.mx-bfaq__link {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: -0.012em;
  text-decoration: none;
  white-space: nowrap;
}
.site-shell .mx-bfaq__link { color: var(--mx-ink); }
.mx-bfaq__link svg {
  display: block;
  width: 16px;
  height: 16px;
  color: var(--mx-brand);
}

.mx-bfaq__accordion {
  position: relative;
  display: flex;
  flex: 8 0 0;
  flex-direction: column;
  width: 1px;
  box-shadow: inset 0 -1px 0 var(--mx-line-strong);
}
.mx-bfaq__item {
  display: flex;
  flex-direction: column;
  width: 100%;
  box-shadow: inset 0 1px 0 var(--mx-line-strong);
}
.mx-bfaq__question {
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
.mx-bfaq__q-text {
  flex: 1 0 0;
  width: 1px;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: var(--mx-ink);
}
.mx-bfaq__plus {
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
.mx-bfaq__item.is-open .mx-bfaq__plus {
  transform: rotate(45deg);
  background-color: var(--mx-brand);
  color: #ffffff;
}
.mx-bfaq__plus svg {
  display: block;
  width: 16px;
  height: 16px;
}
.mx-bfaq__answer-wrap {
  height: 12px;
  overflow: hidden;
}
.mx-bfaq__item.is-open .mx-bfaq__answer-wrap { height: auto; }
.mx-bfaq__answer {
  padding: 0 0 24px;
  visibility: hidden;
}
.mx-bfaq__item.is-open .mx-bfaq__answer { visibility: visible; }
.mx-bfaq__answer p {
  margin: 0;
  max-width: 560px;
  font-size: 16px;
  line-height: 1.55;
  letter-spacing: -0.012em;
  color: var(--mx-body);
}

@media (max-width: 1199.98px) {
  .mx-bfaq { padding: 0 32px 104px; }
  .mx-bfaq__container {
    flex-direction: column;
    gap: 40px;
  }
  .mx-bfaq__intro,
  .mx-bfaq__accordion {
    flex: none;
    width: 100%;
  }
}

@media (max-width: 809.98px) {
  .mx-bfaq { padding: 0 20px 72px; }
}
</style>
