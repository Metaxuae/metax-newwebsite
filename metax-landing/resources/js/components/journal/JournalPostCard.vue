<script setup>
// Template "Post Card": white card (radius 18, padding 12/12/24, gap 20), 200px cover (radius 12),
// body (tag, 21px title, 15px excerpt) and a meta row (avatar, author, dot, read time).
// Hover (template whileHover): y -3, tween .24s ease [.23,1,.32,1].
import JournalAvatar from './JournalAvatar.vue'
import JournalCover from './JournalCover.vue'
import JournalTag from './JournalTag.vue'
import { journalAuthor, journalPostPath } from './posts.js'
import { navigate } from '@/pages/LandingPages/nav'

const props = defineProps({
  post: { type: Object, required: true },
})

function open(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return
  event.preventDefault()
  navigate(journalPostPath(props.post))
}
</script>

<template>
  <a class="mx-jcard" :href="journalPostPath(post)" @click="open">
    <div class="mx-jcard__cover">
      <JournalCover :tone="post.cover.tone" :icon="post.cover.icon" :photo="post.photo" />
    </div>
    <div class="mx-jcard__body">
      <JournalTag :label="post.category" />
      <h3 class="mx-jcard__title">{{ post.title }}</h3>
      <p class="mx-jcard__excerpt">{{ post.excerpt }}</p>
    </div>
    <div class="mx-jcard__meta">
      <JournalAvatar :initials="journalAuthor.initials" />
      <span class="mx-jcard__metatext">{{ journalAuthor.name }}</span>
      <span class="mx-jcard__dot" aria-hidden="true"></span>
      <time v-if="post.date" class="mx-jcard__metatext" :datetime="post.dateISO">{{ post.date }}</time>
      <span v-else class="mx-jcard__metatext">{{ post.readTime }}</span>
    </div>
  </a>
</template>

<style scoped>
.mx-jcard {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: start;
  gap: 20px;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 12px 12px 24px;
  border-radius: 18px;
  background: var(--mx-white);
  box-shadow:
    inset 0 0 0 1px var(--mx-line),
    0 1px 2px 0 #34280a0d,
    0 8px 24px -12px #34280a1a;
  color: inherit;
  text-decoration: none;
  cursor: pointer;
  will-change: transform;
  transition: transform 0.24s cubic-bezier(0.23, 1, 0.32, 1);
}
.mx-jcard:hover {
  transform: translateY(-3px);
}
.mx-jcard:focus-visible {
  outline: 2px solid var(--mx-brand);
  outline-offset: 3px;
}
.mx-jcard__cover {
  flex: none;
  width: 100%;
  height: 200px;
  overflow: hidden;
  overflow: clip;
  border-radius: 12px;
  will-change: transform;
}
.mx-jcard__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  box-sizing: border-box;
  width: 100%;
  padding: 0 12px;
}
.mx-jcard__title {
  width: 100%;
  margin: 0;
  color: var(--mx-ink);
  font-size: 21px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.03em;
}
.mx-jcard__excerpt {
  width: 100%;
  margin: 0;
  color: var(--mx-body);
  font-size: 15px;
  font-weight: 400;
  line-height: 1.6;
  letter-spacing: -0.015em;
}
.mx-jcard__meta {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  box-sizing: border-box;
  padding: 0 12px;
}
.mx-jcard__metatext {
  flex: none;
  color: var(--mx-body);
  font-size: 13.5px;
  font-weight: 400;
  line-height: 1.4;
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.mx-jcard__dot {
  flex: none;
  width: 3px;
  height: 3px;
  border-radius: 999px;
  background: var(--mx-muted);
}

@media (prefers-reduced-motion: reduce) {
  .mx-jcard { transition: none; }
  .mx-jcard:hover { transform: none; }
}
</style>
