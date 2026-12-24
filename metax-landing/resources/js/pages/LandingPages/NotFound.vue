<script setup>
// 404 page: shown for any unknown path (served with a real 404 status by .htaccess in production).
import { navigate } from '@/pages/LandingPages/nav'

const links = [
  { label: 'Home', path: '/' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Journal', path: '/journal' },
  { label: 'Contact', path: '/contact' },
]
</script>

<template>
  <main class="mx-404">
    <div class="mx-404__inner" v-appear="{ y: 18 }">
      <p class="mx-eyebrow">Error 404</p>
      <h1 class="mx-h1">Page not found.</h1>
      <p class="mx-lead mx-404__lead">The page you are looking for does not exist or has moved. Try one of these instead.</p>
      <nav class="mx-404__links" aria-label="Helpful links">
        <a
          v-for="link in links"
          :key="link.path"
          class="mx-404__link"
          :href="link.path"
          @click.prevent="navigate(link.path)"
        >{{ link.label }}</a>
      </nav>
    </div>
  </main>
</template>

<style scoped>
.mx-404 {
  display: flex;
  justify-content: center;
  padding: 160px var(--mx-gutter) 96px;
}
.mx-404__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  max-width: 640px;
  text-align: center;
}
.mx-404__lead { margin: 0; color: var(--mx-body); }
.mx-404__links { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; padding-top: 12px; }
.mx-404__link {
  display: inline-flex;
  align-items: center;
  height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  background: var(--mx-white);
  color: var(--mx-ink);
  font-size: 15px;
  font-weight: 500;
  box-shadow: 0 1px 2px 0 var(--mx-shadow-tint);
  transition: background-color 0.24s var(--mx-ease);
}
.mx-404__link:hover { background: var(--mx-offwhite); }
@media (max-width: 809.98px) { .mx-404 { padding: 120px var(--mx-gutter) 72px; } }
</style>
