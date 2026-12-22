<script setup>
import { navigate } from './nav'
</script>

<template>
  <main class="content-page about-page">
    <section class="inner-hero section-wrap">
      <p class="eyebrow">ABOUT SYNCOM CARD</p>
      <h1>Payments should feel <span>clear from the start.</span></h1>
      <p>Syncom Card is focused on helping businesses explore and manage card payment processing with a team that listens to the details behind every setup.</p>
      <a class="button button-primary" href="/contact" @click.prevent="navigate('/contact')">
        Meet with our team <span class="button-arrow">↗</span>
      </a>
    </section>
    <section class="about-story">
      <div class="section-wrap about-story-grid">
        <div>
          <p class="eyebrow">OUR APPROACH</p>
          <h2>Start with your<br /><span>business, not a template.</span></h2>
        </div>
        <div>
          <p>Payment needs are different from one business to the next. Our starting point is understanding your customer journey, your markets and how your team needs to work with transaction information.</p>
          <p>From there, we can discuss suitable processing and integration options without asking you to fit a one-size-fits-all process.</p>
        </div>
      </div>
    </section>
    <section class="section-wrap about-values">
      <div class="inner-section-heading">
        <p class="eyebrow">WHAT GUIDES OUR WORK</p>
        <h2>Good payments begin<br /><span>with good conversations.</span></h2>
      </div>
      <div class="value-grid">
        <article>
          <span>01</span>
          <h3>Clear by design</h3>
          <p>Explain the important details simply, from setup questions to day-to-day payment operations.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Built around the customer</h3>
          <p>Keep the checkout and payment journey in view when planning a processing setup.</p>
        </article>
        <article>
          <span>03</span>
          <h3>Practical partnership</h3>
          <p>Bring technical, operational and commercial questions into the same conversation.</p>
        </article>
      </div>
    </section>
    <section class="section-wrap about-steps">
      <div class="inner-section-heading">
        <p class="eyebrow">HOW WE WORK TOGETHER</p>
        <h2>From first question<br /><span>to next steps.</span></h2>
      </div>
      <div class="about-step-grid">
        <article><b>01</b><h3>Understand</h3><p>Tell us what you sell, where you operate and how customers pay.</p></article>
        <article><b>02</b><h3>Explore</h3><p>Review processing requirements, integration options and open questions.</p></article>
        <article><b>03</b><h3>Plan</h3><p>Agree the right next steps for your business before moving forward.</p></article>
      </div>
    </section>
    <section class="inner-cta">
      <p class="eyebrow">READY TO START A CONVERSATION?</p>
      <h2>Tell us about<br /><span>your business.</span></h2>
      <a class="button button-cream" href="/contact" @click.prevent="navigate('/contact')">
        Get in touch <span class="button-arrow">↗</span>
      </a>
    </section>
  </main>
</template>
