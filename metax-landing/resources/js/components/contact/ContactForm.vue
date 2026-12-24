<script setup>
// Contact page form (template "Form Card" styling: 2-column grid, 48px inputs, offwhite fill, brand focus ring).
// Sends to CONTACT_ENDPOINT (public/api/contact.php), which verifies the Google reCAPTCHA token and emails
// support through Brevo. Spam protection: reCAPTCHA v2 checkbox + a hidden honeypot field + server rate limit.
// States: idle -> sending -> success (form cleared) | error (message shown, form kept).
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { CONTACT_ENDPOINT, SUPPORT_EMAIL, RECAPTCHA_SITE_KEY } from '@/config/links'

const props = defineProps({
  topic: { type: String, default: 'Business account' },
})
const emit = defineEmits(['update:topic'])

const form = ref(null)
const captchaEl = ref(null)
const status = ref('idle') // idle | sending | success | error
const error = ref('')
const token = ref('')
let widgetId = null

// Load reCAPTCHA once (explicit render, so the widget mounts when this form does).
function loadRecaptcha() {
  if (window.grecaptcha && window.grecaptcha.render) return Promise.resolve(window.grecaptcha)
  return new Promise((resolve, reject) => {
    const prev = window.__mxRecaptchaReady
    window.__mxRecaptchaReady = () => {
      if (prev) prev()
      resolve(window.grecaptcha)
    }
    let s = document.querySelector('script[data-recaptcha]')
    if (!s) {
      s = document.createElement('script')
      s.src = 'https://www.google.com/recaptcha/api.js?onload=__mxRecaptchaReady&render=explicit'
      s.async = true
      s.defer = true
      s.dataset.recaptcha = ''
      s.addEventListener('error', reject)
      document.head.appendChild(s)
    }
  })
}

onMounted(async () => {
  try {
    const gr = await loadRecaptcha()
    await nextTick()
    if (!captchaEl.value) return
    widgetId = gr.render(captchaEl.value, {
      sitekey: RECAPTCHA_SITE_KEY,
      theme: 'light',
      callback: (t) => (token.value = t),
      'expired-callback': () => (token.value = ''),
      'error-callback': () => (token.value = ''),
    })
  } catch {
    error.value = 'The security check could not load. Please refresh the page or email ' + SUPPORT_EMAIL + '.'
    status.value = 'error'
  }
})
onBeforeUnmount(() => {
  // reCAPTCHA has no remove(); the widget's iframe goes away with the element.
  widgetId = null
})

