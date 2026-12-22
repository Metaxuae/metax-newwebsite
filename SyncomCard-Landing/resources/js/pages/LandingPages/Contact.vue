<script setup>
import { ref } from 'vue'
import { navigate } from './nav'

const contactStatus = ref('')
const contactTopic = ref('Sales')

function submitContact() {
  contactStatus.value =
    'This preview does not send messages yet. Connect a contact endpoint before launch.'
}
</script>

<template>
  <main class="content-page contact-page">
    <section class="inner-hero section-wrap contact-hero">
      <p class="eyebrow">CONTACT SYNCOM CARD</p>
      <h1>Let's talk about <span>your payment needs.</span></h1>
      <p>Ask about processing, share your integration requirements or tell us what you need help with.</p>
    </section>
    <section class="section-wrap contact-layout">
      <div class="contact-options">
        <p class="eyebrow">HOW CAN WE HELP?</p>
        <button type="button" :class="{ active: contactTopic === 'Sales' }" @click="contactTopic = 'Sales'">
          <span class="contact-option-icon">↗</span>
          <span><b>Sales enquiry</b><small>Discuss your business and payment needs.</small></span>
          <i>→</i>
        </button>
        <button
          type="button"
          :class="{ active: contactTopic === 'Integration support' }"
          @click="contactTopic = 'Integration support'"
        >
          <span class="contact-option-icon integration-contact-icon">⌘</span>
          <span><b>Integration support</b><small>Share your platform and technical questions.</small></span>
          <i>→</i>
        </button>
        <button
          type="button"
          :class="{ active: contactTopic === 'General question' }"
          @click="contactTopic = 'General question'"
        >
          <span class="contact-option-icon question-contact-icon">?</span>
          <span><b>General question</b><small>We’ll help direct your enquiry.</small></span>
          <i>→</i>
        </button>
        <div class="contact-next">
          <span>01</span>
          <p>
            <b>Your message goes to the right team.</b>
            <small>Choose a topic and include the details that will help us understand your request.</small>
          </p>
        </div>
      </div>
      <form class="contact-form" @submit.prevent="submitContact">
        <div>
          <p class="eyebrow">SEND AN ENQUIRY</p>
          <h2>What can we help with?</h2>
        </div>
        <label for="contact-name">Your name</label>
        <input id="contact-name" name="name" autocomplete="name" placeholder="Name" required />
        <label for="contact-email">Work email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autocomplete="email"
          placeholder="you@company.com"
          required
        />
        <label for="contact-company">Company</label>
        <input id="contact-company" name="company" autocomplete="organization" placeholder="Company name" />
        <label for="contact-topic">Topic</label>
        <select id="contact-topic" v-model="contactTopic">
          <option>Sales</option>
          <option>Integration support</option>
          <option>General question</option>
        </select>
        <label for="contact-message">How can we help?</label>
        <textarea
          id="contact-message"
          name="message"
          rows="4"
          placeholder="Tell us a little about your payment requirements"
          required
        ></textarea>
        <button class="button button-primary contact-submit" type="submit">
          Review enquiry <span>↗</span>
        </button>
        <p v-if="contactStatus" class="contact-status" role="status">{{ contactStatus }}</p>
        <small class="contact-form-note">This frontend preview does not send or store form submissions.</small>
      </form>
    </section>
  </main>
</template>
