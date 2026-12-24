<script setup>
// Shared layout for the legal pages (Legal Disclaimer, Terms, Privacy Policy, Cookies).
// Head (eyebrow, title, optional "Last updated", lead) + a sticky table of contents beside the reading column.
// `doc.html` is the verbatim legal text from metaxpayments.com, sanitised at build time (see content/*.js).
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { navigate } from '@/pages/LandingPages/nav'
import { LEGAL_PAGES } from './legalPages.js'

const props = defineProps({
  doc: { type: Object, required: true },
  path: { type: String, required: true },
})

const related = LEGAL_PAGES.filter((p) => p.path !== props.path)
const activeId = ref(props.doc.toc[0]?.id ?? '')
const tocOpen = ref(false)
const bodyEl = ref(null)
const chipsEl = ref(null)

// A heading counts as "being read" once it is within this distance of the top of the window. A TOC click
// lands its heading about 200px down (html scroll-padding-top + the h2 scroll-margin-top), so the line sits
// below that, otherwise the clicked entry would not light up.
const ACTIVE_LINE = 260
let raf = 0
// While a TOC click is scrolling the page, keep its entry highlighted (no flicker through the sections between).
let lockId = ''
let lockTimer = 0
function unlock() {
  lockId = ''
  clearTimeout(lockTimer)
  window.removeEventListener('scrollend', unlock)
  updateActive()
}
function updateActive() {
  raf = 0
  if (lockId) {
    activeId.value = lockId
    return
  }
  const heads = bodyEl.value ? bodyEl.value.querySelectorAll('h2[id]') : []
  let current = props.doc.toc[0]?.id ?? ''
  for (const h of heads) {
    if (h.getBoundingClientRect().top - ACTIVE_LINE <= 0) current = h.id
    else break
  }
  // At the very bottom of the page, the last section is the active one.
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2 && heads.length) {
    const last = heads[heads.length - 1]
    if (last.getBoundingClientRect().top < window.innerHeight) current = last.id
  }
  activeId.value = current
}
function onScroll() {
  if (!raf) raf = requestAnimationFrame(updateActive)
}

async function goTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (tocOpen.value) {
    // Collapse the mobile "On this page" panel first, so the scroll target is measured after the layout shift.
    tocOpen.value = false
    await nextTick()
    await new Promise((r) => requestAnimationFrame(r))
  }
  lockId = id
  activeId.value = id
  clearTimeout(lockTimer)
  window.removeEventListener('scrollend', unlock)
  window.addEventListener('scrollend', unlock, { once: true })
  lockTimer = setTimeout(unlock, 2500) // browsers without 'scrollend'
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  history.replaceState(history.state, '', `#${id}`)
}

