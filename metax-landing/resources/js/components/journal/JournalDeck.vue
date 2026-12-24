<script setup>
// Journal hero visual: a live deck of real Journal articles.
// Five posts sit in a fanned 3D stack; every few seconds the front card flies off to the right and drops
// to the back, so the deck keeps shuffling. Hover pauses it; click the front card to read the article;
// arrows and dots move through the deck (arrow keys too). A thin progress bar shows the time to the next shuffle.
// Reduced motion: no auto-shuffle, cards still step on demand.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import JournalCover from './JournalCover.vue'
import JournalTag from './JournalTag.vue'
import { journalPostPath, journalPosts } from './posts.js'
import { navigate } from '@/pages/LandingPages/nav'

const posts = journalPosts.slice(0, 5)
const DWELL = 3600

const order = ref(posts.map((_, i) => i)) // order[0] is the front card
const leaving = ref(null)
const paused = ref(false)
const cycle = ref(0) // restarts the progress bar
let timer = 0
let reduced = false

const front = computed(() => order.value[0])
const slot = (i) => order.value.indexOf(i)

function cardStyle(i) {
  if (leaving.value === i) return { zIndex: 10 }
  const k = slot(i)
  return {
    zIndex: String(posts.length - k),
    '--k': k,
  }
}

function next() {
  if (leaving.value !== null) return
  const out = order.value[0]
  leaving.value = out
  setTimeout(() => {
    order.value = [...order.value.slice(1), out]
    leaving.value = null
  }, reduced ? 0 : 420)
  restart()
}
function prev() {
  if (leaving.value !== null) return
  order.value = [order.value[order.value.length - 1], ...order.value.slice(0, -1)]
  restart()
}
function goTo(i) {
  if (i === front.value) return
  const at = order.value.indexOf(i)
  order.value = [...order.value.slice(at), ...order.value.slice(0, at)]
  restart()
}

function restart() {
  clearTimeout(timer)
  cycle.value++
  if (reduced || paused.value) return
  timer = setTimeout(next, DWELL)
}
function pause() {
  paused.value = true
  clearTimeout(timer)
}
function resume() {
  paused.value = false
  restart()
}

function open(e, post) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
  e.preventDefault()
  navigate(journalPostPath(post))
}
function onKey(e) {
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    next()
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    prev()
  }
}

onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  restart()
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div
    class="mx-deck"
    :class="{ 'is-paused': paused }"
    role="region"
    aria-roledescription="carousel"
    aria-label="Latest from the Journal"
    @pointerenter="pause"
    @pointerleave="resume"
    @focusin="pause"
    @focusout="resume"
    @keydown="onKey"
  >
    <div class="mx-deck__stage">
      <a
        v-for="(p, i) in posts"
        :key="p.slug"
        class="mx-deck__card"
        :class="{ 'is-front': front === i && leaving !== i, 'is-leaving': leaving === i }"
        :style="cardStyle(i)"
        :href="journalPostPath(p)"
        :tabindex="front === i ? 0 : -1"
        :aria-hidden="front !== i"
        @click="open($event, p)"
      >
        <span class="mx-deck__cover">
          <img v-if="p.photo" :src="p.photo.src" :alt="''" loading="lazy" decoding="async" />
          <JournalCover v-else :tone="p.cover.tone" :icon="p.cover.icon" />
          <span class="mx-deck__badge">{{ p.featured ? 'Featured' : 'Latest' }}</span>
        </span>
        <span class="mx-deck__body">
          <JournalTag :label="p.category" />
          <b class="mx-deck__title">{{ p.title }}</b>
          <span class="mx-deck__meta">
            <span>{{ p.readTime }}</span>
            <span class="mx-deck__read">Read article
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12h15m0 0-5.25-5.25M19.5 12l-5.25 5.25" /></svg>
            </span>
          </span>
        </span>
      </a>
    </div>

    <div class="mx-deck__controls">
      <button type="button" class="mx-deck__arrow" aria-label="Previous article" @click="prev">
        <svg viewBox="0 0 24 24"><path d="M19.5 12h-15m0 0 5.25-5.25M4.5 12l5.25 5.25" /></svg>
      </button>
      <div class="mx-deck__dots">
        <button
          v-for="(p, i) in posts"
          :key="p.slug"
          type="button"
          class="mx-deck__dot"
          :class="{ 'is-on': front === i }"
          :aria-label="`Show: ${p.title}`"
          :aria-current="front === i"
          @click="goTo(i)"
        >
          <i v-if="front === i" :key="cycle" class="mx-deck__fill"></i>
        </button>
      </div>
      <button type="button" class="mx-deck__arrow" aria-label="Next article" @click="next">
        <svg viewBox="0 0 24 24"><path d="M4.5 12h15m0 0-5.25-5.25M19.5 12l-5.25 5.25" /></svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
