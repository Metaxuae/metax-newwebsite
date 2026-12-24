<script setup>
// Template page "Contact" (https://dynamic-course-813547.framer.app/contact).
// Container: 1200px max, gutters 40 / 32 / 20. Page Head: padding 96 0 48 (phone 56 0 40), gap 24 (phone 20),
// H1 60/52/38 w600 lh 1.02 ls -.045em (max 560px), lead 19/18/17 (max 580px).
// Contact Grid: Info (flex 5) + Form Card (flex 7), gap 64; tablet/phone stacked with gap 48.
// Motion (template bundle): appear effects only, play once, threshold 0, y 18 -> 0, .8s [.23,1,.32,1]:
// H1 delay 0, lead .07, Info column 0, Form Card .07. No text split effects on this page.
import { nextTick, onMounted, ref } from 'vue'
import { scrollToAnchor } from '@/pages/LandingPages/nav'
import ContactChannel from '@/components/contact/ContactChannel.vue'
import ContactForm from '@/components/contact/ContactForm.vue'
import ContactClock from '@/components/contact/ContactClock.vue'
import ContactClockChips from '@/components/contact/ContactClockChips.vue'
import { BOOK_APPOINTMENT, SUPPORT_EMAIL } from '@/config/links'

const topic = ref('Business account')

// "Schedule an appointment": pick the Appointment topic, scroll to the form and focus its first field.
const formCard = ref(null)
function jump(name) {
  topic.value = 'Appointment'
  scrollToAnchor(name)
  nextTick(() => setTimeout(() => formCard.value?.querySelector('input')?.focus({ preventScroll: true }), 700))
}
// Arriving from a "Make an appointment" button elsewhere (/contact#contact-form): same topic.
onMounted(() => {
  if (window.location.hash === '#contact-form') topic.value = 'Appointment'
})

// Contact details from the live metaxpayments.com contact page and footer.
const email = SUPPORT_EMAIL

const whatsapp = [
  { region: 'UK', number: '+44 751 954 0886', href: 'https://wa.me/447519540886' },
  { region: 'Europe', number: '+44 746 649 5392', href: 'https://wa.me/447466495392' },
  { region: 'Middle East, Asia, Africa', number: '+971 50 597 9972', href: 'https://wa.me/971505979972' },
  { region: 'USA, Canada', number: '+1 778 745 3531', href: 'https://wa.me/17787453531' },
]

const channels = [
  { title: 'Customer Care', description: '24/7 support on +1 (778) 745 3531.', icon: 'lifebuoy' },
  { title: 'WhatsApp', description: 'Message the team for your region.', icon: 'whatsapp', rows: whatsapp },
  {
    title: 'Make an Appointment',
    description: 'Book a time to consult with our team.',
    icon: 'calendar',
    href: BOOK_APPOINTMENT, // Microsoft Bookings, opens in a new tab
    linkLabel: 'Schedule an appointment',
  },
]

</script>

<template>
  <main class="mx-page mx-contact" data-section="contact">
    <div class="mx-contact__container">
      <div class="mx-contact__hero">
        <div class="mx-contact__head">
          <h1 v-appear="{ delay: 0 }" class="mx-contact__title">Let's talk about your account.</h1>
          <p v-appear="{ delay: 0.07 }" class="mx-lead mx-contact__lead">
            Ask about business or personal accounts, multi-currency, mass payouts or affiliates. We offer 24/7 support.
          </p>
          <ContactClockChips v-appear="{ delay: 0.14 }" class="mx-contact__regions" />
        </div>
        <div v-appear="{ y: 24, delay: 0.12, duration: 1 }" class="mx-contact__visual">
          <ContactClock />
        </div>
      </div>

      <div class="mx-contact__grid">
        <div v-appear="{ delay: 0 }" class="mx-contact__info">
          <div class="mx-contact__channels">
            <ContactChannel
              v-for="c in channels"
              :key="c.title"
              :title="c.title"
              :description="c.description"
              :email="c.href || c.rows ? '' : email"
              :href="c.href"
              :link-label="c.linkLabel"
              :rows="c.rows"
              :icon="c.icon"
              @jump="jump"
            />
          </div>

        </div>

        <div ref="formCard" v-appear="{ delay: 0.07 }" class="mx-contact__card" data-anchor="contact-form">
          <ContactForm v-model:topic="topic" />
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
.mx-contact {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 0 40px;
  box-sizing: border-box;
  font-family: var(--mx-font);
  color: var(--mx-ink);
  font-feature-settings: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on;
}
.mx-contact p { margin: 0; }

.mx-contact__container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  max-width: 1200px;
}

/* ---------- Page Head ---------- */
.mx-contact__hero {
  display: flex;
  align-items: center;
  gap: 48px;
  width: 100%;
  padding: 72px 0 56px;
  box-sizing: border-box;
}
.mx-contact__head {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  min-width: 0;
}
.mx-contact__visual { flex: none; width: 440px; }
.mx-contact__title {
  width: 100%;
  max-width: 560px;
  margin: 0;
  font-size: 60px;
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.045em;
  color: var(--mx-ink);
}
.mx-contact__lead { width: 100%; max-width: 580px; }
.mx-contact__regions { margin-top: 8px; }

/* ---------- Contact Grid ---------- */
.mx-contact__grid {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 64px;
  width: 100%;
}
.mx-contact__info {
  flex: 5 0 0;
  align-self: center; /* vertically centred against the form card */
  min-width: 1px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 40px;
}
.mx-contact__channels {
  width: 100%;
  /* template draws its hairlines as overlays, so they take no layout space */
  box-shadow: inset 0 -1px 0 0 var(--mx-line-strong);
}

/* Form Card (glass frame around the form) */
.mx-contact__card {
  flex: 7 0 0;
  min-width: 1px;
  display: flex;
  flex-direction: column;
  padding: 8px;
  box-sizing: border-box;
  border-radius: 26px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.35) 100%);
  box-shadow:
    inset 0 0 0 1px var(--mx-line),
    0 2px 4px 0 rgba(52, 40, 10, 0.05),
    0 40px 90px -30px rgba(70, 48, 87, 0.35);
}

/* ---------- tablet 810-1199 ---------- */
@media (max-width: 1199.98px) {
  .mx-contact { padding: 0 32px; }
  .mx-contact__title { font-size: 52px; }
  .mx-contact__hero { flex-direction: column; align-items: stretch; padding: 96px 0 48px; }
  .mx-contact__visual { width: min(440px, 100%); margin: 0 auto; }
  .mx-contact__grid { flex-direction: column; gap: 48px; }
  .mx-contact__info,
  .mx-contact__card { flex: none; width: 100%; }
}

/* ---------- phone <= 809 ---------- */
@media (max-width: 809.98px) {
  .mx-contact { padding: 0 20px; }
  .mx-contact__head { gap: 20px; }
  .mx-contact__hero { gap: 32px; padding: 56px 0 40px; }
  .mx-contact__title { font-size: 38px; }
  .mx-contact__card { padding: 5px; border-radius: 22px; }
}
</style>
