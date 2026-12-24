<script setup>
// Template "Footer": 128/104/72px top spacing, hairline-topped inner block (96/96/64px padding),
// brand column + 4 link columns, giant gradient wordmark (300/180/96px), bottom legal row + socials.
// Content mirrors the live metaxpayments.com footer (legal/regulatory text is verbatim).
import MetaxLogo from './MetaxLogo.vue'
import { navigate } from '@/pages/LandingPages/nav'

const columns = [
  {
    title: 'Product',
    key: 'product',
    links: [
      { label: 'Business Accounts', path: '/#business' },
      { label: 'Personal Accounts', path: '/#personal' },
      { label: 'Multi-Currency', path: '/#multi-currency' },
      { label: 'Mass Payouts', path: '/#mass-payouts' },
      { label: 'Affiliates', path: '/#affiliates' },
      { label: 'Debit Cards', path: '/#debit-cards' },
    ],
  },
  {
    title: 'General',
    key: 'general',
    links: [
      { label: 'Home', path: '/' },
      { label: 'Pricing', path: '/pricing' },
      { label: 'Journal', path: '/journal' },
      { label: 'About', path: '/about' },
      { label: 'Contact', path: '/contact' },
    ],
  },
  {
    title: 'Legal',
    key: 'legal',
    links: [
      { label: 'Legal Disclaimer', path: '/legal-disclaimer' },
      { label: 'Terms & Conditions', path: '/terms-and-conditions' },
      { label: 'Privacy Policy', path: '/privacy-policy' },
      { label: 'Cookies', path: '/cookies' },
    ],
  },
]

const phones = [
  { region: 'UK', number: '+44 751 954 0886', href: 'https://wa.me/447519540886' },
  { region: 'Europe', number: '+44 746 649 5392', href: 'https://wa.me/447466495392' },
  { region: 'Middle East / Asia / Africa', number: '+971 50 597 9972', href: 'https://wa.me/971505979972' },
  { region: 'USA / Canada', number: '+1 778 745 3531', href: 'https://wa.me/17787453531' },
]

