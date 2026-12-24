<script setup>
// About page "Our core values": a bento grid (7/5 then 5/7 on desktop, stacked on phone).
// Each card has a small live visual for its value, then number, icon, title and text:
//  01 Honest and Transparent: a cost breakdown where "Hidden charges £0.00" is scanned and ticked.
//  02 Clients First (dark card): a support chat, client question, typing dots, then the team's reply.
//  03 Partnerships: the Metax mark linked to the four account regions, with pulses running along each link.
//  04 Secure and Innovative: a 2FA code filling in, then a lock closing, with security chips.
// Visuals start when the grid scrolls into view (class is-in) and loop with CSS; reduced motion shows end states.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { FLAGS } from '@/components/home/flags.js'

const values = [
  {
    title: 'Honest and Transparent',
    body: 'Honest, transparent and ethical operations, with quality delivered in every service.',
    icon: 'eye',
    visual: 'fees',
  },
  {
    title: 'Clients First',
    body: 'Prioritising our clients in every decision, from account opening to every payment.',
    icon: 'user',
    visual: 'chat',
  },
  {
    title: 'Partnerships That Drive Growth',
    body: 'Building partnerships that help businesses streamline operations and grow sustainably.',
    icon: 'handshake',
    visual: 'network',
  },
  {
    title: 'Secure and Innovative',
    body: 'Constantly evolving financial technology, with client data protected by advanced systems.',
    icon: 'compass',
    visual: 'secure',
  },
]

const NODES = [
  { flag: 'gb', x: 14, y: 22 },
  { flag: 'eu', x: 86, y: 22 },
  { flag: 'us', x: 14, y: 78 },
  { flag: 'ae', x: 86, y: 78 },
]
const OTP = ['4', '8', '2', '9', '1', '7']

