<script setup>
// "More from Metax": the two products without a section of their own, Affiliates and Debit cards
// (coming soon). Both are targets of the header's Product menu (data-anchor).
import { navigate } from '@/pages/LandingPages/nav'

const AFFILIATE_POST = '/journal/the-metax-affiliate-program-refer-and-earn'
</script>

<template>
  <section class="mx-extras" data-section="product-extras">
    <div class="mx-extras__container">
      <div class="mx-extras__header">
        <p v-appear="{ x: -40, y: 0, duration: 0.7, amount: 0.1 }" class="mx-eyebrow">More from Metax</p>
        <h2 v-appear="{ delay: 0.05 }" class="mx-h2 mx-extras__title">Grow with us today. Spend with us soon.</h2>
      </div>

      <div class="mx-extras__grid">
        <!-- Affiliates -->
        <article v-appear="{ y: 40, amount: 0.15 }" class="mx-extras__card mx-extras__card--aff" data-anchor="affiliates">
          <div class="mx-extras__photo">
            <img src="/menu/affiliates.webp" alt="A team working together on laptops" width="720" height="560" loading="lazy" decoding="async" />
            <span class="mx-extras__chip">
              <img src="/logos/affiliates.svg" alt="" width="18" height="18" />
              Affiliate Program
            </span>
          </div>
          <div class="mx-extras__body">
            <h3 class="mx-extras__h3">Refer and earn with Metax.</h3>
            <p class="mx-extras__text">
              Introduce businesses and clients who need fast, secure and borderless payments, and earn commission
              when they use Metax services.
            </p>
            <ul class="mx-extras__list">
              <li>Grow with every referral</li>
              <li>Track referrals, commissions and performance in a dedicated affiliate dashboard</li>
              <li>A long-term partnership built on trust</li>
            </ul>
            <div class="mx-extras__actions">
              <a class="mx-extras__btn" href="/contact" @click.prevent="navigate('/contact')">
                <span>Become an affiliate</span>
                <span class="mx-extras__btn-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M3.75 12h9.75" /><path d="M13.5 5.25 20.25 12 13.5 18.75Z" /></svg>
                </span>
              </a>
              <a class="mx-extras__link" :href="AFFILIATE_POST" @click.prevent="navigate(AFFILIATE_POST)">How the program works</a>
            </div>
          </div>
        </article>

        <!-- Debit cards (coming soon) -->
        <article v-appear="{ y: 40, amount: 0.15, delay: 0.08 }" class="mx-extras__card mx-extras__card--cards" data-anchor="debit-cards">
          <div class="mx-extras__stage" aria-hidden="true">
            <div class="mx-extras__glow"></div>
            <div class="mx-extras__plastic mx-extras__plastic--back"></div>
            <div class="mx-extras__plastic">
              <div class="mx-extras__plastic-top">
                <img src="/metax-mark-light.svg" alt="" width="28" height="28" />
                <span>metax</span>
              </div>
              <span class="mx-extras__chipset"></span>
              <div class="mx-extras__plastic-bottom">
                <span>Debit</span>
                <span class="mx-extras__dots">•••• ••••</span>
              </div>
            </div>
          </div>
          <div class="mx-extras__body">
            <span class="mx-extras__soon"><i></i>Coming soon</span>
            <h3 class="mx-extras__h3">Metax debit cards are on the way.</h3>
            <p class="mx-extras__text">
              Debit cards are coming soon to Metax accounts. Talk to our team and we will let you know when they launch.
            </p>
            <div class="mx-extras__actions">
              <a class="mx-extras__btn mx-extras__btn--light" href="/contact" @click.prevent="navigate('/contact')">
                <span>Talk to our team</span>
                <span class="mx-extras__btn-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M3.75 12h9.75" /><path d="M13.5 5.25 20.25 12 13.5 18.75Z" /></svg>
                </span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mx-extras {
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 120px 40px;
  box-sizing: border-box;
  font-family: var(--mx-font);
}
.mx-extras__container {
  display: flex;
  flex-direction: column;
  gap: 48px;
  width: 100%;
  max-width: 1200px;
}
.mx-extras__header { display: flex; flex-direction: column; gap: 16px; max-width: 720px; }
.mx-extras__title { margin: 0; }

.mx-extras__grid {
  display: grid;
  grid-template-columns: 1.08fr 1fr;
  gap: 24px;
}

.mx-extras__card {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: clip;
  border-radius: 28px;
  background: var(--mx-white);
  box-shadow: inset 0 0 0 1px var(--mx-line), 0 1px 2px rgba(52, 40, 10, 0.05), 0 24px 48px -28px rgba(84, 42, 116, 0.35);
}

/* ---- affiliates ---- */
.mx-extras__photo {
  position: relative;
  height: 260px;
  overflow: clip;
}
.mx-extras__photo > img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s var(--mx-ease);
}
.mx-extras__card--aff:hover .mx-extras__photo > img { transform: scale(1.04); }
.mx-extras__photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(33, 16, 46, 0) 45%, rgba(33, 16, 46, 0.45) 100%);
}
.mx-extras__chip {
  position: absolute;
  left: 20px;
  bottom: 18px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 14px 0 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  color: var(--mx-ink);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.mx-extras__chip img { width: 20px; height: 20px; }

.mx-extras__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  padding: 28px 32px 32px;
}
.mx-extras__h3 {
  margin: 0;
  color: var(--mx-ink);
  font-size: 28px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.035em;
}
.mx-extras__text {
  margin: 0;
  color: var(--mx-body);
  font-size: 16px;
  line-height: 1.55;
  letter-spacing: -0.012em;
}
.mx-extras__list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 2px 0 0;
  padding: 0;
  list-style: none;
}
.mx-extras__list li {
  position: relative;
  padding-left: 26px;
  color: var(--mx-ink);
  font-size: 14.5px;
  line-height: 1.45;
  letter-spacing: -0.012em;
}
.mx-extras__list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 2px;
  width: 16px;
  height: 16px;
  border-radius: 999px;
  background: var(--mx-brand-a11) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23542a74' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 12.5 4 4 8-9'/%3E%3C/svg%3E") center / 10px no-repeat;
}

