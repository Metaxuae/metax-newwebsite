<script setup>
import SyncomLogo from './SyncomLogo.vue'
import { navigate } from '@/pages/LandingPages/nav'
</script>

<template>
  <footer class="site-footer">
    <div class="footer-main">
      <div class="footer-brand">
        <a class="brand footer-brand-lockup" href="/" aria-label="Syncom CardProcessor home" @click.prevent="navigate('/')">
          <SyncomLogo />
        </a>
        <p>Card payment processing for your business. One clear place to manage payment operations.</p>
        <span class="footer-promise">
          <span class="footer-promise__dot" aria-hidden="true"></span>
          Card payments, made clear
        </span>
      </div>

      <nav class="footer-links" aria-label="Footer navigation">
        <div>
          <b>Product</b>
          <a href="/" @click.prevent="navigate('/')">Cards</a>
          <a>Expenses</a>
          <a>Bill pay</a>
          <a>Approvals</a>
          <a href="/pricing" @click.prevent="navigate('/pricing')">Pricing</a>
        </div>
        <div>
          <b>Company</b>
          <a href="/about" @click.prevent="navigate('/about')">About</a>
          <a href="/" @click.prevent="navigate('/')">Careers</a>
          <a href="/contact" @click.prevent="navigate('/contact')">Contact</a>
          <a href="/journal" @click.prevent="navigate('/journal')">Journal</a>
        </div>
        <div>
          <b>Resources</b>
          <a>Help center</a>
          <a>Integrations</a>
          <a>Security</a>
          <a>Status</a>
        </div>
        <div>
          <b>Legal</b>
          <p>Privacy</p>
          <a>Terms</a>
          <a>Cardholder Terms</a>
          <a>DPA</a>
        </div>
      </nav>
    </div>

    <div class="footer-watermark" aria-hidden="true">syncom</div>
    <div class="footer-bottom">
      <span>© 2026 Syncom CardProcessor. Cards are issued by a partner bank under license. Deposits are held at partner institutions.</span>
      <div class="footer-bottom-actions">
        <nav class="footer-socials" aria-label="Social media">
          <a class="footer-social-link footer-social-link--filled" href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="X">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.9 1.5h3.7l-8.1 9.2L24 23h-7.4l-5.8-7.6L4.1 23H.4L9 13.2 0 1.5h7.6l5.2 6.9zm-1.3 19.4h2.1L6.5 3.5H4.3z" />
            </svg>
          </a>
          <a class="footer-social-link footer-social-link--filled" href="https://github.com/" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.2.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.5 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17 4.4 18 4.7 18 4.7c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.3.8 1 .8 2v3.3c0 .4.2.7.8.6A11.1 11.1 0 0 0 12 .9z" />
            </svg>
          </a>
          <a class="footer-social-link" href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M7 10v7m0-10v.01M11 17v-7m0 3a3 3 0 0 1 6 0v4" />
            </svg>
          </a>
        </nav>
      </div>
    </div>
  </footer>
</template>
