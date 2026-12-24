<script setup>
// Journal article, rebuilt from the template's /journal/<slug> page (sections: Post [Page Head, Article, Spacer],
// CTA). Centred head: "Back to Journal" link, category tag, H1 (60/52/38, max 720px), byline. Article column
// 720px: cover (380px, radius 26; phone 220px, radius 18) then rich text (p 18px/1.65, h2 30px/1.15 with 40px
// space above, lists, blockquote with a 3px brand bar). Appear effects (y 18, .8s ease [.23,1,.32,1], once):
// Back Link delay 0, H1 .07, Byline .14, Cover 0.
import { computed } from 'vue'
import JournalAvatar from '@/components/journal/JournalAvatar.vue'
import JournalCover from '@/components/journal/JournalCover.vue'
import JournalCta from '@/components/journal/JournalCta.vue'
import JournalTag from '@/components/journal/JournalTag.vue'
import { journalAuthor, journalPostBySlug } from '@/components/journal/posts.js'
import { currentPath, navigate } from './nav'

const post = computed(() => journalPostBySlug(currentPath.value.replace(/^\/journal\//, '')))
</script>

<template>
  <main v-if="post" class="mx-page mx-article">
    <section class="mx-article__section" data-section="post">
      <div class="mx-article__container">
        <header class="mx-article__head">
          <a v-appear class="mx-article__back" href="/journal" @click.prevent="navigate('/journal')">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path transform="translate(10.5 12)" d="M 9.75 0 L 0 0" />
                <path transform="translate(3.75 5.25)" d="M 6.75 0 L 0 6.75 L 6.75 13.5 Z" />
              </g>
            </svg>
            <span>Back to Journal</span>
          </a>
          <JournalTag :label="post.category" />
          <h1 v-appear="{ delay: 0.07 }" class="mx-cta-title mx-article__title">{{ post.title }}</h1>
          <div v-appear="{ delay: 0.14 }" class="mx-article__byline">
            <JournalAvatar :initials="journalAuthor.initials" large />
            <div class="mx-article__author">
              <span class="mx-article__name">{{ journalAuthor.name }}</span>
              <span class="mx-article__meta">
                <time v-if="post.date" :datetime="post.dateISO">{{ post.date }}</time>
                <span v-else>{{ journalAuthor.sub }}</span>
                <span class="mx-article__dot" aria-hidden="true"></span>
                <span>{{ post.readTime }}</span>
              </span>
            </div>
          </div>
        </header>

        <article class="mx-article__article">
          <div v-appear class="mx-article__cover">
            <JournalCover :tone="post.cover.tone" :icon="post.cover.icon" :photo="post.photo" eager />
          </div>
          <div class="mx-article__rich">
            <template v-for="(block, i) in post.body" :key="i">
              <p v-if="block.p" class="mx-article__p">
                <strong v-if="block.lead">{{ block.lead }}</strong>
                {{ block.p }}
                <a
                  v-if="block.link"
                  class="mx-article__link"
                  :href="block.link.href"
                  @click="block.link.href.startsWith('/') && ($event.preventDefault(), navigate(block.link.href))"
                >{{ block.link.label }}</a>
              </p>
              <h2 v-else-if="block.h2" class="mx-article__h2">{{ block.h2 }}</h2>
              <ul v-else-if="block.ul" class="mx-article__ul">
                <li v-for="item in block.ul" :key="item" class="mx-article__li">{{ item }}</li>
              </ul>
              <blockquote v-else-if="block.quote" class="mx-article__quote">
                <p>{{ block.quote }}</p>
              </blockquote>
            </template>
          </div>
        </article>

        <div class="mx-article__spacer" aria-hidden="true"></div>
      </div>
    </section>

    <JournalCta />
  </main>
</template>

<style scoped>
.mx-article {
  display: flex;
  flex-direction: column;
  width: 100%;
  font-family: var(--mx-font);
  color: var(--mx-ink);
  font-feature-settings: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on;
  -webkit-font-smoothing: antialiased;
}
.mx-article *,
.mx-article *::before,
.mx-article *::after {
  box-sizing: border-box;
}
.mx-article__section {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 0 var(--mx-gutter);
}
.mx-article__container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 1200px;
}
.mx-article__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: 100%;
  padding: 96px 0 40px;
}
.mx-article__back {
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  color: var(--mx-ink);
  font-size: 16px;
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: -0.01em;
  text-decoration: none;
  white-space: nowrap;
}
.mx-article__back svg {
  display: block;
  flex: none;
  width: 16px;
  height: 16px;
  color: var(--mx-brand);
}
.mx-article__back:focus-visible {
  outline: 2px solid var(--mx-brand);
  outline-offset: 3px;
  border-radius: 4px;
}
.mx-article__title {
  width: 100%;
  max-width: 720px;
  color: var(--mx-ink);
  text-align: center;
}
.mx-article__byline {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
}
.mx-article__author {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}
.mx-article__name {
  color: var(--mx-ink);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.mx-article__meta {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  color: var(--mx-muted);
  font-size: 14px;
  font-weight: 400;
  line-height: 1.4;
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.mx-article__dot {
  flex: none;
  width: 3px;
  height: 3px;
  border-radius: 999px;
  background: var(--mx-muted);
}
.mx-article__article {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 720px;
}
.mx-article__cover {
  width: 100%;
  height: 380px;
  overflow: hidden;
  overflow: clip;
  border-radius: 26px;
  will-change: transform;
}
.mx-article__rich {
  width: 100%;
}
/* Framer rich text: each block after the first gets its own style's paragraph spacing as margin-top
   (p 20px, h2 40px); the list keeps the body's 24px. */
.mx-article__p {
  margin: 20px 0 0;
  color: var(--mx-body);
  font-size: 18px;
  font-weight: 400;
  line-height: 1.65;
  letter-spacing: -0.015em;
}
.mx-article__link {
  color: var(--mx-brand);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.mx-article__p strong {
  font-weight: 700;
}
.mx-article__h2 {
  margin: 40px 0 0;
  color: var(--mx-ink);
  font-size: 30px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.04em;
}
.mx-article__h2 + .mx-article__p,
.mx-article__h2 + .mx-article__ul,
.mx-article__h2 + .mx-article__quote {
  margin-top: 20px;
}
.mx-article__ul {
  margin: 24px 0 0;
  padding: 0;
  list-style: disc;
}
.mx-article__li {
  margin: 0 0 0 1.2617em;
  padding: 0;
  list-style: disc outside;
  color: var(--mx-body);
  font-size: 18px;
  font-weight: 400;
  line-height: 1.65;
  letter-spacing: -0.015em;
}
.mx-article__quote {
  position: relative;
  margin: 20px 0 0;
  padding: 24px 32px 24px 35px;
  border-radius: 0 18px 18px 0;
  background: var(--mx-white);
}
.mx-article__quote::before {
  content: ' ';
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 3px;
  height: 100%;
  border-radius: 1px;
  background: var(--mx-brand);
}
.mx-article__quote p {
  margin: 0;
  color: #999999;
  font-size: 16px;
  font-style: italic;
  /* only upright Inter files are self-hosted: allow the browser's oblique for the quote */
  font-synthesis: style;
  font-weight: 400;
  line-height: 1.8;
  letter-spacing: 0;
}
.mx-article__rich > :first-child {
  margin-top: 0;
}
.mx-article__spacer {
  flex: none;
  width: 100%;
  height: 96px;
}

@media (max-width: 809.98px) {
  .mx-article__head {
    gap: 20px;
    padding: 56px 0 40px;
  }
  .mx-article__cover {
    height: 220px;
    border-radius: 18px;
  }
  .mx-article__p,
  .mx-article__li {
    font-size: 16.5px;
  }
  .mx-article__h2 { font-size: 25px; }
  .mx-article__spacer { height: 72px; }
}
</style>
