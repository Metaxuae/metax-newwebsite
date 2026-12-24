<script setup>
// Template "Newsletter" block: white band (radius 26, padding 40/48; tablet 32; phone 24, radius 18, stacked),
// H2 (max 460px) and a form (max 440px): 48px email input (#f8f7f2 bg, 1px border, radius 12; focus = brand
// border + 4px brand/9% ring) and the "Primary" button (hover darker, .24s tween). Band appears y 18 (.8s).
// Front-end only: there is no newsletter service yet, so submitting sends nothing. After a valid email the
// button switches to the template's "Success" variant and says so honestly.
import { ref } from 'vue'

const email = ref('')
const done = ref(false)

function submit() {
  done.value = true
}
</script>

<template>
  <section class="mx-jnews" data-section="newsletter">
    <div class="mx-jnews__container">
      <div v-appear class="mx-jnews__band">
        <h2 class="mx-h2 mx-jnews__title">News and insights from Metax.</h2>
        <form class="mx-jnews__form" @submit.prevent="submit">
          <label class="mx-jnews__field">
            <span class="mx-jnews__sr">Email address</span>
            <input
              v-model="email"
              class="mx-jnews__input"
              type="email"
              name="email"
              required
              autocomplete="email"
              placeholder="you@company.com"
              :disabled="done"
            />
          </label>
          <button class="mx-jnews__btn" :class="{ 'is-done': done }" type="submit" :disabled="done">
            {{ done ? 'Coming soon' : 'Subscribe' }}
          </button>
          <p class="mx-jnews__sr" role="status">{{ done ? 'Our newsletter is not live yet, so nothing was sent.' : '' }}</p>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-jnews {
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  padding: 96px var(--mx-gutter) 0;
}
.mx-jnews *,
.mx-jnews *::before,
.mx-jnews *::after {
  box-sizing: border-box;
}
.mx-jnews__container {
  width: 100%;
  max-width: 1200px;
}
.mx-jnews__band {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 40px 48px;
  border-radius: 26px;
  background: var(--mx-white);
  box-shadow:
    inset 0 0 0 1px var(--mx-line),
    0 1px 2px 0 #34280a0d,
    0 8px 24px -12px #34280a1a;
}
.mx-jnews__title {
  flex: 1 0 0;
  width: 1px;
  max-width: 460px;
}
.mx-jnews__form {
  display: flex;
  flex: 1 0 0;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  width: 1px;
  max-width: 440px;
  margin: 0;
}
.mx-jnews__field {
  display: flex;
  flex: 1 0 0;
  flex-direction: column;
  width: 1px;
  margin: 0;
}
.mx-jnews__input {
  display: block;
  width: 100%;
  height: 48px;
  margin: 0;
  padding: 0 16px;
  border: 1px solid var(--mx-line-strong);
  border-radius: 12px;
  outline: none;
  background: var(--mx-offwhite);
  color: var(--mx-ink);
  font-family: var(--mx-font);
  font-size: 15px;
  font-weight: 400;
  line-height: 1.4;
  letter-spacing: 0;
  transition: border-color 0.2s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.2s cubic-bezier(0.23, 1, 0.32, 1);
  -webkit-appearance: none;
  appearance: none;
}
.mx-jnews__input::placeholder {
  color: var(--mx-muted);
  opacity: 1;
}
.mx-jnews__input:focus {
  border-color: var(--mx-brand);
  box-shadow: 0 0 0 4px var(--mx-brand-a07);
}
.mx-jnews__input:disabled {
  opacity: 1;
  color: var(--mx-body);
}
.mx-jnews__btn {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: 48px;
  margin: 0;
  padding: 0 24px;
  border: 0;
  border-radius: 999px;
  background: var(--mx-brand);
  color: #ffffff;
  font-family: var(--mx-font);
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.01em;
  white-space: pre;
  cursor: pointer;
  transition: background-color 0.24s cubic-bezier(0.23, 1, 0.32, 1);
}
.mx-jnews__btn:hover {
  background: var(--mx-brand-mid);
}
.mx-jnews__btn:focus-visible {
  outline: 2px solid var(--mx-brand);
  outline-offset: 3px;
}
.mx-jnews__btn.is-done {
  background: var(--mx-brand);
  cursor: default;
}
.mx-jnews__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 1199.98px) {
  .mx-jnews__band { padding: 32px; }
}

@media (max-width: 809.98px) {
  .mx-jnews { padding-top: 72px; }
  .mx-jnews__band {
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 24px;
    padding: 24px;
    border-radius: 18px;
  }
  .mx-jnews__title {
    flex: none;
    width: 100%;
    max-width: none;
  }
  .mx-jnews__form {
    flex: none;
    flex-direction: column;
    width: 100%;
    max-width: none;
  }
  .mx-jnews__field {
    flex: none;
    width: 100%;
  }
  .mx-jnews__btn { width: 100%; }
}
</style>
