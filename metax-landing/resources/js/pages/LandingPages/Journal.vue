<script setup>
// Journal index, rebuilt from the template's /journal page (sections: Journal [Page Head, Featured Post, Posts],
// Newsletter). Appear effects from the template bundle (tween .8s ease [.23,1,.32,1], once):
//   eyebrow y18 delay 0, H1 .07, lead .14, Filters .21 (threshold 0); Featured Post y30 (threshold .1);
//   Posts grid y40 (threshold .1); Newsletter band y18. No word-split text effect on this page.
// Filters: clicking a pill updates ?category=<name> and swaps the grid instantly (as the template does);
// only the pills animate (background/colour .16s). The featured post always shows, like the template;
// the grid lists the other posts in the chosen category.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import JournalFeaturedCard from '@/components/journal/JournalFeaturedCard.vue'
import JournalNewsletter from '@/components/journal/JournalNewsletter.vue'
import JournalPostCard from '@/components/journal/JournalPostCard.vue'
import JournalDeck from '@/components/journal/JournalDeck.vue'
import { journalCategories, journalPosts } from '@/components/journal/posts.js'

const ALL = journalCategories[0]

const readCategory = () => {
  const value = new URLSearchParams(window.location.search).get('category')
  return journalCategories.includes(value) ? value : ALL
}

const active = ref(readCategory())
const featured = journalPosts.find((post) => post.featured)
const rest = journalPosts.filter((post) => !post.featured)

const gridPosts = computed(() => (active.value === ALL ? rest : rest.filter((post) => post.category === active.value)))
const isEmpty = computed(() => gridPosts.value.length === 0 && !(featured && featured.category === active.value))

function choose(category) {
  if (active.value === category) return
  active.value = category
  const url = new URL(window.location.href)
  if (category === ALL) url.searchParams.delete('category')
  else url.searchParams.set('category', category)
  window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`)
}

const syncFromUrl = () => {
  active.value = readCategory()
}

onMounted(() => window.addEventListener('popstate', syncFromUrl))
onBeforeUnmount(() => window.removeEventListener('popstate', syncFromUrl))
</script>

<template>
  <main class="mx-page mx-journal">
    <section class="mx-journal__section" data-section="journal">
      <div class="mx-journal__container">
        <header class="mx-journal__head">
          <div class="mx-journal__intro">
          <p v-appear class="mx-eyebrow">The Metax journal</p>
          <h1 v-appear="{ delay: 0.07 }" class="mx-cta-title mx-journal__title">Behind every transaction is a story.</h1>
          <p v-appear="{ delay: 0.14 }" class="mx-lead mx-journal__lead">
            At Metax, we’re redefining how the world moves money: smarter, faster and more connected than ever before.
          </p>
          <div v-appear="{ delay: 0.21 }" class="mx-journal__filters" role="group" aria-label="Filter posts by topic">
            <button
              v-for="category in journalCategories"
              :key="category"
              type="button"
              class="mx-journal__pill"
              :class="{ 'is-selected': active === category }"
              :aria-pressed="active === category"
              @click="choose(category)"
            >
              {{ category }}
            </button>
          </div>
          </div>
          <div v-appear="{ y: 24, delay: 0.12, duration: 1 }" class="mx-journal__visual">
            <JournalDeck />
          </div>
        </header>

        <div v-if="featured" v-appear="{ y: 30, amount: 0.1 }" class="mx-journal__featured">
          <JournalFeaturedCard :post="featured" />
        </div>

        <div v-appear="{ y: 40, amount: 0.1 }" class="mx-journal__posts">
          <JournalPostCard v-for="post in gridPosts" :key="post.slug" :post="post" />
          <p v-if="isEmpty" class="mx-journal__empty">No posts in this category yet</p>
        </div>
      </div>
    </section>

    <JournalNewsletter />
  </main>
</template>

<style scoped>
.mx-journal {
  display: flex;
  flex-direction: column;
  width: 100%;
  font-family: var(--mx-font);
  color: var(--mx-ink);
  font-feature-settings: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on;
  -webkit-font-smoothing: antialiased;
}
.mx-journal *,
.mx-journal *::before,
.mx-journal *::after {
  box-sizing: border-box;
}
.mx-journal__section {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 0 var(--mx-gutter);
}
.mx-journal__container {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1200px;
}
.mx-journal__head {
  display: flex;
  align-items: center;
  gap: 56px;
  width: 100%;
  padding: 72px 0 64px;
}
.mx-journal__intro {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  min-width: 0;
}
.mx-journal__visual { flex: none; width: 420px; }
@media (max-width: 1199.98px) {
  .mx-journal__head { flex-direction: column; align-items: stretch; gap: 40px; padding-top: 96px; }
  .mx-journal__visual { width: min(420px, 100%); margin: 0 auto; }
}
.mx-journal__title {
  width: 100%;
  max-width: 600px;
  color: var(--mx-ink);
}
.mx-journal__lead {
  width: 100%;
  max-width: 560px;
}
.mx-journal__filters {
  display: flex;
  flex-flow: row wrap;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
}
/* template "Filter" pill: 30px, padding 0 12, 13px/1 ls -.005em.
   Default: white + 1px inset line, body text; hover #f8f7f2; Selected: ink bg, paper text. Transition .16s. */
.mx-journal__pill {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: 30px;
  margin: 0;
  padding: 0 12px;
  border: 0;
  border-radius: 999px;
  background: var(--mx-white);
  box-shadow: inset 0 0 0 1px var(--mx-line-strong);
  color: var(--mx-body);
  font-family: var(--mx-font);
  font-size: 13px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -0.005em;
  white-space: pre;
  cursor: pointer;
  user-select: none;
  transition:
    background-color 0.16s cubic-bezier(0.23, 1, 0.32, 1),
    box-shadow 0.16s cubic-bezier(0.23, 1, 0.32, 1),
    color 0.16s cubic-bezier(0.23, 1, 0.32, 1);
}
.mx-journal__pill:hover {
  background: var(--mx-offwhite);
}
.mx-journal__pill.is-selected {
  background: var(--mx-ink);
  box-shadow: inset 0 0 0 1px transparent;
  color: var(--mx-paper);
}
.mx-journal__pill:focus-visible {
  outline: 2px solid var(--mx-brand);
  outline-offset: 2px;
}
.mx-journal__featured {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding-top: 40px;
}
.mx-journal__posts {
  display: grid;
  grid-template-columns: repeat(3, minmax(50px, 1fr));
  grid-auto-rows: min-content;
  justify-content: center;
  gap: 24px 16px;
  width: 100%;
  padding-top: 16px;
}
.mx-journal__empty {
  grid-column: 1 / -1;
  margin: 0;
  padding: 48px 0;
  color: var(--mx-ink);
  font-size: 17px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.02em;
  text-align: center;
}

@media (max-width: 1199.98px) {
  .mx-journal__posts { grid-template-columns: repeat(2, minmax(50px, 1fr)); }
}

@media (max-width: 809.98px) {
  .mx-journal__head {
    gap: 20px;
    padding: 56px 0 40px;
  }
  .mx-journal__posts { grid-template-columns: minmax(50px, 1fr); }
}
</style>