const socials = [
  { label: 'Facebook', href: 'https://facebook.com/MetaXPayments', icon: 'fb' },
  { label: 'X', href: 'https://twitter.com/MetaXPayments', icon: 'x' },
  { label: 'Instagram', href: 'https://www.instagram.com/metaxpayments/', icon: 'ig' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/metaxpayments', icon: 'in' },
]

// Official brand-coloured marks (24px grid): white glyph on each network's brand colour.
const SOCIAL_GLYPHS = {
  fb: '<path fill="#fff" d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.46a21 21 0 0 0-2.33-.12c-2.3 0-3.87 1.4-3.87 3.98v2.18H7.9v3h2.5V21Z"/>',
  x: '<path fill="#fff" d="M16.9 4.5h2.4l-5.24 5.99L20.2 19.5h-4.82l-3.78-4.94-4.32 4.94H4.87l5.6-6.41L4.6 4.5h4.95l3.41 4.51Zm-.84 13.6h1.33L8.8 5.84H7.38Z"/>',
  ig: '<rect x="5.25" y="5.25" width="13.5" height="13.5" rx="4" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="3.2" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="15.9" cy="8.1" r="1.05" fill="#fff"/>',
  in: '<path fill="#fff" d="M8.1 9.6H5.4V18.5h2.7Zm.18-2.85a1.56 1.56 0 1 0-3.12 0 1.56 1.56 0 0 0 3.12 0ZM18.6 13.4c0-2.55-1.36-3.73-3.17-3.73a2.74 2.74 0 0 0-2.48 1.36V9.6h-2.66v8.9h2.7v-4.56c0-1.2.23-2.36 1.71-2.36 1.47 0 1.49 1.38 1.49 2.44v4.48h2.71Z"/>',
}

// Licence applications in progress (regulatory section above the copyright).
const applications = [
  { place: 'UAE', authority: 'Dubai Financial Services Authority (DFSA), Category 3D' },
  { place: 'United Kingdom', authority: 'Financial Conduct Authority (FCA)' },
]
</script>

<template>
  <footer class="mx-footer">
    <div class="mx-footer__inner">
      <div class="mx-footer__container">
        <div class="mx-footer__top">
          <div class="mx-footer__wordmark" aria-hidden="true">
            <span>metax</span>
          </div>
          <div class="mx-footer__brandcol">
            <a class="mx-footer__brand" href="/" aria-label="Metax Payments home" @click.prevent="navigate('/')">
              <MetaxLogo />
            </a>
            <p class="mx-footer__blurb">
              Metax has strengthened its global financial infrastructure by integrating with top-tier regulated payment institutions across the UK, Europe, and UAE.
            </p>
            <a class="mx-footer__status" href="mailto:support@metaxpayments.com">
              <span class="mx-footer__status-dot" aria-hidden="true"></span>
              support@metaxpayments.com
            </a>
            <div class="mx-footer__stores">
            <div class="mx-footer__apps">
              <a class="mx-footer__app" href="https://apps.apple.com/us/app/metax-payments/id6505099167" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.62c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.74 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.32-3.5ZM14.2 6.16c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.68-.92 2.67.97.08 1.96-.49 2.56-1.22Z"/></svg>
                <span><small>Download on the</small>App Store</span>
              </a>
              <a class="mx-footer__app" href="https://play.google.com/store/apps/details?id=com.metaxpayments.bank" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M3.6 1.9 13.7 12 3.6 22.1c-.35-.2-.6-.62-.6-1.15V3.05c0-.53.25-.95.6-1.15Z"/><path fill="#34A853" d="M3.6 1.9c.3-.17.7-.19 1.12.05L17.2 9.1 13.7 12 3.6 1.9Z"/><path fill="#EA4335" d="M3.6 22.1 13.7 12l3.5 2.9-12.48 7.15c-.42.24-.82.22-1.12.05Z"/><path fill="#FBBC04" d="M17.2 9.1 20.3 10.88c.93.53.93 1.71 0 2.24L17.2 14.9 13.7 12l3.5-2.9Z"/></svg>
                <span><small>Get it on</small>Google Play</span>
              </a>
            </div>
            <div class="mx-footer__social">
              <a
                v-for="sl in socials"
                :key="sl.label"
                class="mx-footer__social-link"
                :class="`is-${sl.icon}`"
                :href="sl.href"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`Metax Payments on ${sl.label}`"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" v-html="SOCIAL_GLYPHS[sl.icon]"></svg>
              </a>
            </div>
            </div>
          </div>

          <nav class="mx-footer__columns" aria-label="Footer navigation">
            <div v-for="col in columns" :key="col.title" class="mx-footer__col" :class="`mx-footer__col--${col.key}`">
              <p class="mx-footer__head">{{ col.title }}</p>
              <div class="mx-footer__links">
              <template v-for="link in col.links" :key="link.label">
                <a
                  v-if="link.path"
                  class="mx-footer__link"
                  :href="link.path"
                  @click.prevent="navigate(link.path)"
                >{{ link.label }}</a>
                <a v-else class="mx-footer__link" :href="link.href">{{ link.label }}</a>
              </template>
              </div>
            </div>
            <div class="mx-footer__col mx-footer__connect">
              <div class="mx-footer__operate">
                <p class="mx-footer__head">Where We Operate</p>
                <p class="mx-footer__text">UK | Europe | Canada | US | Asia | Africa | Middle East</p>
              </div>
              <p class="mx-footer__head">Let's Connect</p>
              <ul class="mx-footer__wa" aria-label="WhatsApp contacts">
                <li v-for="p in phones" :key="p.region">
                  <a class="mx-footer__wa-row" :href="p.href" target="_blank" rel="noopener noreferrer" :aria-label="`WhatsApp ${p.region}: ${p.number}`">
                    <span class="mx-footer__wa-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35Zm-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88Zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.48-8.41Z" /></svg>
                    </span>
                    <span class="mx-footer__wa-region">{{ p.region }}</span>
                    <span class="mx-footer__wa-number">{{ p.number }}</span>
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div class="mx-footer__offices">
          <div class="mx-footer__office">
            <p class="mx-footer__head">Physical Office</p>
            <p class="mx-footer__text">Office# 635, Suite 600, 777 Hornby Street, Vancouver, BC, V6Z 1S4, Canada.</p>
          </div>
          <div class="mx-footer__office">
            <p class="mx-footer__head">Registered Office</p>
            <p class="mx-footer__text">Office# 635, Suite 600, 777 Hornby Street, Vancouver, BC, V6Z 1S4, Canada.</p>
          </div>
        </div>


        <div class="mx-footer__reg">
          <p class="mx-footer__reg-main">
            <strong>Metax Payments Ltd</strong> is incorporated in British Columbia, Canada (No. BC1406436). It is registered with
            <strong>FINTRAC</strong> as a Money Services Business (No. N300000366) and with the <strong>Bank of Canada</strong> as a
            <a href="https://www.bankofcanada.ca/core-functions/retail-payments-supervision/psp-registry/psp-registry-details/?account_id=1e8e5b41-b398-ef11-8a69-0022483c5fb0" target="_blank" rel="noopener noreferrer">Payment Service Provider</a> under the Retail Payment Activities Act.
            Registered office: Office 635, Suite 600, 777 Hornby Street, Vancouver, BC, V6Z 1S4, Canada.
          </p>

          <p class="mx-footer__reg-head">Applications in progress</p>
          <div class="mx-footer__lics">
            <div v-for="app in applications" :key="app.place" class="mx-footer__lic">
              <b>{{ app.place }}</b>
              <span>{{ app.authority }}</span>
              <em>Application submitted</em>
            </div>
          </div>
          <p class="mx-footer__reg-note">Metax is not currently authorised by the DFSA or the FCA.</p>

          <div class="mx-footer__reg-fine">
            <p>We are not a bank and do not offer deposit-taking services or deposit protection schemes (including FDIC, CDIC, FSCS or similar).</p>
            <p><strong>Disclaimer:</strong> The author assumes no responsibility or liability for any errors or omissions in the content of this site. The information contained in this site is provided on an "as is" basis with no guarantees of completeness, accuracy, usefulness, or timeliness.</p>
          </div>
        </div>

        <div class="mx-footer__bottom">
          <p class="mx-footer__legal">Copyright © Metax Payments. All Rights Reserved.</p>

        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.mx-footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 128px 0 0;
  box-sizing: border-box;
  font-family: var(--mx-font);
  font-feature-settings: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on;
  -webkit-font-smoothing: antialiased;
}