// Links inside the document text to its own sections (href="#id") scroll like the TOC does.
function onBodyClick(e) {
  const a = e.target.closest('a[href^="#"]')
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return
  const id = decodeURIComponent(a.getAttribute('href').slice(1))
  if (!document.getElementById(id)) return
  e.preventDefault()
  goTo(id)
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  // Deep link (e.g. /privacy-policy#8-individual-rights) after a hard reload.
  const hash = decodeURIComponent(window.location.hash.slice(1))
  if (hash && document.getElementById(hash)) {
    requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ block: 'start' }))
  }
  updateActive()
  // Phone tab row: bring the current page's tab into view (horizontal scroll of the row only).
  const row = chipsEl.value
  const cur = row && row.querySelector('.is-current')
  if (row && cur && row.scrollWidth > row.clientWidth) {
    row.scrollLeft = Math.max(0, cur.offsetLeft - row.offsetLeft - (row.clientWidth - cur.offsetWidth) / 2)
  }
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  window.removeEventListener('scrollend', unlock)
  clearTimeout(lockTimer)
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <main class="mx-page mx-legal">
    <header class="mx-legal__head">
      <div v-appear class="mx-legal__head-inner">
        <p class="mx-eyebrow">Legal</p>
        <h1 class="mx-h1 mx-legal__title">{{ doc.title }}</h1>
        <p v-if="doc.updated" class="mx-legal__updated">Last updated: {{ doc.updated }}</p>
        <p class="mx-lead mx-legal__lead">{{ doc.lead }}</p>
      </div>
    </header>

    <div class="mx-legal__layout">
      <aside class="mx-legal__aside">
        <nav class="mx-legal__toc" aria-label="On this page">
          <p class="mx-legal__toc-title">On This Page</p>
          <ol class="mx-legal__toc-list">
            <li v-for="item in doc.toc" :key="item.id">
              <a
                :href="`#${item.id}`"
                class="mx-legal__toc-link"
                :class="{ 'is-active': activeId === item.id }"
                :aria-current="activeId === item.id ? 'location' : undefined"
                @click.prevent="goTo(item.id)"
              >{{ item.label }}</a>
            </li>
          </ol>

          <p class="mx-legal__toc-title mx-legal__pages-title">Legal Pages</p>
          <ul class="mx-legal__pages">
            <li v-for="p in LEGAL_PAGES" :key="p.path">
              <a
                :href="p.path"
                class="mx-legal__page"
                :class="{ 'is-current': p.path === path }"
                :aria-current="p.path === path ? 'page' : undefined"
                @click.prevent="p.path !== path && navigate(p.path)"
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><path d="M4 1.75h5.5L12.5 4.75v9.5H4z" /><path d="M9.25 1.75v3.25h3.25M6 8h4.5M6 10.75h4.5" /></svg>
                <span>{{ p.label }}</span>
              </a>
            </li>
          </ul>
        </nav>

        <nav ref="chipsEl" class="mx-legal__pages-mobile" aria-label="Legal pages">
          <a
            v-for="p in LEGAL_PAGES"
            :key="p.path"
            :href="p.path"
            class="mx-legal__chip"
            :class="{ 'is-current': p.path === path }"
            :aria-current="p.path === path ? 'page' : undefined"
            @click.prevent="p.path !== path && navigate(p.path)"
          >{{ p.label }}</a>
        </nav>

        <details class="mx-legal__toc-mobile" :open="tocOpen" @toggle="tocOpen = $event.target.open">
          <summary>
            <span>On This Page</span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
          </summary>
          <ol class="mx-legal__toc-list">
            <li v-for="item in doc.toc" :key="item.id">
              <a
                :href="`#${item.id}`"
                class="mx-legal__toc-link"
                :class="{ 'is-active': activeId === item.id }"
                @click.prevent="goTo(item.id)"
              >{{ item.label }}</a>
            </li>
          </ol>
        </details>
      </aside>

      <article ref="bodyEl" class="mx-legal__body" v-html="doc.html" @click="onBodyClick"></article>
    </div>

    <nav class="mx-legal__related" aria-label="Related legal pages">
      <p class="mx-legal__related-title">Related Legal Pages</p>
      <div class="mx-legal__related-row">
        <a
          v-for="p in related"
          :key="p.path"
          class="mx-legal__related-link"
          :href="p.path"
          @click.prevent="navigate(p.path)"
        >
          <span>{{ p.label }}</span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3.5 8h9M8.5 4l4 4-4 4" /></svg>
        </a>
      </div>
    </nav>
  </main>
</template>

<style scoped>
.mx-legal {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  font-family: var(--mx-font);
  color: var(--mx-body);
}
.mx-legal *,
.mx-legal *::before,
.mx-legal *::after { box-sizing: border-box; }

/* ---------- head ---------- */
.mx-legal__head {
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 96px 40px 0;
}
.mx-legal__head-inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  width: 100%;
  max-width: 1200px;
}
.mx-legal__title { max-width: 900px; font-size: 72px; }
.mx-legal__updated {
  margin: 0;
  color: var(--mx-muted);
  font-size: 14px;
  line-height: 1.5;
}
.mx-legal__lead { max-width: 720px; }

