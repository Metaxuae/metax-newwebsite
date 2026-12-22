<script setup>
import { ref, watch } from 'vue'
import SyncomLogo from './SyncomLogo.vue'
import { applicationPath, currentPage, navigate } from '@/pages/LandingPages/nav'

const menuOpen = ref(false)

watch(currentPage, () => {
  menuOpen.value = false
})
</script>

<template>
  <header class="site-header">
    <a class="brand" href="/" aria-label="Syncom CardProcessor home" @click.prevent="navigate('/')">
      <SyncomLogo />
    </a>
    <nav class="desktop-nav" aria-label="Main navigation">
      <a
        href="/"
        :class="{ 'is-active': currentPage === 'product' }"
        :aria-current="currentPage === 'product' ? 'page' : undefined"
        @click.prevent="navigate('/')"
      >Product</a>
      <a
        href="/pricing"
        :class="{ 'is-active': currentPage === 'pricing' }"
        :aria-current="currentPage === 'pricing' ? 'page' : undefined"
        @click.prevent="navigate('/pricing')"
      >Pricing</a>
      <a
        href="/journal"
        :class="{ 'is-active': currentPage === 'journal' }"
        :aria-current="currentPage === 'journal' ? 'page' : undefined"
        @click.prevent="navigate('/journal')"
      >Journal</a>
      <a
        href="/about"
        :class="{ 'is-active': currentPage === 'about' }"
        :aria-current="currentPage === 'about' ? 'page' : undefined"
        @click.prevent="navigate('/about')"
      >About</a>
      <a
        href="/contact"
        :class="{ 'is-active': currentPage === 'contact' }"
        :aria-current="currentPage === 'contact' ? 'page' : undefined"
        @click.prevent="navigate('/contact')"
      >Contact</a>
    </nav>
    <div class="header-actions">
      <a class="login-link" :href="applicationPath('/login')">Sign in</a>
      <a class="button button-primary header-cta" href="/contact" @click.prevent="navigate('/contact')">
        Open an account
        <span class="button-arrow" aria-hidden="true">
          <svg class="button-arrow-icon" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </a>
      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-label="Toggle navigation"
        @click="menuOpen = !menuOpen"
      >
        <span></span><span></span>
      </button>
    </div>
    <nav v-if="menuOpen" class="mobile-nav" aria-label="Mobile navigation">
      <a
        href="/"
        :class="{ 'is-active': currentPage === 'product' }"
        :aria-current="currentPage === 'product' ? 'page' : undefined"
        @click.prevent="navigate('/')"
      >Product</a>
      <a
        href="/pricing"
        :class="{ 'is-active': currentPage === 'pricing' }"
        :aria-current="currentPage === 'pricing' ? 'page' : undefined"
        @click.prevent="navigate('/pricing')"
      >Pricing</a>
      <a
        href="/journal"
        :class="{ 'is-active': currentPage === 'journal' }"
        :aria-current="currentPage === 'journal' ? 'page' : undefined"
        @click.prevent="navigate('/journal')"
      >Journal</a>
      <a
        href="/about"
        :class="{ 'is-active': currentPage === 'about' }"
        :aria-current="currentPage === 'about' ? 'page' : undefined"
        @click.prevent="navigate('/about')"
      >About</a>
      <a
        href="/contact"
        :class="{ 'is-active': currentPage === 'contact' }"
        :aria-current="currentPage === 'contact' ? 'page' : undefined"
        @click.prevent="navigate('/contact')"
      >Contact</a>
      <a :href="applicationPath('/login')">Sign in</a>
    </nav>
  </header>
</template>