.mx-footer__inner {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 96px 40px 32px;
  box-sizing: border-box;
  box-shadow: inset 0 1px 0 var(--mx-line-strong);
  overflow: clip;
}

.mx-footer__container {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1200px;
}

.mx-footer__top {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 64px;
  width: 100%;
}

.mx-footer__brandcol {
  display: flex;
  flex: 1 0 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  width: 1px;
}
.mx-footer__brand {
  display: flex;
  align-items: center;
  text-decoration: none;
}
.mx-footer__brand :deep(.brand-logo__wordmark) {
  height: 64px;
  width: auto;
}
.mx-footer__blurb {
  max-width: 300px;
  margin: 0;
  color: var(--mx-body);
  font-size: 15px;
  line-height: 1.55;
  letter-spacing: -0.012em;
}
.mx-footer__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  background-color: var(--mx-brand-a11);
  color: var(--mx-brand);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
}
.mx-footer__status-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background-color: var(--mx-brand);
}

/* Product | General | Connect (spans both rows); Legal sits under Product + General, links 2 x 2 */
.mx-footer__columns {
  display: grid;
  flex: 2 0 0;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.8fr) minmax(0, 1.9fr);
  grid-template-rows: auto 1fr;
  gap: 40px 32px;
  width: 1px;
}
.mx-footer__links { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
.mx-footer__col--product { grid-column: 1; grid-row: 1; }
.mx-footer__col--general { grid-column: 2; grid-row: 1; }
.mx-footer__col--legal { grid-column: 1 / 3; grid-row: 2; }
.mx-footer__col--legal .mx-footer__links {
  display: grid;
  /* same tracks as Product | General above, so the second legal column lines up under General */
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.8fr);
  gap: 12px 32px;
  width: 100%;
}
.mx-footer__connect { grid-column: 3; grid-row: 1 / 3; }
.mx-footer__col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
.mx-footer__head {
  margin: 0;
  padding-bottom: 4px;
  color: var(--mx-ink);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: -0.012em;
}
.mx-footer__link {
  color: var(--mx-body);
  font-size: 14px;
  line-height: 1.5;
  letter-spacing: -0.012em;
  text-decoration: none;
  transition: color 0.24s var(--mx-ease);
}
a.mx-footer__link:hover { color: var(--mx-ink); }