async function onSubmit() {
  if (status.value === 'sending') return
  if (!token.value) {
    status.value = 'error'
    error.value = 'Please tick "I\'m not a robot".'
    return
  }
  status.value = 'sending'
  error.value = ''
  const data = new FormData(form.value)
  data.set('g-recaptcha-response', token.value)
  try {
    const res = await fetch(CONTACT_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
    const body = await res.json().catch(() => ({}))
    if (!res.ok || !body.ok) throw new Error(body.error || '')
    status.value = 'success'
    form.value.reset()
    emit('update:topic', 'Business account')
  } catch (e) {
    status.value = 'error'
    error.value = e.message || 'We could not send your message. Please try again or email ' + SUPPORT_EMAIL + '.'
  } finally {
    token.value = ''
    if (widgetId !== null && window.grecaptcha) window.grecaptcha.reset(widgetId)
  }
}

function onEdit() {
  if (status.value === 'success' || status.value === 'error') {
    status.value = 'idle'
    error.value = ''
  }
}
</script>

<template>
  <form ref="form" class="mx-cf" @submit.prevent="onSubmit" @input="onEdit">
    <label class="mx-cf__field">
      <span class="mx-cf__label">Your name</span>
      <input class="mx-cf__input" type="text" name="name" autocomplete="name" required />
    </label>
    <label class="mx-cf__field">
      <span class="mx-cf__label">Email</span>
      <input class="mx-cf__input" type="email" name="email" autocomplete="email" placeholder="you@company.com" required />
    </label>
    <label class="mx-cf__field">
      <span class="mx-cf__label">Mobile number</span>
      <input
        class="mx-cf__input"
        type="tel"
        name="phone"
        autocomplete="tel"
        inputmode="tel"
        placeholder="+44 7700 900123"
        pattern="[+0-9 ()\-]{7,25}"
        title="Use digits, spaces and an optional + country code"
        maxlength="25"
        required
      />
    </label>
    <label class="mx-cf__field">
      <span class="mx-cf__label">Company</span>
      <input class="mx-cf__input" type="text" name="company" autocomplete="organization" />
    </label>
    <label class="mx-cf__field">
      <span class="mx-cf__label">Topic</span>
      <select
        class="mx-cf__input mx-cf__select"
        name="topic"
        :value="props.topic"
        @change="emit('update:topic', $event.target.value)"
      >
        <option value="Business account">Business account</option>
        <option value="Personal account">Personal account</option>
        <option value="Multi-currency">Multi-currency</option>
        <option value="Mass payouts">Mass payouts</option>
        <option value="Affiliates">Affiliates</option>
        <option value="Support">Support</option>
        <option value="Appointment">Appointment</option>
      </select>
    </label>
    <label class="mx-cf__field">
      <span class="mx-cf__label">Monthly payment volume</span>
      <select class="mx-cf__input mx-cf__select" name="monthly_volume">
        <option value="Under $20,000">Under $20,000</option>
        <option value="$20,000 to $100,000">$20,000 to $100,000</option>
        <option value="$100,000 to $500,000">$100,000 to $500,000</option>
        <option value="More than $500,000">More than $500,000</option>
      </select>
    </label>
    <label class="mx-cf__field mx-cf__field--wide">
      <span class="mx-cf__label">How can we help?</span>
      <textarea class="mx-cf__input mx-cf__textarea" name="message" required></textarea>
      <span class="mx-cf__hint">Tell us about your account and payment needs.</span>
    </label>

    <!-- honeypot: hidden from people, bots fill it in -->
    <label class="mx-cf__hp" aria-hidden="true">
      Website
      <input type="text" name="website" tabindex="-1" autocomplete="off" />
    </label>

    <div class="mx-cf__captcha mx-cf__field--wide">
      <div ref="captchaEl"></div>
    </div>

    <div class="mx-cf__footer">
      <p v-if="status === 'success'" class="mx-cf__note mx-cf__note--ok" role="status">Thank you. Your message has been sent to our team.</p>
      <p v-else-if="status === 'error'" class="mx-cf__note mx-cf__note--err" role="alert">{{ error }}</p>
      <p v-else class="mx-cf__note">We'll reply to the email address you provide.</p>

      <button class="mx-cf__submit" :class="{ 'is-success': status === 'success' }" type="submit" :disabled="status === 'sending'">
        <span class="mx-cf__submit-label">{{ status === 'sending' ? 'Sending…' : status === 'success' ? 'Message sent' : 'Send enquiry' }}</span>
        <span class="mx-cf__submit-icon" aria-hidden="true">
          <svg v-if="status === 'success'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 12.75 9.75 16.5 18.75 7.5" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3.75 12h9.75" />
            <path d="M13.5 5.25 20.25 12 13.5 18.75Z" />
          </svg>
        </span>
      </button>
    </div>
  </form>
</template>

<style scoped>
.mx-cf {
  display: grid;
  grid-template-columns: repeat(2, minmax(50px, 1fr));
  grid-auto-rows: min-content;
  gap: 24px 16px;
  width: 100%;
  padding: 40px;
  box-sizing: border-box;
  border-radius: 18px;
  background: var(--mx-white);
  box-shadow: inset 0 0 0 1px var(--mx-line);
}

.mx-cf__field {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  min-width: 0;
}
.mx-cf__field--wide { grid-column: span 2; }

.mx-cf__label {
  display: block;
  width: 100%;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: -0.005em;
  color: var(--mx-ink);
  user-select: none;
}

/* Template draws a 1px border inside a wrapper with 16px text padding; a real 1px border + 15px padding
   puts text and edges on the same pixels. */
.mx-cf__input {
  display: block;
  width: 100%;
  height: 48px;
  margin: 0;
  padding: 0 15px;
  box-sizing: border-box;
  border: 1px solid var(--mx-line-strong);
  border-radius: 12px;
  background: var(--mx-offwhite);
  font-family: var(--mx-font);
  font-size: 15px;
  font-weight: 400;
  line-height: 1.4;
  letter-spacing: -0.005em;
  color: var(--mx-ink);
  outline: none;
  box-shadow: none;
  appearance: none;
  -webkit-appearance: none;
}
.mx-cf__input::placeholder { color: var(--mx-muted); opacity: 1; }
.mx-cf__input:focus,
.mx-cf__input:focus-visible {
  border-color: var(--mx-brand);
  box-shadow: 0 0 0 4px var(--mx-brand-a07);
  outline: none;
}

.mx-cf__select {
  padding-right: 47px;
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16'%3E%3Cpath d='M3.5 6 8 10.5 12.5 6' fill='none' stroke='%23716a75' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-size: 16px 16px;
  background-position: right 15px center;
}
.mx-cf__select option { color: #000; }

.mx-cf__textarea {
  height: 140px;
  padding: 13px 15px;
  line-height: 1.5;
  resize: vertical;
}

.mx-cf__hint {
  display: block;
  width: 100%;
  font-size: 13px;
  line-height: 1.5;
  color: var(--mx-muted);
}

.mx-cf__footer {
  grid-column: span 2;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0;
  width: 100%;
}
.mx-cf__note {
  flex: 0 1 auto;
  margin: 0 24px 0 0;
  font-size: 14px;
  line-height: 1.5;
  letter-spacing: -0.012em;
  color: var(--mx-muted);
}

/* ---------- submit button (template "Contact Submit Button") ---------- */
.mx-cf__submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  height: 48px;
  margin: 0;
  padding: 0 6px 0 24px;
  border: 0;
  border-radius: 999px;
  background: var(--mx-brand);
  color: var(--mx-white);
  font-family: var(--mx-font);
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.01em;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.24s var(--mx-ease), opacity 0.24s var(--mx-ease);
}
.mx-cf__submit:hover:not(.is-success) { background: var(--mx-brand-mid); }
.mx-cf__submit:focus-visible { outline: 2px solid var(--mx-brand-pale); outline-offset: 2px; }
.mx-cf__submit-label { user-select: none; }
.mx-cf__submit-icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  transition: transform 0.24s var(--mx-ease);
}
.mx-cf__submit-icon svg { display: block; width: 16px; height: 16px; }
.mx-cf__submit:hover:not(.is-success) .mx-cf__submit-icon { transform: rotate(-45deg); }

.mx-cf__hp { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }
.mx-cf__captcha { grid-column: span 2; min-height: 78px; }
.mx-cf__note--ok { color: #15803d; }
.mx-cf__note--err { color: #b42318; }
.mx-cf__submit:disabled { opacity: 0.7; cursor: progress; }

@media (max-width: 809.98px) {
  .mx-cf {
    grid-template-columns: minmax(50px, 1fr);
    padding: 24px;
    border-radius: 17px;
  }
  .mx-cf__field--wide { grid-column: auto; }
  .mx-cf__footer {
    grid-column: auto;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 24px;
  }
  .mx-cf__note { margin-right: 0; }
}
</style>