/* ---------- layout ---------- */
.mx-legal__layout {
  display: grid;
  grid-template-columns: 280px minmax(0, 720px);
  justify-content: space-between;
  gap: 64px;
  width: 100%;
  max-width: calc(1200px + 80px);
  margin-top: 72px;
  padding: 48px 40px 0;
  box-shadow: inset 0 1px 0 var(--mx-line);
  background-clip: content-box;
}
.mx-legal__aside { position: relative; }
.mx-legal__toc {
  position: sticky;
  top: 110px;
  max-height: calc(100vh - 140px);
  overflow-y: auto;
  padding-right: 8px;
  scrollbar-width: thin;
}
.mx-legal__toc-title {
  margin: 0 0 12px;
  color: var(--mx-ink);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: -0.012em;
}
.mx-legal__toc-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border-left: 1px solid var(--mx-line-strong);
}
.mx-legal__toc-link {
  display: block;
  margin-left: -1px;
  padding: 7px 0 7px 14px;
  border-left: 2px solid transparent;
  color: var(--mx-muted);
  font-size: 14px;
  line-height: 1.45;
  letter-spacing: -0.012em;
  text-decoration: none;
  transition: color 0.24s var(--mx-ease), border-color 0.24s var(--mx-ease);
}
.mx-legal__toc-link:hover { color: var(--mx-ink); }
.mx-legal__toc-link.is-active {
  border-left-color: var(--mx-brand);
  color: var(--mx-brand);
  font-weight: 500;
}
.mx-legal__pages-title {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--mx-line);
}
.mx-legal__pages {
  display: grid;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.mx-legal__page {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 12px;
  color: var(--mx-body);
  font-size: 14px;
  line-height: 1.3;
  letter-spacing: -0.012em;
  text-decoration: none;
  transition: background-color 0.24s var(--mx-ease), color 0.24s var(--mx-ease);
}
.mx-legal__page svg { width: 16px; height: 16px; flex: none; color: var(--mx-muted); transition: color 0.24s var(--mx-ease); }
.mx-legal__page:hover { background-color: var(--mx-offwhite); color: var(--mx-ink); }
.mx-legal__page.is-current {
  background-color: var(--mx-brand-tint);
  color: var(--mx-brand);
  font-weight: 500;
  cursor: default;
}
.mx-legal__page.is-current svg,
.mx-legal__page:hover svg { color: var(--mx-brand); }
.mx-legal__pages-mobile { display: none; }
.mx-legal__toc-mobile { display: none; }

/* ---------- reading column ---------- */
.mx-legal__body {
  min-width: 0;
  max-width: 720px;
  color: var(--mx-body);
  font-size: 16px;
  line-height: 1.7;
  letter-spacing: -0.01em;
  overflow-wrap: break-word;
}
.mx-legal__body :deep(h2) {
  margin: 56px 0 16px;
  scroll-margin-top: 110px;
  color: var(--mx-ink);
  font-size: 28px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.03em;
}
.mx-legal__body :deep(h2:first-child) { margin-top: 0; }
.mx-legal__body :deep(h3) {
  margin: 36px 0 10px;
  scroll-margin-top: 110px;
  color: var(--mx-ink);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.02em;
}
.mx-legal__body :deep(h4) {
  margin: 24px 0 6px;
  scroll-margin-top: 110px;
  color: var(--mx-ink);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: -0.012em;
}
.mx-legal__body :deep(h2 + h3) { margin-top: 20px; }
.mx-legal__body :deep(p) { margin: 0 0 16px; }
.mx-legal__body :deep(ul),
.mx-legal__body :deep(ol) { margin: 0 0 16px; padding-left: 24px; }
.mx-legal__body :deep(ul) { list-style: disc; }
.mx-legal__body :deep(ol) { list-style: decimal; }
.mx-legal__body :deep(li ul) { list-style: circle; }
.mx-legal__body :deep(li) { margin: 0 0 8px; padding-left: 4px; }
.mx-legal__body :deep(li > ul),
.mx-legal__body :deep(li > ol) { margin: 8px 0 0; }
.mx-legal__body :deep(li::marker) { color: var(--mx-brand-soft); }
.mx-legal__body :deep(strong) { color: var(--mx-ink); font-weight: 600; }
.mx-legal__body :deep(a) {
  color: var(--mx-brand);
  text-decoration: underline;
  text-decoration-color: var(--mx-brand-a30);
  text-underline-offset: 3px;
  transition: text-decoration-color 0.24s var(--mx-ease);
}
.mx-legal__body :deep(a:hover) { text-decoration-color: var(--mx-brand); }
.mx-legal__body :deep(.mx-legal-center) { text-align: center; }
.mx-legal__body :deep(.mx-legal-bold) { color: var(--mx-ink); font-weight: 600; }
.mx-legal__body :deep(.mx-legal-indent) { margin-left: 24px; }
.mx-legal__body :deep(table) {
  width: 100%;
  margin: 0 0 20px;
  border-collapse: collapse;
  font-size: 15px;
  line-height: 1.55;
}
.mx-legal__body :deep(th),
.mx-legal__body :deep(td) {
  padding: 10px 12px;
  border-bottom: 1px solid var(--mx-line);
  text-align: left;
  vertical-align: top;
}
.mx-legal__body :deep(th) { color: var(--mx-ink); font-weight: 600; background-color: var(--mx-offwhite); }

/* ---------- related ---------- */
.mx-legal__related {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: calc(1200px + 80px);
  margin-top: 96px;
  padding: 0 40px;
}
.mx-legal__related-title {
  margin: 0;
  padding-top: 32px;
  border-top: 1px solid var(--mx-line);
  color: var(--mx-ink);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
}
.mx-legal__related-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.mx-legal__related-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 20px;
  border: 1px solid var(--mx-line-strong);
  border-radius: 14px;
  background-color: var(--mx-white);
  color: var(--mx-ink);
  font-size: 15px;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.012em;
  text-decoration: none;
  transition: background-color 0.24s var(--mx-ease), color 0.24s var(--mx-ease), border-color 0.24s var(--mx-ease);
}
.mx-legal__related-link svg { width: 16px; height: 16px; flex: none; transition: transform 0.24s var(--mx-ease); }
.mx-legal__related-link:hover { border-color: var(--mx-brand-a30); color: var(--mx-brand); background-color: var(--mx-brand-tint); }
.mx-legal__related-link:hover svg { transform: translateX(3px); }