.mx-deck {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
  width: 100%;
}
.mx-deck__stage {
  position: relative;
  width: 100%;
  max-width: 380px;
  height: 400px;
  perspective: 1200px;
}
.mx-deck__card {
  --k: 0;
  position: absolute;
  inset: 40px 0 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 20px;
  background: var(--mx-white);
  box-shadow: inset 0 0 0 1px var(--mx-line), 0 30px 50px -30px rgba(33, 16, 47, 0.45);
  color: var(--mx-ink);
  text-decoration: none;
  /* fanned stack: each card behind sits higher, smaller, tilted alternately and dimmer */
  transform:
    translateY(calc(var(--k) * -16px))
    scale(calc(1 - var(--k) * 0.05))
    rotate(calc(var(--k) * -1.8deg));
  filter: brightness(calc(1 - var(--k) * 0.04));
  opacity: calc(1 - max(var(--k) - 2, 0) * 0.5);
  transition:
    transform 0.6s cubic-bezier(0.22, 1, 0.36, 1),
    filter 0.6s ease,
    opacity 0.4s ease,
    box-shadow 0.3s ease;
  pointer-events: none;
}
.mx-deck__card.is-front {
  pointer-events: auto;
  cursor: pointer;
}
.mx-deck__card.is-front:hover {
  transform: translateY(-4px);
  box-shadow: inset 0 0 0 1px rgba(84, 42, 116, 0.25), 0 36px 60px -30px rgba(84, 42, 116, 0.6);
}
.mx-deck__card.is-front:focus-visible { outline: 2px solid var(--mx-brand); outline-offset: 3px; }
.mx-deck__card.is-leaving {
  transform: translateX(115%) translateY(-30px) rotate(14deg);
  opacity: 0;
  transition: transform 0.42s cubic-bezier(0.55, 0, 0.75, 0.3), opacity 0.42s ease;
}

.mx-deck__cover {
  position: relative;
  flex: none;
  display: block;
  height: 172px;
  margin: 10px 10px 0;
  overflow: hidden;
  border-radius: 13px;
  background: var(--mx-surface);
}
.mx-deck__cover img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.mx-deck__badge {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 4px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.9);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  color: var(--mx-brand);
  font-family: var(--mx-mono);
  font-size: 10.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.mx-deck__body {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding: 18px 20px 18px;
}
.mx-deck__title {
  display: -webkit-box;
  overflow: hidden;
  font-size: 19px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.025em;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}
.mx-deck__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin-top: auto;
  color: var(--mx-muted);
  font-size: 13px;
}
.mx-deck__read {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--mx-brand);
  font-weight: 600;
}
.mx-deck__read svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.25s var(--mx-ease);
}
.mx-deck__card.is-front:hover .mx-deck__read svg { transform: translateX(3px); }

.mx-deck__controls { display: flex; align-items: center; gap: 14px; }
.mx-deck__arrow {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--mx-white);
  box-shadow: inset 0 0 0 1px var(--mx-line-strong);
  color: var(--mx-ink);
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
}
.mx-deck__arrow:hover { background: var(--mx-brand); color: #fff; }
.mx-deck__arrow:focus-visible { outline: 2px solid var(--mx-brand); outline-offset: 2px; }
.mx-deck__arrow svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.mx-deck__dots { display: flex; align-items: center; gap: 6px; }
.mx-deck__dot {
  position: relative;
  width: 8px;
  height: 8px;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 999px;
  background: rgba(84, 42, 116, 0.2);
  cursor: pointer;
  transition: width 0.35s var(--mx-ease);
}
.mx-deck__dot.is-on { width: 34px; }
.mx-deck__dot:focus-visible { outline: 2px solid var(--mx-brand); outline-offset: 2px; }
.mx-deck__fill {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--mx-brand);
  transform-origin: left center;
  animation: mx-deck-fill 3.6s linear forwards;
}
.mx-deck.is-paused .mx-deck__fill { animation-play-state: paused; }
@keyframes mx-deck-fill {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

@media (prefers-reduced-motion: reduce) {
  .mx-deck__card { transition: none; }
  .mx-deck__fill { animation: none; transform: none; }
}
</style>
