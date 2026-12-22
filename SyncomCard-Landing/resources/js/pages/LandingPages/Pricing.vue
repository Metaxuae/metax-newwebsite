<script setup>
import { ref } from 'vue'
import { navigate } from './nav'

const pricingVolume = ref(50000)
</script>

<template>
  <main class="content-page pricing-page">
    <section class="inner-hero section-wrap">
      <p class="eyebrow">PRICING</p>
      <h1>Processing built around <span>your business.</span></h1>
      <p>Payment requirements vary by business. Talk with our team for a quote based on your markets, transaction profile and integration needs.</p>
      <div class="inner-hero-actions">
        <a class="button button-primary" href="/contact" @click.prevent="navigate('/contact')">
          Request a quote <span class="button-arrow">↗</span>
        </a>
        <span>No public rates are configured in this preview.</span>
      </div>
    </section>
    <section class="section-wrap pricing-options">
      <div class="inner-section-heading">
        <p class="eyebrow">FIND THE RIGHT STARTING POINT</p>
        <h2>Choose what to <span>talk through.</span></h2>
      </div>
      <div class="pricing-grid page-pricing-grid">
        <article class="price-card">
          <p class="eyebrow">CARD PAYMENTS</p>
          <h3>Online processing</h3>
          <p>Discuss how card payments can fit into your online customer journey.</p>
          <div class="page-price"><strong>Custom quote</strong><span>based on your requirements</span></div>
          <a class="button button-light price-button" href="/contact" @click.prevent="navigate('/contact')">Discuss processing <span>↗</span></a>
          <ul><li>Markets and payment methods</li><li>Transaction workflow</li><li>Operational requirements</li></ul>
        </article>
        <article class="price-card price-featured">
          <span class="popular-badge">LET'S PLAN YOUR SETUP</span>
          <p class="eyebrow">CHECKOUT</p>
          <h3>Integrated payments</h3>
          <p>Review checkout and integration requirements with the Syncom team.</p>
          <div class="page-price"><strong>Let's talk</strong><span>tell us about your platform</span></div>
          <a class="button button-primary price-button" href="/contact" @click.prevent="navigate('/contact')">Plan an integration <span>↗</span></a>
          <ul><li>Integration scope review</li><li>Checkout requirements</li><li>Implementation discussion</li></ul>
        </article>
        <article class="price-card">
          <p class="eyebrow">BUSINESS SCALE</p>
          <h3>Tailored support</h3>
          <p>For businesses with specific volumes, workflows or operational needs.</p>
          <div class="page-price"><strong>Custom</strong><span>scope and pricing</span></div>
          <a class="button button-light price-button" href="/contact" @click.prevent="navigate('/contact')">Talk with our team <span>↗</span></a>
          <ul><li>Business needs review</li><li>Volume-based discussion</li><li>Support expectations</li></ul>
        </article>
      </div>
    </section>
    <section class="section-wrap volume-section">
      <div>
        <p class="eyebrow">PREPARE FOR A QUOTE</p>
        <h2>Share your expected<br /><span>monthly card volume.</span></h2>
        <p>This guide does not calculate fees. It helps you start a more useful pricing conversation.</p>
      </div>
      <div class="volume-card">
        <label for="volume-range">Estimated monthly card volume</label>
        <strong>${{ pricingVolume.toLocaleString('en-US') }}</strong>
        <input id="volume-range" v-model.number="pricingVolume" type="range" min="5000" max="500000" step="5000" />
        <div class="volume-range-labels"><span>$5,000</span><span>$500,000+</span></div>
        <a class="text-link" href="/contact" @click.prevent="navigate('/contact')">Request a tailored quote <span>↗</span></a>
      </div>
    </section>
    <section class="section-wrap quote-faq">
      <div>
        <p class="eyebrow">BEFORE WE TALK</p>
        <h2>What affects a<br /><span>processing quote?</span></h2>
      </div>
      <div class="quote-factors">
        <article><b>01</b><div><h3>Where you operate</h3><p>Markets, settlement needs and business location can affect availability and pricing.</p></div></article>
        <article><b>02</b><div><h3>How customers pay</h3><p>Share the checkout, payment methods and transaction profile you expect.</p></div></article>
        <article><b>03</b><div><h3>What you need to connect</h3><p>Tell us about your website, platform and operational workflow.</p></div></article>
      </div>
    </section>
    <section class="inner-cta">
      <p class="eyebrow">A CLEARER QUOTE STARTS WITH A CONVERSATION</p>
      <h2>Tell us what you're<br /><span>building.</span></h2>
      <a class="button button-cream" href="/contact" @click.prevent="navigate('/contact')">Contact Syncom <span class="button-arrow">↗</span></a>
    </section>
  </main>
</template>
