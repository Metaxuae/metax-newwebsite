<script setup>
import { computed, ref } from 'vue'
import { navigate } from './nav'

const activeJournalCategory = ref('All')
const journalCategories = ['All', 'Product', 'Payments', 'Guides', 'Company']
const journalPosts = [
  {
    category: 'Payments',
    title: 'A practical checklist for a smoother online checkout',
    excerpt: 'A useful place to start when reviewing the payment step in your customer journey.',
    readTime: '5 min read',
    featured: true,
    tone: 'sage',
  },
  {
    category: 'Guides',
    title: 'What to prepare before choosing a payment processor',
    excerpt: 'Questions about markets, payment flows and operations to bring to an early conversation.',
    readTime: '6 min read',
    featured: false,
    tone: 'lavender',
  },
  {
    category: 'Product',
    title: 'Understanding the stages of a card payment',
    excerpt: 'A plain-language overview of what happens from checkout through transaction review.',
    readTime: '4 min read',
    featured: false,
    tone: 'peach',
  },
  {
    category: 'Guides',
    title: 'Payment reports: the details teams should look for',
    excerpt: 'A quick guide to reading payment activity and preparing useful reconciliation notes.',
    readTime: '5 min read',
    featured: false,
    tone: 'blue',
  },
  {
    category: 'Company',
    title: 'How Syncom approaches payment partnerships',
    excerpt: 'The principles we bring to conversations about payment infrastructure and support.',
    readTime: '3 min read',
    featured: false,
    tone: 'sand',
  },
]

const filteredJournalPosts = computed(() =>
  activeJournalCategory.value === 'All'
    ? journalPosts
    : journalPosts.filter((post) => post.category === activeJournalCategory.value),
)
</script>

<template>
  <main class="content-page journal-page">
    <section class="inner-hero section-wrap">
      <p class="eyebrow">THE SYNCOM JOURNAL</p>
      <h1>Notes on building <span>better payment flows.</span></h1>
      <p>Practical ideas for businesses thinking about card processing, checkout and payment operations.</p>
    </section>
    <section class="section-wrap journal-content">
      <div class="journal-toolbar">
        <div class="journal-categories" role="group" aria-label="Filter journal by topic">
          <button
            v-for="category in journalCategories"
            :key="category"
            type="button"
            :aria-pressed="activeJournalCategory === category"
            :class="{ active: activeJournalCategory === category }"
            @click="activeJournalCategory = category"
          >
            {{ category }}
          </button>
        </div>
        <span>{{ filteredJournalPosts.length }} articles</span>
      </div>
      <div class="journal-grid">
        <article
          v-for="post in filteredJournalPosts"
          :key="post.title"
          class="journal-card"
          :class="[`journal-${post.tone}`, { 'journal-featured': post.featured && activeJournalCategory === 'All' }]"
        >
          <div class="journal-card-art" aria-hidden="true">
            <div class="journal-art-window">
              <span class="journal-art-mark">S</span>
              <span class="journal-art-lines"><i></i><i></i><i></i></span>
              <span class="journal-art-arrow">↗</span>
            </div>
            <span class="journal-art-orbit"></span>
          </div>
          <div class="journal-card-copy">
            <p class="eyebrow">{{ post.category }} <span>·</span> {{ post.readTime }}</p>
            <h2>{{ post.title }}</h2>
            <p>{{ post.excerpt }}</p>
            <span class="journal-read">From the Syncom editorial team <span>↗</span></span>
          </div>
        </article>
      </div>
      <p v-if="filteredJournalPosts.length === 0" class="journal-empty">No articles in this topic yet.</p>
      <p class="journal-disclaimer">These are draft editorial previews. Article content and publication dates can be added before launch.</p>
    </section>
    <section class="inner-cta">
      <p class="eyebrow">HAVE A QUESTION ABOUT PAYMENTS?</p>
      <h2>Let's talk about<br /><span>your setup.</span></h2>
      <a class="button button-cream" href="/contact" @click.prevent="navigate('/contact')">Contact Syncom <span class="button-arrow">↗</span></a>
    </section>
  </main>
</template>