const grid = ref(null)
const inView = ref(false)
let io
onMounted(() => {
  io = new IntersectionObserver(([e]) => (inView.value = e.isIntersecting), { threshold: 0.15 })
  if (grid.value) io.observe(grid.value)
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <section class="mx-about-values" data-section="about-values">
    <div class="mx-about-values__container">
      <div v-appear="{ y: 24, amount: 0.1 }" class="mx-about-values__header">
        <div class="mx-about-values__head-l">
          <p class="mx-eyebrow">Our core values</p>
          <h2 class="mx-h2">Committed to business excellence.</h2>
        </div>
        <p class="mx-about-values__intro">Four principles behind every account we open and every payment we send.</p>
      </div>

      <div ref="grid" class="mx-about-values__grid" :class="{ 'is-in': inView }">
        <article
          v-for="(v, i) in values"
          :key="v.title"
          v-appear="{ y: 28, delay: i % 2 ? 0.08 : 0 }"
          class="mx-val"
          :class="[`mx-val--${i + 1}`, { 'mx-val--dark': v.visual === 'chat' }]"
        >
          <!-- visual -->
          <div class="mx-val__visual" aria-hidden="true">
            <div v-if="v.visual === 'fees'" class="mx-vfees">
              <div class="mx-vfees__row"><span>Amount</span><b>£1,000.00</b></div>
              <div class="mx-vfees__row"><span>Fees</span><b>Shown before you send</b></div>
              <div class="mx-vfees__row mx-vfees__row--hl">
                <span>Hidden charges</span>
                <b>£0.00 <i class="mx-vfees__tick">✓</i></b>
              </div>
              <span class="mx-vfees__scan"></span>
            </div>

            <div v-else-if="v.visual === 'chat'" class="mx-vchat">
              <span class="mx-vchat__tag"><i></i>24/7 support</span>
              <p class="mx-vchat__msg mx-vchat__msg--in">Can I add a EUR account?</p>
              <p class="mx-vchat__typing"><i></i><i></i><i></i></p>
              <p class="mx-vchat__msg mx-vchat__msg--out">Yes, it's ready in your dashboard.</p>
            </div>

            <div v-else-if="v.visual === 'network'" class="mx-vnet">
              <svg class="mx-vnet__lines" viewBox="0 0 100 100" preserveAspectRatio="none">
                <line v-for="n in NODES" :key="'l' + n.flag" x1="50" y1="50" :x2="n.x" :y2="n.y" />
              </svg>
              <span
                v-for="(n, k) in NODES"
                :key="'p' + n.flag"
                class="mx-vnet__pulse"
                :style="{ '--x': n.x - 50 + '%', '--y': n.y - 50 + '%', animationDelay: k * 0.6 + 's' }"
              ></span>
              <span class="mx-vnet__hub"><img src="/metax-mark.svg" alt="" width="26" height="26" /></span>
              <span v-for="n in NODES" :key="n.flag" class="mx-vnet__node" :style="{ left: n.x + '%', top: n.y + '%' }">
                <svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" v-html="FLAGS[n.flag]"></svg>
              </span>
            </div>

            <div v-else class="mx-vsec">
              <span class="mx-vsec__lock">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path class="mx-vsec__shackle" d="M8 11V8a4 4 0 0 1 8 0v3" />
                  <rect x="5" y="11" width="14" height="10" rx="2.5" />
                  <circle cx="12" cy="16" r="1.3" fill="currentColor" />
                </svg>
              </span>
              <div class="mx-vsec__otp">
                <span v-for="(d, k) in OTP" :key="k" :style="{ '--k': k }">{{ d }}</span>
              </div>
              <div class="mx-vsec__chips">
                <span>2FA</span><span>Encrypted data</span><span>KYC / KYB</span>
              </div>
            </div>
          </div>

          <!-- copy -->
          <div class="mx-val__copy">
            <div class="mx-val__meta">
              <!-- colour badges: one hue per value -->
              <span class="mx-val__tile" :class="`mx-val__tile--${v.icon}`" aria-hidden="true">
                <svg v-if="v.icon === 'eye'" viewBox="0 0 24 24">
                  <path d="M12 5.5C6.2 5.5 2.6 12 2.6 12s3.6 6.5 9.4 6.5 9.4-6.5 9.4-6.5S17.8 5.5 12 5.5Z" fill="#fff" />
                  <circle cx="12" cy="12" r="3.9" fill="#1d4ed8" />
                  <circle cx="12" cy="12" r="1.7" fill="#0b1b4d" />
                  <circle cx="13.4" cy="10.6" r="1" fill="#fff" />
                </svg>
                <svg v-else-if="v.icon === 'user'" viewBox="0 0 24 24">
                  <circle cx="12" cy="8.6" r="4" fill="#fff" />
                  <path d="M4.4 20c.9-3.9 4-6.3 7.6-6.3s6.7 2.4 7.6 6.3Z" fill="#fff" />
                  <path d="M17.6 3.4c.8-.9 2.3-.6 2.6.6.2.9-.4 1.6-1.9 2.8-1.5-1.2-2.1-1.9-1.9-2.8l1.2-.6Z" fill="#fde68a" />
                </svg>
                <svg v-else-if="v.icon === 'handshake'" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2.5 11.5 5.6 6.8l3 1.4" />
                  <path d="M21.5 11.5l-3.1-4.7-3 1.4" />
                  <path d="M15.4 8.2h-4l-3.2 3.1c-.6.6-.4 1.5.4 1.8 1.4.6 2.9.4 4-.7l3.6 2.9 1.6-1.6" fill="rgba(255,255,255,.25)" />
                  <path d="M5.6 13.8l3.8 3.6 3 .8 1.6-1.4" />
                  <path d="M2.5 11.5l3.1 2.3M21.5 11.5l-3.7 2.7" />
                </svg>
                <svg v-else viewBox="0 0 24 24">
                  <path d="M12 2.8 4.5 5.6v5.9c0 4.7 3.2 8.4 7.5 9.7 4.3-1.3 7.5-5 7.5-9.7V5.6Z" fill="#fff" />
                  <path d="m8.6 12.1 2.4 2.4 4.6-4.8" fill="none" stroke="#6d28d9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
              <span class="mx-val__num">0{{ i + 1 }}</span>
            </div>
            <h3 class="mx-val__title">{{ v.title }}</h3>
            <p class="mx-val__text">{{ v.body }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-about-values {
  display: flex;
  justify-content: center;
  padding: 0 40px 128px;
  box-sizing: border-box;
}
.mx-about-values *,
.mx-about-values *::before,
.mx-about-values *::after { box-sizing: border-box; }
.mx-about-values__container { display: flex; flex-direction: column; width: 100%; max-width: 1200px; }
.mx-about-values__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 40px;
  padding-bottom: 56px;
}
.mx-about-values__head-l { display: flex; flex-direction: column; gap: 20px; max-width: 760px; }
.mx-about-values__intro {
  max-width: 340px;
  margin: 0;
  color: var(--mx-body);
  font-size: 16px;
  line-height: 1.55;
  letter-spacing: -0.012em;
}

/* ---------- bento grid ---------- */
.mx-about-values__grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 16px;
}
.mx-val--1 { grid-column: span 7; }
.mx-val--2 { grid-column: span 5; }
.mx-val--3 { grid-column: span 5; }
.mx-val--4 { grid-column: span 7; }

.mx-val {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 28px;
  padding: 28px;
  overflow: hidden;
  border-radius: 22px;
  background: var(--mx-white);
  box-shadow: inset 0 0 0 1px var(--mx-line), 0 1px 2px rgba(33, 16, 47, 0.04), 0 18px 40px -28px rgba(33, 16, 47, 0.35);
  transition: transform 0.4s var(--mx-ease), box-shadow 0.4s var(--mx-ease);
}
.mx-val:hover {
  transform: translateY(-4px);
  box-shadow: inset 0 0 0 1px rgba(84, 42, 116, 0.22), 0 1px 2px rgba(33, 16, 47, 0.04), 0 28px 50px -28px rgba(84, 42, 116, 0.5);
}
.mx-val--dark {
  background: radial-gradient(120% 90% at 100% 0%, #4a2468 0%, var(--mx-dark) 60%);
  color: #fff;
  box-shadow: 0 24px 50px -28px rgba(33, 16, 47, 0.7);
}
.mx-val--dark:hover { box-shadow: 0 30px 60px -26px rgba(33, 16, 47, 0.8); }

.mx-val__visual {
  position: relative;
  display: grid;
  place-items: center;
  height: 200px;
  overflow: hidden;
  border-radius: 16px;
  background:
    radial-gradient(circle at 1px 1px, rgba(84, 42, 116, 0.13) 1px, transparent 0) 0 0 / 16px 16px,
    linear-gradient(180deg, #f8f4fb, #f1eaf6);
}
.mx-val--dark .mx-val__visual {
  background:
    radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.08) 1px, transparent 0) 0 0 / 16px 16px,
    rgba(255, 255, 255, 0.04);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
}

.mx-val__copy { display: flex; flex-direction: column; gap: 12px; }
.mx-val__meta { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; }
.mx-val__tile {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 13px;
  transition: transform 0.4s var(--mx-ease), background 0.3s;
}
.mx-val:hover .mx-val__tile { transform: rotate(-8deg) scale(1.06); }
.mx-val__tile svg { display: block; width: 24px; height: 24px; }
.mx-val__tile--eye { background: linear-gradient(145deg, #60a5fa, #2563eb); box-shadow: 0 10px 20px -10px rgba(37, 99, 235, 0.75); }
.mx-val__tile--user { background: linear-gradient(145deg, #fbbf24, #f97316); box-shadow: 0 10px 20px -10px rgba(249, 115, 22, 0.75); }
.mx-val__tile--handshake { background: linear-gradient(145deg, #34d399, #059669); box-shadow: 0 10px 20px -10px rgba(5, 150, 105, 0.75); }
.mx-val__tile--compass { background: linear-gradient(145deg, #a78bfa, #6d28d9); box-shadow: 0 10px 20px -10px rgba(109, 40, 217, 0.75); }
.mx-val__num { color: var(--mx-muted); font-family: var(--mx-mono); font-size: 12px; letter-spacing: 0.08em; }
.mx-val--dark .mx-val__num { color: rgba(241, 234, 246, 0.5); }
.mx-val__title { margin: 0; font-size: 22px; font-weight: 600; line-height: 1.25; letter-spacing: -0.03em; color: var(--mx-ink); }
.mx-val--dark .mx-val__title { color: #fff; }
.mx-val__text { max-width: 420px; margin: 0; color: var(--mx-body); font-size: 15px; line-height: 1.55; letter-spacing: -0.012em; }
.mx-val--dark .mx-val__text { color: rgba(241, 234, 246, 0.72); }

/* ---------- 01 fees ---------- */
.mx-vfees {
  position: relative;
  display: flex;
  flex-direction: column;
  width: min(360px, 86%);
  padding: 6px 16px;
  overflow: hidden;
  border-radius: 14px;
  background: #fff;
  box-shadow: inset 0 0 0 1px var(--mx-line), 0 16px 30px -20px rgba(33, 16, 47, 0.4);
}
.mx-vfees__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 0;
  font-size: 13.5px;
}
.mx-vfees__row + .mx-vfees__row { border-top: 1px dashed var(--mx-line-strong); }
.mx-vfees__row span { color: var(--mx-body); }
.mx-vfees__row b { display: inline-flex; align-items: center; gap: 6px; color: var(--mx-ink); font-weight: 600; white-space: nowrap; }
.mx-vfees__row--hl { margin: 0 -10px; padding: 11px 10px; border-radius: 10px; transition: background 0.4s; }
.mx-vfees__row--hl b { color: var(--mx-brand); }
.mx-vfees__tick {
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: var(--mx-brand);
  color: #fff;
  font-size: 10px;
  font-style: normal;
  transform: scale(0);
}
.mx-vfees__scan {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 36px;
  background: linear-gradient(180deg, transparent, rgba(126, 72, 155, 0.16), transparent);
  opacity: 0;
  pointer-events: none;
}
.is-in .mx-vfees__scan { animation: mx-val-scan 4.8s var(--mx-ease) infinite; }
.is-in .mx-vfees__tick { animation: mx-val-tick 4.8s var(--mx-ease) infinite; }
.is-in .mx-vfees__row--hl { animation: mx-val-hl 4.8s ease infinite; }
@keyframes mx-val-scan {
  0% { transform: translateY(-36px); opacity: 0; }
  10% { opacity: 1; }
  45% { transform: translateY(130px); opacity: 1; }
  55%, 100% { transform: translateY(130px); opacity: 0; }
}
@keyframes mx-val-tick {
  0%, 42% { transform: scale(0); }
  50%, 92% { transform: scale(1); }
  100% { transform: scale(0); }
}
@keyframes mx-val-hl {
  0%, 42% { background: transparent; }
  50%, 92% { background: rgba(84, 42, 116, 0.07); }
  100% { background: transparent; }
}

/* ---------- 02 chat (dark) ---------- */
.mx-vchat {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: min(300px, 86%);
}
.mx-vchat p { margin: 0; }
.mx-vchat__tag {
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 4px;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(241, 234, 246, 0.8);
  font-family: var(--mx-mono);
  font-size: 11px;
  letter-spacing: 0.04em;
}
.mx-vchat__tag i { width: 7px; height: 7px; border-radius: 999px; background: #4ade80; box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.2); }
.mx-vchat__msg {
  max-width: 84%;
  padding: 10px 14px;
  border-radius: 16px;
  font-size: 13.5px;
  line-height: 1.35;
}
.mx-vchat__msg--in { align-self: flex-start; border-bottom-left-radius: 5px; background: rgba(255, 255, 255, 0.1); color: #fff; }
.mx-vchat__msg--out { align-self: flex-end; border-bottom-right-radius: 5px; background: var(--mx-accent); color: var(--mx-dark); font-weight: 500; }
.mx-vchat__typing {
  position: absolute;
  right: calc(50% - min(150px, 43%));
  bottom: 38px;
  display: flex;
  gap: 4px;
  padding: 11px 13px;
  border-radius: 16px;
  border-bottom-right-radius: 5px;
  background: rgba(217, 196, 242, 0.18);
  opacity: 0;
}
.mx-vchat__typing i { width: 6px; height: 6px; border-radius: 999px; background: var(--mx-accent); }
.is-in .mx-vchat__msg--in { animation: mx-val-in 6s var(--mx-ease) infinite; }
.is-in .mx-vchat__typing { animation: mx-val-typing 6s ease infinite; }
.is-in .mx-vchat__typing i { animation: mx-val-dot 0.9s ease-in-out infinite; }
.is-in .mx-vchat__typing i:nth-child(2) { animation-delay: 0.15s; }
.is-in .mx-vchat__typing i:nth-child(3) { animation-delay: 0.3s; }
.is-in .mx-vchat__msg--out { animation: mx-val-out 6s var(--mx-ease) infinite; }
@keyframes mx-val-in {
  0% { opacity: 0; transform: translateY(10px); }
  8%, 90% { opacity: 1; transform: none; }
  100% { opacity: 0; }
}
@keyframes mx-val-typing {
  0%, 15% { opacity: 0; }
  20%, 40% { opacity: 1; }
  44%, 100% { opacity: 0; }
}
@keyframes mx-val-dot { 0%, 100% { transform: translateY(0); opacity: 0.5; } 50% { transform: translateY(-3px); opacity: 1; } }
@keyframes mx-val-out {
  0%, 42% { opacity: 0; transform: translateY(10px) scale(0.96); }
  50%, 90% { opacity: 1; transform: none; }
  100% { opacity: 0; }
}

/* ---------- 03 network ---------- */
.mx-vnet { position: absolute; inset: 18px 12%; }
.mx-vnet__lines { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.mx-vnet__lines line { stroke: rgba(84, 42, 116, 0.35); stroke-width: 1.2; stroke-dasharray: 3 4; vector-effect: non-scaling-stroke; }
.is-in .mx-vnet__lines line { animation: mx-val-dash 1.6s linear infinite; }
@keyframes mx-val-dash { to { stroke-dashoffset: -14; } }
.mx-vnet__hub {
  position: absolute;
  left: 50%;
  top: 50%;
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  border-radius: 18px;
  background: #fff;
  box-shadow: inset 0 0 0 1px var(--mx-line), 0 14px 26px -14px rgba(84, 42, 116, 0.55);
  transform: translate(-50%, -50%);
}
.mx-vnet__hub::before {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  box-shadow: 0 0 0 0 rgba(126, 72, 155, 0.35);
}
.is-in .mx-vnet__hub::before { animation: mx-val-ring 2.4s ease-out infinite; }
@keyframes mx-val-ring { to { box-shadow: 0 0 0 16px rgba(126, 72, 155, 0); } }
.mx-vnet__hub img { display: block; width: 26px; height: 26px; }
.mx-vnet__node {
  position: absolute;
  width: 36px;
  height: 36px;
  overflow: hidden;
  border-radius: 999px;
  box-shadow: 0 0 0 3px #fff, 0 10px 20px -10px rgba(33, 16, 47, 0.5);
  transform: translate(-50%, -50%);
}
.mx-vnet__node svg { display: block; width: 100%; height: 100%; }
.mx-vnet__pulse {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 8px;
  height: 8px;
  margin: -4px 0 0 -4px;
  border-radius: 999px;
  background: var(--mx-brand);
  box-shadow: 0 0 0 3px rgba(126, 72, 155, 0.2);
  opacity: 0;
}
.is-in .mx-vnet__pulse { animation: mx-val-pulse 2.4s var(--mx-ease) infinite; }
@keyframes mx-val-pulse {
  0% { transform: translate(0, 0); opacity: 0; }
  15% { opacity: 1; }
  80% { opacity: 1; }
  100% { transform: translate(var(--x), var(--y)); opacity: 0; }
}

/* ---------- 04 secure ---------- */
.mx-vsec { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.mx-vsec__lock {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: var(--mx-brand);
  color: #fff;
  box-shadow: 0 14px 26px -12px rgba(84, 42, 116, 0.7);
}
.mx-vsec__lock svg { width: 26px; height: 26px; overflow: visible; }
.mx-vsec__shackle { transform: translateY(-3px); }
.is-in .mx-vsec__shackle { animation: mx-val-shackle 5s var(--mx-ease) infinite; }
@keyframes mx-val-shackle {
  0%, 55% { transform: translateY(-3px); }
  62%, 94% { transform: translateY(0); }
  100% { transform: translateY(-3px); }
}
.mx-vsec__otp { display: flex; gap: 6px; }
.mx-vsec__otp span {
  display: grid;
  place-items: center;
  width: 32px;
  height: 38px;
  border-radius: 9px;
  background: #fff;
  box-shadow: inset 0 0 0 1px var(--mx-line-strong);
  color: var(--mx-ink);
  font-family: var(--mx-mono);
  font-size: 15px;
  font-weight: 600;
}
.is-in .mx-vsec__otp span { animation: mx-val-digit 5s ease infinite; animation-delay: calc(var(--k) * 0.28s); }
@keyframes mx-val-digit {
  0%, 4% { color: transparent; box-shadow: inset 0 0 0 1px var(--mx-line-strong); }
  8% { color: var(--mx-ink); box-shadow: inset 0 0 0 1.5px var(--mx-brand); }
  14%, 90% { color: var(--mx-ink); box-shadow: inset 0 0 0 1px var(--mx-line-strong); }
  96%, 100% { color: transparent; }
}
.mx-vsec__chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
.mx-vsec__chips span {
  padding: 5px 10px;
  border-radius: 999px;
  background: #fff;
  box-shadow: inset 0 0 0 1px var(--mx-line);
  color: var(--mx-brand);
  font-size: 12px;
  font-weight: 500;
}

/* ---------- responsive ---------- */
@media (max-width: 1199.98px) {
  .mx-about-values { padding: 0 32px 104px; }
  .mx-val__title { font-size: 21px; }
}
@media (max-width: 999.98px) {
  .mx-about-values__header { flex-direction: column; align-items: flex-start; gap: 16px; }
  .mx-val--1, .mx-val--2, .mx-val--3, .mx-val--4 { grid-column: span 6; }
}
@media (max-width: 809.98px) {
  .mx-about-values { padding: 0 20px 72px; }
  .mx-about-values__header { padding-bottom: 36px; }
  .mx-about-values__grid { grid-template-columns: minmax(0, 1fr); }
  .mx-val--1, .mx-val--2, .mx-val--3, .mx-val--4 { grid-column: auto; }
  .mx-val { gap: 22px; padding: 20px; }
  .mx-val__visual { height: 180px; }
  .mx-val__title { font-size: 20px; }
}

@media (prefers-reduced-motion: reduce) {
  .mx-val, .mx-val__tile { transition: none; }
  .mx-about-values__grid * { animation: none !important; }
  .mx-vfees__tick { transform: none; }
  .mx-vchat__typing { display: none; }
  .mx-vnet__pulse { display: none; }
  .mx-vsec__shackle { transform: none; }
}
</style>
