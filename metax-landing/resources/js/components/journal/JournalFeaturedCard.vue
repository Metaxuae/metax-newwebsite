<script setup>
// Template "Featured Card": white card (radius 26), row on desktop (cover flex 7 / body flex 5, 420px tall),
// column on tablet (cover 280px, body padding 32) and phone (cover 200px, body padding 24).
// Cover = Forest gradient with a photo on top. The photo is scrubbed scale 1.3 -> 1 (Framer onScrollTarget,
// ref = Cover Wrap, viewport threshold 1): progress runs from the moment the cover enters the viewport
// (clamped to scroll 0) until its bottom reaches the viewport bottom. Measured live at 1440x900:
// scroll 0 -> 1.3, 50 -> 1.139, >= 94 -> 1.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import JournalAvatar from './JournalAvatar.vue'
import JournalCover from './JournalCover.vue'
import JournalTag from './JournalTag.vue'
import { journalAuthor, journalPostPath } from './posts.js'
import { prefersReducedMotion, scroll } from '@/motion/index.js'
import { navigate } from '@/pages/LandingPages/nav'

const props = defineProps({
  post: { type: Object, required: true },
})

const wrap = ref(null)
const photo = ref(null)
let stopScroll = null

const pageTop = (el) => {
  let n = 0
  for (let r = el; r instanceof HTMLElement; r = r.offsetParent) n += r.offsetTop
  return n
}

function update() {
  const el = wrap.value
  if (!el || !photo.value) return
  const c = pageTop(el) - 1 - window.innerHeight
  const a = Math.max(c, 0)
  const b = Math.max(c + el.clientHeight, 0)
  const p = b <= a ? (window.scrollY >= b ? 1 : 0) : Math.min(1, Math.max(0, (window.scrollY - a) / (b - a)))
  photo.value.style.transform = `scale(${1.3 - 0.3 * p})`
}

function open(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return
  event.preventDefault()
  navigate(journalPostPath(props.post))
}

onMounted(() => {
  if (prefersReducedMotion()) {
    if (photo.value) photo.value.style.transform = 'none'
    return
  }
  update()
  stopScroll = scroll(() => update())
  window.addEventListener('resize', update)
})

onBeforeUnmount(() => {
  stopScroll?.()
  window.removeEventListener('resize', update)
})
</script>

<template>
  <a class="mx-jfeat" :href="journalPostPath(post)" @click="open">
    <div ref="wrap" class="mx-jfeat__cover">
      <JournalCover :tone="post.cover.tone" :icon="post.cover.icon" />
      <div v-if="post.photo" ref="photo" class="mx-jfeat__photo">
        <img :src="post.photo.src" :alt="post.photo.alt" decoding="async" />
      </div>
    </div>
    <div class="mx-jfeat__body">
      <div class="mx-jfeat__text">
        <JournalTag label="Featured" featured />
        <h2 class="mx-jfeat__title">{{ post.title }}</h2>
        <p class="mx-jfeat__excerpt">{{ post.excerpt }}</p>
      </div>
      <div class="mx-jfeat__byline">
        <JournalAvatar :initials="journalAuthor.initials" large />
        <span class="mx-jfeat__author">
          <span class="mx-jfeat__name">{{ journalAuthor.name }}</span>
          <time class="mx-jfeat__sub" :datetime="post.dateISO">{{ post.date }}</time>
        </span>
        <span class="mx-jfeat__dot" aria-hidden="true"></span>
        <span class="mx-jfeat__sub">{{ post.readTime }}</span>
      </div>
    </div>
  </a>
</template>

<style scoped>
.mx-jfeat {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  box-sizing: border-box;
  width: 100%;
  overflow: hidden;
  overflow: clip;
  border-radius: 26px;
  background: var(--mx-white);
  box-shadow:
    inset 0 0 0 1px var(--mx-line),
    0 1px 2px 0 #34280a0d,
    0 8px 24px -12px #34280a1a;
  color: inherit;
  text-decoration: none;
  cursor: pointer;
  will-change: transform;
}
.mx-jfeat:focus-visible {
  outline: 2px solid var(--mx-brand);
  outline-offset: 3px;
}
.mx-jfeat__cover {
  position: relative;
  flex: 7 0 0;
  width: 1px;
  height: 420px;
  overflow: hidden;
  overflow: clip;
}
.mx-jfeat__photo {
  position: absolute;
  inset: 0;
  transform: scale(1.3);
  will-change: transform;
}
.mx-jfeat__photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 50%;
}
.mx-jfeat__body {
  display: flex;
  flex: 5 0 0;
  flex-direction: column;
  align-items: flex-start;
  align-self: stretch;
  justify-content: space-between;
  box-sizing: border-box;
  width: 1px;
  padding: 48px;
}
.mx-jfeat__text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
}
.mx-jfeat__title {
  width: 100%;
  margin: 0;
  color: var(--mx-ink);
  font-size: 34px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.04em;
}
.mx-jfeat__excerpt {
  width: 100%;
  margin: 0;
  color: var(--mx-body);
  font-size: 16px;
  font-weight: 400;
  line-height: 1.55;
  letter-spacing: -0.015em;
}
.mx-jfeat__byline {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
}
.mx-jfeat__author {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}
.mx-jfeat__name {
  color: var(--mx-ink);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.mx-jfeat__sub {
  color: var(--mx-muted);
  font-size: 13.5px;
  font-weight: 400;
  line-height: 1.4;
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.mx-jfeat__dot {
  flex: none;
  width: 3px;
  height: 3px;
  border-radius: 999px;
  background: var(--mx-muted);
}

@media (max-width: 1199.98px) {
  .mx-jfeat { flex-direction: column; }
  .mx-jfeat__cover {
    flex: none;
    width: 100%;
    height: 280px;
  }
  .mx-jfeat__body {
    flex: none;
    align-self: auto;
    justify-content: flex-start;
    width: 100%;
    padding: 32px;
  }
}

@media (max-width: 809.98px) {
  .mx-jfeat__cover { height: 200px; }
  .mx-jfeat__body { padding: 24px; }
  .mx-jfeat__title { font-size: 26px; }
}
</style>