/* ---------- tablet ---------- */
@media (max-width: 1199.98px) {
  .mx-legal__head { padding: 80px 32px 0; }
  .mx-legal__title { font-size: 60px; }
  .mx-legal__layout {
    grid-template-columns: minmax(0, 1fr);
    justify-content: center;
    gap: 32px;
    max-width: calc(720px + 64px);
    margin-top: 56px;
    padding: 40px 32px 0;
  }
  .mx-legal__head-inner { max-width: 720px; }
  .mx-legal__toc { display: none; }
  .mx-legal__pages-mobile {
    display: flex;
    gap: 8px;
    margin: 0 0 14px;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .mx-legal__pages-mobile::-webkit-scrollbar { display: none; }
  .mx-legal__chip {
    flex: none;
    padding: 9px 14px;
    border: 1px solid var(--mx-line-strong);
    border-radius: 999px;
    color: var(--mx-body);
    font-size: 14px;
    line-height: 1;
    white-space: nowrap;
    text-decoration: none;
  }
  .mx-legal__chip.is-current {
    border-color: var(--mx-brand);
    background-color: var(--mx-brand);
    color: var(--mx-white);
  }
  .mx-legal__toc-mobile {
    display: block;
    border: 1px solid var(--mx-line-strong);
    border-radius: 14px;
    background-color: var(--mx-white);
  }
  .mx-legal__toc-mobile summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 18px;
    color: var(--mx-ink);
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    list-style: none;
  }
  .mx-legal__toc-mobile summary::-webkit-details-marker { display: none; }
  .mx-legal__toc-mobile summary svg { width: 16px; height: 16px; transition: transform 0.24s var(--mx-ease); }
  .mx-legal__toc-mobile[open] summary svg { transform: rotate(180deg); }
  .mx-legal__toc-mobile .mx-legal__toc-list { margin: 0 18px 16px; }
  .mx-legal__related { max-width: calc(720px + 64px); padding: 0 32px; margin-top: 80px; }
}

/* ---------- phone ---------- */
@media (max-width: 809.98px) {
  .mx-legal__head { padding: 56px 20px 0; }
  .mx-legal__title { font-size: 40px; }
  .mx-legal__layout { margin-top: 40px; padding: 32px 20px 0; gap: 28px; }
  .mx-legal__body { font-size: 16px; }
  .mx-legal__body :deep(h2) { margin-top: 44px; font-size: 24px; }
  .mx-legal__body :deep(h3) { margin-top: 28px; font-size: 18px; }
  .mx-legal__body :deep(.mx-legal-indent) { margin-left: 12px; }
  .mx-legal__related { padding: 0 20px; margin-top: 64px; }
  .mx-legal__related-row { grid-template-columns: minmax(0, 1fr); }
}
</style>