.mx-footer__wordmark {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  user-select: none;
}
.mx-footer__top > :not(.mx-footer__wordmark) { position: relative; z-index: 1; }
.mx-footer__wordmark span {
  display: block;
  font-size: 300px;
  font-weight: 700;
  line-height: 0.8;
  letter-spacing: -0.055em;
  white-space: pre;
  color: transparent;
  background-image: linear-gradient(0deg, rgba(84, 42, 116, 0.16) 0%, rgba(126, 72, 155, 0.08) 55%, rgba(84, 42, 116, 0) 95%);
  -webkit-background-clip: text;
  background-clip: text;
  /* Diffused: edges that melt into the footer */
  -webkit-mask-image: radial-gradient(ellipse 60% 70% at 50% 55%, #000 30%, transparent 100%);
  mask-image: radial-gradient(ellipse 60% 70% at 50% 55%, #000 30%, transparent 100%);
}

.mx-footer__bottom {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding-top: 32px;
  box-shadow: inset 0 1px 0 var(--mx-line);
}
.mx-footer__legal {
  margin: 0;
  color: var(--mx-muted);
  text-align: center;
  font-size: 13px;
  line-height: 1.5;
  letter-spacing: -0.012em;
}
.mx-footer__stores {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: max-content;
  max-width: 100%;
}
/* social icons spread across the same width as the two store badges above */
.mx-footer__social {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
}
.mx-footer__social-link {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  transition: transform 0.24s var(--mx-ease), box-shadow 0.24s var(--mx-ease);
}
.mx-footer__social-link:hover { transform: translateY(-2px); box-shadow: 0 8px 18px -8px rgba(20, 18, 23, 0.45); }
.mx-footer__social-link svg { width: 24px; height: 24px; }
.mx-footer__social-link.is-fb { background: #1877F2; }
.mx-footer__social-link.is-x { background: #000; }
.mx-footer__social-link.is-ig { background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%); }
.mx-footer__social-link.is-in { background: #0A66C2; }

a.mx-footer__status { text-decoration: none; }
a.mx-footer__status:hover { background-color: var(--mx-brand-a11); color: var(--mx-brand-hover); }
.mx-footer__apps { display: flex; flex-wrap: wrap; gap: 8px; }
.mx-footer__app {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 14px 0 10px;
  border-radius: 10px;
  background-color: var(--mx-ink);
  color: #fff;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.05;
  transition: background-color 0.24s var(--mx-ease);
}
.mx-footer__app:hover { background-color: var(--mx-brand); }
.mx-footer__app svg { width: 20px; height: 20px; flex: none; }
.mx-footer__app span { display: flex; flex-direction: column; }
.mx-footer__app small { font-size: 10px; font-weight: 400; opacity: 0.75; }

.mx-footer__wa {
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--mx-line);
}
.mx-footer__wa li { border-bottom: 1px solid var(--mx-line); }
.mx-footer__wa-row {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  padding: 10px 4px;
  color: inherit;
  text-decoration: none;
  transition: background-color 0.24s var(--mx-ease);
}
.mx-footer__wa-row:hover { background-color: var(--mx-brand-a11); }
.mx-footer__wa-icon {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background-color: #25d3661f;
  color: #1da851;
  transition: background-color 0.24s var(--mx-ease), color 0.24s var(--mx-ease);
}
.mx-footer__wa-icon svg { width: 15px; height: 15px; }
.mx-footer__wa-row:hover .mx-footer__wa-icon { background-color: #25d366; color: #fff; }
.mx-footer__wa-region { color: var(--mx-body); font-size: 13px; line-height: 1.35; letter-spacing: -0.012em; }
.mx-footer__wa-number {
  color: var(--mx-ink);
  font-size: 14px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.012em;
  white-space: nowrap;
}

.mx-footer__offices {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px;
  width: 100%;
  margin-top: 64px;
  margin-bottom: 40px;
  padding-top: 32px;
  box-shadow: inset 0 1px 0 var(--mx-line);
}
.mx-footer__operate { display: flex; flex-direction: column; gap: 4px; padding-bottom: 24px; }
.mx-footer__office { display: flex; flex-direction: column; gap: 4px; }
.mx-footer__text { margin: 0; color: var(--mx-body); font-size: 14px; line-height: 1.5; letter-spacing: -0.012em; }

.mx-footer__reg {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 36px 0 28px;
  box-shadow: inset 0 1px 0 var(--mx-line);
  text-align: center;
}
.mx-footer__reg p { max-width: 880px; margin: 0; color: var(--mx-muted); font-size: 12.5px; line-height: 1.65; }
.mx-footer__reg strong { color: var(--mx-body); font-weight: 600; }
.mx-footer__reg a { color: var(--mx-brand); text-decoration: underline; text-underline-offset: 2px; }
.mx-footer__reg .mx-footer__reg-main { color: var(--mx-body); font-size: 13.5px; }
.mx-footer__reg .mx-footer__reg-head { margin-top: 28px; color: var(--mx-ink); font-size: 14px; font-weight: 600; }
.mx-footer__lics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr)); /* equal boxes, as wide as the longer text */
  gap: 12px;
  width: fit-content;
  max-width: 100%;
  margin-top: 14px;
}
.mx-footer__lic {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 18px 20px;
  border-radius: 16px;
  background: var(--mx-white);
  box-shadow: inset 0 0 0 1px var(--mx-line);
}
.mx-footer__lic b { color: var(--mx-ink); font-size: 16px; font-weight: 600; letter-spacing: -0.015em; }
.mx-footer__lic span { color: var(--mx-body); font-size: 13.5px; line-height: 1.45; }
.mx-footer__lic em {
  margin-top: 8px;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--mx-brand-tint-2, #ede3f5);
  color: var(--mx-brand);
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
}
.mx-footer__reg .mx-footer__reg-note { margin-top: 14px; color: var(--mx-body); font-size: 13px; }
.mx-footer__reg-fine {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  width: 100%;
  margin-top: 28px;
  padding-top: 24px;
  box-shadow: inset 0 1px 0 var(--mx-line);
}

@media (max-width: 1199.98px) {
  .mx-footer { padding-top: 104px; }
  .mx-footer__inner { padding: 96px 32px 32px; }
  .mx-footer__top { flex-direction: column; gap: 48px; }
  .mx-footer__brandcol,
  .mx-footer__columns { flex: none; width: 100%; }
  .mx-footer__wordmark span { font-size: 180px; }
  .mx-footer__brand :deep(.brand-logo__wordmark) { height: 56px; }
  .mx-footer__legal { flex: none; width: 100%; }
}

@media (max-width: 809.98px) {
  .mx-footer { padding-top: 72px; }
  .mx-footer__inner { padding: 64px 20px 32px; }
  .mx-footer__columns { grid-template-columns: repeat(2, minmax(50px, 1fr)); gap: 40px 32px; }
  .mx-footer__col--legal { grid-column: 1 / -1; grid-row: 2; }
  .mx-footer__col--legal .mx-footer__links { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .mx-footer__connect { grid-column: 1 / -1; grid-row: 3; }
  .mx-footer__lics { grid-template-columns: minmax(0, 1fr); width: 100%; }
  .mx-footer__wordmark span { font-size: 96px; }
  .mx-footer__brand :deep(.brand-logo__wordmark) { height: 48px; }
  .mx-footer__offices { grid-template-columns: 1fr; gap: 20px; margin-top: 48px; }
}
</style>