.mx-extras__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 20px;
  margin-top: 8px;
}
.mx-extras__btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 44px;
  padding: 0 4px 0 20px;
  border-radius: 999px;
  background: var(--mx-brand);
  color: var(--mx-white);
  font-size: 14.5px;
  font-weight: 500;
  letter-spacing: -0.01em;
  text-decoration: none;
  transition: background-color 0.3s var(--mx-ease);
}
.mx-extras__btn:hover { background: var(--mx-brand-mid); }
.mx-extras__btn-icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  transition: transform 0.24s var(--mx-ease);
}
.mx-extras__btn:hover .mx-extras__btn-icon { transform: rotate(-45deg); }
.mx-extras__btn-icon svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.mx-extras__link {
  color: var(--mx-brand);
  font-size: 14.5px;
  font-weight: 500;
  letter-spacing: -0.01em;
  text-decoration: underline;
  text-decoration-color: rgba(84, 42, 116, 0.3);
  text-underline-offset: 4px;
  transition: text-decoration-color 0.24s var(--mx-ease);
}
.mx-extras__link:hover { text-decoration-color: currentColor; }

/* ---- debit cards ---- */
.mx-extras__card--cards {
  background: radial-gradient(120% 80% at 80% 0%, #3b1d55 0%, #21102e 55%, #170a21 100%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 24px 48px -28px rgba(33, 16, 46, 0.7);
}
.mx-extras__card--cards .mx-extras__h3 { color: #f6f0fa; }
.mx-extras__card--cards .mx-extras__text { color: rgba(241, 234, 246, 0.72); }
.mx-extras__stage {
  position: relative;
  display: grid;
  place-items: center;
  height: 260px;
  perspective: 900px;
}
.mx-extras__glow {
  position: absolute;
  width: 320px;
  height: 200px;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(155, 95, 192, 0.55), rgba(155, 95, 192, 0));
  filter: blur(10px);
}
.mx-extras__plastic {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 280px;
  height: 176px;
  padding: 18px 20px;
  box-sizing: border-box;
  border-radius: 18px;
  background:
    radial-gradient(90% 120% at 100% 0%, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0) 55%),
    linear-gradient(135deg, #9b5fc0 0%, #7e489b 45%, #542a74 100%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.18), 0 30px 50px -20px rgba(0, 0, 0, 0.6);
  color: #fff;
  transform: rotateX(14deg) rotateY(-16deg) rotateZ(4deg);
  transition: transform 0.7s var(--mx-ease);
}
.mx-extras__card--cards:hover .mx-extras__plastic { transform: rotateX(6deg) rotateY(-6deg) rotateZ(1deg) translateY(-6px); }
.mx-extras__plastic--back {
  position: absolute;
  background: linear-gradient(135deg, #2a1838 0%, #140a1c 100%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
  transform: translate(42px, 26px) rotateX(14deg) rotateY(-16deg) rotateZ(10deg);
  opacity: 0.9;
}
.mx-extras__plastic-top { display: flex; align-items: center; gap: 6px; font-size: 18px; font-weight: 700; letter-spacing: -0.04em; }
.mx-extras__plastic-top img { width: 24px; height: 24px; }
.mx-extras__chipset {
  width: 40px;
  height: 30px;
  border-radius: 6px;
  background: linear-gradient(135deg, #f7d98b 0%, #e2b453 50%, #f3d27a 100%);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12);
}
.mx-extras__plastic-bottom {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  font-family: var(--mx-mono);
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.9;
}
.mx-extras__soon {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.16);
  color: #f1eaf6;
  font-family: var(--mx-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.mx-extras__soon i {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #f5c451;
  box-shadow: 0 0 0 4px rgba(245, 196, 81, 0.2);
  animation: mx-extras-pulse 2.4s ease-in-out infinite;
}
@keyframes mx-extras-pulse { 50% { box-shadow: 0 0 0 7px rgba(245, 196, 81, 0); } }
.mx-extras__btn--light { background: #fff; color: var(--mx-brand); }
.mx-extras__btn--light:hover { background: #f1eaf6; }
.mx-extras__btn--light .mx-extras__btn-icon { background: var(--mx-brand-a11); }

@media (prefers-reduced-motion: reduce) {
  .mx-extras__soon i { animation: none; }
  .mx-extras__plastic, .mx-extras__photo > img { transition: none; }
}

@media (max-width: 1199.98px) {
  .mx-extras { padding: 96px 32px; }
}
@media (max-width: 999.98px) {
  .mx-extras__grid { grid-template-columns: 1fr; }
}
@media (max-width: 809.98px) {
  .mx-extras { padding: 72px 20px; }
  .mx-extras__container { gap: 32px; }
  .mx-extras__photo, .mx-extras__stage { height: 220px; }
  .mx-extras__body { padding: 24px 22px 26px; }
  .mx-extras__h3 { font-size: 24px; }
  .mx-extras__plastic { width: 240px; height: 152px; }
}
</style>
