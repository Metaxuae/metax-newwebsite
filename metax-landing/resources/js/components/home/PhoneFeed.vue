<script setup>
// Personal account phone: total balance across four currencies, Send / Receive / Convert, and a feed where
// a new (illustrative) transaction slides in every 2.4s while the phone is on screen. Reduced motion: static.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { FLAGS } from './flags.js'

const FEED = [
  { title: 'Salary received', rail: 'Faster Payments', amount: '+£2,450.00', in: true, flag: 'gb' },
  { title: 'Rent paid', rail: 'Bacs', amount: '−£950.00', in: false, flag: 'gb' },
  { title: 'Sent to family', rail: 'SEPA Instant', amount: '−€200.00', in: false, flag: 'eu' },
  { title: 'Refund received', rail: 'ACH', amount: '+$48.20', in: true, flag: 'us' },
  { title: 'Freelance invoice paid', rail: 'Local AED', amount: '+AED 1,800.00', in: true, flag: 'ae' },
]

const root = ref(null)
let uid = 0
let next = 3
const feed = ref(FEED.slice(0, 3).map((f) => ({ ...f, id: ++uid })))
let timer = 0
let io = null

function start() {
  clearInterval(timer)
  timer = setInterval(() => {
    const f = FEED[next % FEED.length]
    next++
    feed.value = [{ ...f, id: ++uid }, ...feed.value.slice(0, 2)]
  }, 2400)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  io = new IntersectionObserver(([en]) => (en.isIntersecting ? start() : clearInterval(timer)), { threshold: 0.15 })
  io.observe(root.value)
})
onBeforeUnmount(() => {
  clearInterval(timer)
  io?.disconnect()
})
</script>

<template>
  <div ref="root" class="mx-phone" aria-hidden="true">
    <div class="mx-phone__notch"></div>
    <div class="mx-phone__bal">
      <small>Total balance</small>
      <b>£4,812.36</b>
      <span class="mx-phone__flags">
        <i v-for="f in ['gb', 'eu', 'us', 'ae']" :key="f"><svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[f]"></svg></i>
        <em>4 currencies</em>
      </span>
    </div>
    <div class="mx-phone__actions">
      <span><i><svg viewBox="0 0 24 24"><path d="M12 19.5v-15m0 0-5.25 5.25M12 4.5l5.25 5.25" /></svg></i>Send</span>
      <span><i><svg viewBox="0 0 24 24"><path d="M12 4.5v15m0 0 5.25-5.25M12 19.5l-5.25-5.25" /></svg></i>Receive</span>
      <span><i><svg viewBox="0 0 24 24"><path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5" /></svg></i>Convert</span>
    </div>
    <TransitionGroup tag="ul" name="mx-feed" class="mx-phone__feed">
      <li v-for="f in feed" :key="f.id">
        <span class="mx-phone__fflag"><svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[f.flag]"></svg></span>
        <span class="mx-phone__ftext"><b>{{ f.title }}</b><small>{{ f.rail }}</small></span>
        <span class="mx-phone__famt" :class="{ 'is-in': f.in }">{{ f.amount }}</span>
      </li>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.mx-phone {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 330px;
  padding: 30px 16px 16px;
  border-radius: 34px;
  background: linear-gradient(180deg, #fbf9fd, #f3edf8);
  box-shadow:
    0 0 0 8px #21102f,
    0 0 0 9px rgba(255, 255, 255, 0.2),
    0 40px 60px -30px rgba(33, 16, 47, 0.55);
  font-feature-settings: normal;
  animation: mx-phone-float 7s ease-in-out infinite;
}
.mx-phone *,
.mx-phone *::before,
.mx-phone *::after { box-sizing: border-box; }
@keyframes mx-phone-float { 50% { transform: translateY(-6px); } }
.mx-phone__notch {
  position: absolute;
  top: 8px;
  left: 50%;
  width: 84px;
  height: 18px;
  margin-left: -42px;
  border-radius: 999px;
  background: #21102f;
}
.mx-phone__bal { display: flex; flex-direction: column; gap: 4px; padding: 6px 4px 14px; }
.mx-phone__bal small { color: var(--mx-muted); font-size: 12px; }
.mx-phone__bal b { font-size: 30px; font-weight: 700; letter-spacing: -0.04em; color: var(--mx-ink); font-variant-numeric: tabular-nums; }
.mx-phone__flags { display: flex; align-items: center; }
.mx-phone__flags i {
  display: block;
  width: 20px;
  height: 20px;
  margin-right: -5px;
  overflow: hidden;
  border-radius: 999px;
  box-shadow: 0 0 0 2px #fbf9fd;
}
.mx-phone__flags i svg { display: block; width: 100%; height: 100%; }
.mx-phone__flags em { margin-left: 12px; color: var(--mx-body); font-size: 12px; font-style: normal; }
.mx-phone__actions { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; padding-bottom: 14px; }
.mx-phone__actions span {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  color: var(--mx-ink);
  font-size: 11.5px;
  font-weight: 600;
}
.mx-phone__actions i {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 14px;
  background: var(--mx-brand);
  color: #fff;
}
.mx-phone__actions span:nth-child(2) i { background: var(--mx-dark); }
.mx-phone__actions span:nth-child(3) i { background: var(--mx-accent); color: var(--mx-dark); }
.mx-phone__actions svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.mx-phone__feed {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 186px;
  margin: 0;
  padding: 0;
  overflow: hidden;
  list-style: none;
}
.mx-phone__feed li {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 56px;
  padding: 0 12px;
  border-radius: 14px;
  background: #fff;
  box-shadow: inset 0 0 0 1px var(--mx-line), 0 8px 16px -14px rgba(33, 16, 47, 0.4);
}
.mx-phone__fflag { flex: none; width: 30px; height: 30px; overflow: hidden; border-radius: 999px; box-shadow: 0 0 0 1px rgba(20, 18, 23, 0.08); }
.mx-phone__fflag svg { display: block; width: 100%; height: 100%; }
.mx-phone__ftext { display: flex; flex: 1 1 auto; flex-direction: column; min-width: 0; }
.mx-phone__ftext b { overflow: hidden; color: var(--mx-ink); font-size: 13px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
.mx-phone__ftext small { color: var(--mx-muted); font-size: 11.5px; }
.mx-phone__famt { flex: none; color: var(--mx-ink); font-size: 13px; font-weight: 700; font-variant-numeric: tabular-nums; }
.mx-phone__famt.is-in { color: #15803d; }

.mx-feed-enter-active { transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease; }
.mx-feed-leave-active { position: absolute; left: 0; right: 0; bottom: 0; transition: opacity 0.35s ease, transform 0.35s ease; }
.mx-feed-move { transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1); }
.mx-feed-enter-from { opacity: 0; transform: translateY(-24px) scale(0.96); }
.mx-feed-leave-to { opacity: 0; transform: translateY(16px); }

@media (max-width: 1199.98px) {
  .mx-phone { animation: none; }
}
@media (prefers-reduced-motion: reduce) {
  .mx-phone { animation: none; }
}
</style>
