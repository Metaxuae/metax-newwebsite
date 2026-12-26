<script setup>
// "Mobile app": copy column (store buttons, four feature tabs) beside the same 620px lilac panel as How It Works and
// Multi-Currency, holding a store QR code and an interactive demo phone. The phone, tabs and QR switch are wired up
// by mobileAppDemo.js, which writes to this DOM directly: keep this component free of reactive state.
// Styles are not scoped because the demo's screens are created by that script; every class is prefixed mx-getapp.
import { onMounted, ref } from 'vue'
import SplitWords from '@/motion/SplitWords.vue'
import StoreButtons from './StoreButtons.vue'
import { APP_QR } from './appQr.js'
import { initAppDemo } from './mobileAppDemo.js'

const root = ref(null)
onMounted(() => initAppDemo(root.value))
</script>

<template>
  <section class="mx-getapp" id="mobile-app" ref="root" data-section="mobile-app" data-anchor="mobile-app" aria-labelledby="mx-getapp-title">
    <div class="mx-getapp__in">
      <div>
        <p v-appear="{ x: -40, y: 0, duration: 0.7, amount: 0.1 }" class="mx-eyebrow">Mobile app</p>
        <h2 id="mx-getapp-title" class="mx-h2 mx-getapp__title"><SplitWords text="Every account, on your phone." /></h2>
        <p class="mx-lead">Check balances, send transfers and exchange currency in the Metax app, using the same accounts you manage on the web.</p>
        <StoreButtons />
        <p class="mx-getapp__note">Free to download. iPhone and iPad need iOS 13 or later.</p>
        <div class="mx-getapp__tabs" role="tablist" aria-label="What you can do in the app">
          <button type="button" role="tab" class="mx-getapp__tab" id="mx-getapp-t0" aria-controls="mx-getapp-screen" aria-selected="true" tabindex="0"><b><span class="mx-getapp__long">Your accounts at a glance</span><span class="mx-getapp__short">Home</span></b><i>Open an account for its balance, transactions and statements.</i></button>
          <button type="button" role="tab" class="mx-getapp__tab" id="mx-getapp-t1" aria-controls="mx-getapp-screen" aria-selected="false" tabindex="-1"><b><span class="mx-getapp__long">Send from anywhere</span><span class="mx-getapp__short">Transfers</span></b><i>UK Faster Payments, SEPA, CHAPS, SWIFT, AED and USD transfers from one list.</i></button>
          <button type="button" role="tab" class="mx-getapp__tab" id="mx-getapp-t2" aria-controls="mx-getapp-screen" aria-selected="false" tabindex="-1"><b><span class="mx-getapp__long">Everyone you pay, saved</span><span class="mx-getapp__short">Payees</span></b><i>Beneficiaries are grouped by payment type, so paying someone again takes a few taps.</i></button>
          <button type="button" role="tab" class="mx-getapp__tab" id="mx-getapp-t3" aria-controls="mx-getapp-screen" aria-selected="false" tabindex="-1"><b><span class="mx-getapp__long">Manage your account</span><span class="mx-getapp__short">More</span></b><i>Account details, security and support, all in one place.</i></button>
        </div>
        <p class="mx-getapp__desc" aria-hidden="true">Open an account for its balance, transactions and statements.</p>
      </div>
      <div class="mx-getapp__stage">
        <img class="mx-getapp__x" src="/metax-mark.svg" alt="" loading="lazy">
        <p class="mx-getapp__tag">Interactive demo <span>Sample data</span></p>
        <div class="mx-getapp__qr">
          <p>Scan with your phone to get the app</p>
          <svg data-qr="ios" :viewBox="`-1 -1 ${APP_QR.ios.size} ${APP_QR.ios.size}`" role="img" aria-label="QR code for the App Store" shape-rendering="crispEdges"><path fill="#141217" :d="APP_QR.ios.path" /></svg>
          <svg data-qr="android" hidden :viewBox="`-1 -1 ${APP_QR.android.size} ${APP_QR.android.size}`" role="img" aria-label="QR code for Google Play" shape-rendering="crispEdges"><path fill="#141217" :d="APP_QR.android.path" /></svg>
          <div class="mx-getapp__os"><button type="button" data-os="ios" aria-pressed="true">iPhone</button><button type="button" data-os="android" aria-pressed="false">Android</button></div>
        </div>
        <div class="mx-getapp__phone">
          <div class="mx-getapp__glass">
            <img class="mx-getapp__shot is-on" data-nav="0" alt="" width="590" height="1280" src="../../../images/app/home.webp" loading="lazy" decoding="async">
            <img class="mx-getapp__shot" data-nav="1" alt="" width="590" height="1280" src="../../../images/app/transfers.webp" loading="lazy" decoding="async">
            <img class="mx-getapp__shot" data-nav="2" alt="" width="590" height="1280" src="../../../images/app/beneficiaries.webp" loading="lazy" decoding="async">
            <img class="mx-getapp__shot" data-nav="4" alt="" width="590" height="1280" src="../../../images/app/more.webp" loading="lazy" decoding="async">
            <button type="button" class="mx-getapp__toast" tabindex="-1" data-a="open:GBP"></button>
            <div class="mx-getapp__scr" role="tabpanel" id="mx-getapp-screen" aria-labelledby="mx-getapp-t0" tabindex="-1"></div>
            <div class="mx-getapp__nav" role="group" aria-label="App menu"><button type="button" data-a="go:home" aria-label="Home"></button><button type="button" data-a="go:transfer" aria-label="Transfers"></button><button type="button" data-a="go:people" aria-label="Beneficiaries"></button><button type="button" data-a="miss:Wallets" aria-label="Wallets"></button><button type="button" data-a="go:profile" aria-label="More"></button></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style>
.mx-getapp{--c-brand:var(--mx-brand,#542a74);--c-tint:var(--mx-brand-tint,#f1eaf6);--c-ink:var(--mx-ink,#141217);--c-body:var(--mx-body,#514a55);--c-muted:var(--mx-muted,#716a75);--c-line:var(--mx-line,#150f1817);--c-ease:var(--mx-ease);--c-mono:var(--mx-mono,"IBM Plex Mono",ui-monospace,Menlo,monospace);padding:0 40px 128px;background:var(--mx-paper);font-family:var(--mx-font,"Inter",system-ui,-apple-system,"Segoe UI",sans-serif);color:var(--c-ink);scroll-margin-top:100px}
.mx-getapp *,.mx-getapp *::before{box-sizing:border-box}
.mx-getapp p,.mx-getapp h2{margin:0}
.mx-getapp button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:inherit}
.mx-getapp__in{max-width:var(--mx-container,1200px);margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr) 620px;gap:48px;align-items:center}
.mx-getapp .mx-lead{margin:20px 0 24px}
.mx-getapp__note{margin-top:12px!important;font-size:13px;line-height:1.5;color:var(--c-muted)}
.mx-getapp .mx-getapp__title{margin-top:20px}
.mx-getapp__tabs{margin-top:32px;border-top:1px solid var(--c-line)}
.mx-getapp .mx-getapp__tab{display:block;width:100%;padding:16px 0 16px 20px;border-bottom:1px solid var(--c-line);position:relative}
.mx-getapp__tab::before{content:"";position:absolute;left:0;top:16px;bottom:16px;width:3px;border-radius:3px;background:var(--c-brand);transform:scaleY(0);transition:transform .35s var(--c-ease)}
.mx-getapp__tab[aria-selected=true]::before{transform:none}
.mx-getapp__tab b{display:block;font-size:17px;line-height:1.35;font-weight:600;letter-spacing:-.02em;color:var(--c-muted);transition:color .2s}
.mx-getapp__tab:hover b,.mx-getapp__tab[aria-selected=true] b{color:var(--c-ink)}
.mx-getapp__tab i{display:none;font-style:normal;margin-top:4px;font-size:15px;line-height:1.5;color:var(--c-body)}
.mx-getapp__tab[aria-selected=true] i{display:block}
.mx-getapp__short,.mx-getapp__desc{display:none}
.mx-getapp :focus-visible{outline:2px solid var(--c-brand);outline-offset:3px;border-radius:8px}
.mx-getapp__stage{position:relative;overflow:hidden;border-radius:26px;background:radial-gradient(80% 60% at 85% 10%,#ffffff8c 0%,#fff0 60%),linear-gradient(160deg,#e8ddef 0%,#ebdcf3 60%,#ecdff3 100%);box-shadow:inset 0 0 0 1px #542a744d;height:688px;display:flex;justify-content:flex-end;align-items:center;padding:0 48px}
.mx-getapp__x{position:absolute;left:-150px;top:-70px;width:560px;height:560px;opacity:.07;pointer-events:none}
.mx-getapp__tag{position:absolute;left:32px;top:32px;font:500 12px/1.6 var(--c-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--c-body)}
.mx-getapp__tag span{display:block;color:var(--c-muted)}
.mx-getapp__qr{position:absolute;left:32px;bottom:32px;width:196px;padding:16px;border-radius:18px;background:#fff}
.mx-getapp__qr p{font-size:14px;line-height:1.35;font-weight:600;letter-spacing:-.01em;margin-bottom:12px}
.mx-getapp__qr svg{display:block;width:100%;height:auto}
.mx-getapp__qr [hidden]{display:none}
.mx-getapp__os{display:grid;grid-template-columns:1fr 1fr;margin-top:12px;padding:3px;border-radius:999px;background:var(--c-tint)}
.mx-getapp .mx-getapp__os button{padding:7px 0;border-radius:999px;text-align:center;font-size:13px;font-weight:500;color:var(--c-body)}
.mx-getapp .mx-getapp__os button[aria-pressed=true]{background:#fff;color:var(--c-brand);box-shadow:0 1px 3px #21102f29}
.mx-getapp__phone{position:relative;flex:none;width:296px;height:623px;padding:8px;border-radius:46px;background:#120a19;box-shadow:0 28px 48px -20px #21102f73;transition:transform .5s var(--c-ease)}
.mx-getapp__glass{position:relative;height:100%;border-radius:38px;overflow:hidden;background:#fff}
/* the app screenshots, 590 x 1280, shown at 280px wide */
.mx-getapp__shot{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .25s}
.mx-getapp__shot.is-on{opacity:1}
.mx-getapp .mx-getapp__spot{position:absolute;border-radius:12px}
.mx-getapp .mx-getapp__spot:hover{background:#7b52e014}
.mx-getapp .mx-getapp__spot:active{background:#7b52e02e}
.mx-getapp__peek{position:absolute;left:46px;top:198px;width:74px;height:17px;background:#f4f2ff;font-size:13px;line-height:17px;font-weight:600;color:#3b3f55;letter-spacing:-.02em;white-space:nowrap;font-variant-numeric:tabular-nums}
.mx-getapp .mx-getapp__peekbtn{left:92px;top:196px;width:20px;height:20px;border-radius:50%}
.mx-getapp .mx-getapp__peekbtn::after{content:"";position:absolute;inset:-10px -8px}
.mx-getapp .mx-getapp__peekbtn.is-on{left:122px;background:#fdfdff;color:#8d8d99;display:grid;place-items:center}
.mx-getapp__peekbtn svg{width:13px;height:13px}
.mx-getapp__phone{--c-brand:#6233ab;--mx-brand-hover:#50278f}
.mx-getapp__scr{position:absolute;inset:37px 0 58px;overflow:hidden auto;background:#f0effa;scrollbar-width:none;outline:0!important}
.mx-getapp__scr::-webkit-scrollbar{display:none}
.mx-getapp__scr.is-shot{inset:0 0 58px;overflow:hidden;background:none}
.mx-getapp__v{padding:0 14px 12px}
.mx-getapp__v.is-fwd{animation:mx-getapp-in .4s var(--c-ease)}
.mx-getapp__v.is-back{animation:mx-getapp-back .4s var(--c-ease)}
@keyframes mx-getapp-in{from{opacity:0;transform:translateX(26px)}}
@keyframes mx-getapp-back{from{opacity:0;transform:translateX(-26px)}}
.mx-getapp__phone button{transition:transform .15s,background .2s,opacity .2s;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.mx-getapp__phone button:active{transform:scale(.96)}
.mx-getapp__hd{display:flex;align-items:center;gap:4px;height:42px;margin:0 -14px 12px;padding:0 16px;background:#fff}
.mx-getapp__hd em{flex:1;font-style:normal;font-size:15px;font-weight:600;color:#6f7890}
.mx-getapp .mx-getapp__back,.mx-getapp .mx-getapp__eye{width:34px;height:34px;flex:none;border-radius:50%;display:grid;place-items:center;color:var(--c-brand)}
.mx-getapp .mx-getapp__back{margin-left:-6px}
.mx-getapp__back svg,.mx-getapp__eye svg{width:20px;height:20px}
.mx-getapp .mx-getapp__back:hover,.mx-getapp .mx-getapp__eye:hover{background:#e4dcfb}
.mx-getapp .mx-getapp__hero .mx-getapp__eye{margin:-4px -4px 0 auto;color:#fff}
.mx-getapp .mx-getapp__hero .mx-getapp__eye:hover{background:#ffffff26}
.mx-getapp__fl{width:34px;height:34px;flex:none;border-radius:50%;display:block}
.mx-getapp .mx-getapp__scr small{display:block;font-size:11.5px;font-weight:400;color:var(--c-muted);line-height:1.35}
.mx-getapp__num{font-size:14px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.mx-getapp__up{color:#1d7a46}
.mx-getapp__hero{padding:16px;border-radius:20px;background:linear-gradient(150deg,#6a3fc4,#4a2a8c);color:#fff}
.mx-getapp .mx-getapp__hero small{color:#e6dcfb}
.mx-getapp__hero>div{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600}
.mx-getapp__hero strong{display:block;margin:16px 0 4px;font-size:28px;line-height:1.1;font-weight:600;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.mx-getapp__acts{display:grid;grid-template-columns:repeat(4,1fr);margin:14px -6px 14px}
.mx-getapp .mx-getapp__acts button{text-align:center;font-size:11px;color:var(--c-body)}
.mx-getapp__acts svg{display:block;margin:0 auto 6px;width:42px;height:42px;padding:11px;border-radius:50%;background:#e4dcfb;color:var(--c-brand);transition:background .2s}
.mx-getapp__acts button:hover svg{background:#d3c6fa}
.mx-getapp__chips{display:flex;align-items:center;gap:5px;margin-bottom:10px}
.mx-getapp .mx-getapp__chips button:not(.mx-getapp__back){flex:1;height:32px;border-radius:999px;text-align:center;font-size:12.5px;font-weight:500;color:var(--c-body)}
.mx-getapp .mx-getapp__chips button[aria-pressed=true]{background:#e4dcfb!important;color:var(--c-brand);font-weight:600}
.mx-getapp__box{padding:4px 14px;margin-bottom:16px;border-radius:16px;background:#fff;box-shadow:0 2px 8px #3b2a6614}
.mx-getapp__box .mx-getapp__tx{padding:14px 0;gap:12px;font-weight:400;color:var(--c-body)}
.mx-getapp__box .mx-getapp__num{color:var(--c-ink);font-size:13px}
.mx-getapp__tx.is-new{animation:mx-getapp-new 1.6s var(--c-ease)}
@keyframes mx-getapp-new{0%{opacity:0;transform:translateY(-12px)}30%{opacity:1;transform:none;background:#d3c6fa;box-shadow:0 0 0 6px #d3c6fa}}
.mx-getapp__to{display:flex;justify-content:space-between;padding:12px 14px;border-radius:14px;background:#fff;box-shadow:0 2px 8px #3b2a6614;font-size:13px;color:var(--c-body)}
.mx-getapp__to b{font-weight:600;color:var(--c-ink)}
.mx-getapp__big{margin-top:16px;text-align:center;font-size:38px;line-height:1.1;font-weight:600;letter-spacing:-.045em;font-variant-numeric:tabular-nums}
.mx-getapp__hint{margin:6px 0 10px;text-align:center;font-size:12.5px;color:var(--c-muted)}
.mx-getapp .is-bad{color:var(--mx-red,#c23b2e)}
.mx-getapp__pad{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-bottom:12px}
.mx-getapp .mx-getapp__pad button{height:44px;border-radius:12px;text-align:center;font-size:19px;font-weight:500}
.mx-getapp .mx-getapp__pad button:hover{background:#fff}
.mx-getapp__pad svg{width:21px;height:21px;display:block;margin:auto}
.mx-getapp__code{display:flex;justify-content:center;gap:7px;margin:70px 0 18px}
.mx-getapp__code i{width:36px;height:46px;border-radius:11px;background:#fff;display:grid;place-items:center;font-style:normal;font-size:20px;font-weight:600;transition:background .2s}
.mx-getapp__code i.is-on{background:#d3c6fa}
.mx-getapp__done{padding:62px 0 40px;text-align:center}
.mx-getapp__done svg{width:76px;fill:#e4dcfb;color:var(--c-brand);margin-bottom:18px}
.mx-getapp__done svg path{fill:none;stroke:currentColor;stroke-width:4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:40;animation:mx-getapp-tick .6s .15s both}
@keyframes mx-getapp-tick{from{stroke-dashoffset:40}}
.mx-getapp__done strong{display:block;font-size:24px;font-weight:600;letter-spacing:-.035em}
.mx-getapp__done p{margin-top:6px;font-size:14px;color:var(--c-body)}
.mx-getapp .mx-getapp__ask{display:block;width:100%;margin-top:9px;padding:13px;border-radius:999px;background:#e4dcfb;color:var(--c-brand);text-align:center;font-size:13.5px;font-weight:500}
.mx-getapp .mx-getapp__ask:hover{background:#d3c6fa}
.mx-getapp__chat{display:flex;flex-direction:column;align-items:flex-start;gap:8px;margin-bottom:18px}
.mx-getapp__chat p{max-width:86%;padding:10px 13px;border-radius:16px 16px 16px 5px;background:#fff;font-size:13px;line-height:1.45}
.mx-getapp__chat .is-me{align-self:flex-end;border-radius:16px 16px 5px 16px;background:var(--c-brand);color:#fff}
.mx-getapp .mx-getapp__toast{position:absolute;z-index:3;left:10px;right:10px;top:40px;display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:18px;background:#fff;box-shadow:0 14px 34px -10px #21102f80,0 0 0 1px var(--c-line);font-size:13.5px;font-weight:600;transform:translateY(-130px);visibility:hidden;transition:transform .5s var(--c-ease),visibility 0s .5s}
.mx-getapp .mx-getapp__toast.is-on{transform:none;visibility:visible;transition-delay:0s}
.mx-getapp__glass small{display:block;font-size:11.5px;font-weight:400;color:var(--c-muted);line-height:1.35}
.mx-getapp__phone:not(.is-used) .mx-getapp__scr.is-shot::after{content:"";position:absolute;left:12.8%;top:122px;width:74.6%;height:123px;border-radius:12px;pointer-events:none;animation:mx-getapp-hint 2s 1s 3}
@keyframes mx-getapp-hint{0%{box-shadow:0 0 0 0 #7b52e080}70%,100%{box-shadow:0 0 0 12px #7b52e000}}
.mx-getapp__sub{font-size:13px;font-weight:600;margin-bottom:4px}
.mx-getapp__tx{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--c-line);font-size:13.5px;font-weight:500}
.mx-getapp__tx:last-child{border:0}
.mx-getapp__pair{position:relative;display:grid;gap:6px}
.mx-getapp__fx{padding:10px 14px 9px;border-radius:16px;background:#fff;box-shadow:0 2px 8px #3b2a6614}
.mx-getapp__fx div{display:flex;justify-content:space-between;align-items:center;margin-top:2px}
.mx-getapp__fx u{text-decoration:none;font-size:24px;font-weight:600;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.mx-getapp .mx-getapp__fx button{display:flex;align-items:center;gap:6px;padding:5px 7px 5px 5px;border-radius:99px;background:#f0effa;font-size:13px;font-weight:600}
.mx-getapp__fx .mx-getapp__fl{width:22px;height:22px}
.mx-getapp__fx button svg:last-child{width:13px;height:13px}
.mx-getapp .mx-getapp__swap{position:absolute;left:50%;top:50%;width:34px;height:34px;margin:-17px;border-radius:50%;display:grid;place-items:center;background:var(--c-brand);color:#fff;border:3px solid #f0effa}
.mx-getapp__swap svg{width:15px;height:15px}
.mx-getapp__rate{display:flex;justify-content:space-between;margin:10px 2px 6px;font-size:12.5px;color:var(--c-body)}
.mx-getapp__rate b{font-weight:600;color:var(--c-ink)}
.mx-getapp .mx-getapp__cta{display:block;width:100%;padding:14px;border-radius:999px;background:var(--c-brand);color:#fff;text-align:center;font-size:14px;font-weight:500}
.mx-getapp .mx-getapp__cta:hover{background:var(--mx-brand-hover,#43215d)}
.mx-getapp .mx-getapp__cta:disabled{opacity:.4;cursor:not-allowed}
.mx-getapp__nav{position:absolute;z-index:1;inset:auto 0 0;height:58px;display:grid;grid-template-columns:repeat(5,1fr)}
.mx-getapp .mx-getapp__nav button{border-radius:12px}
.mx-getapp .mx-getapp__nav button:hover{background:#7b52e00f}
@media (max-width:1199.98px){.mx-getapp{padding:0 32px 104px}.mx-getapp__in{grid-template-columns:minmax(0,1fr);gap:40px}.mx-getapp__stage{width:100%;max-width:620px}}
@media (max-width:809.98px){.mx-getapp{padding:0 20px 72px}.mx-getapp__in{gap:0}
.mx-getapp__qr{display:none}.mx-getapp__stage{justify-content:center;padding:0}.mx-getapp__tag{top:14px;left:0;right:0;text-align:center}.mx-getapp__tag span{display:inline}.mx-getapp__tag span::before{content:"· "}.mx-getapp__phone{margin-top:20px}
.mx-getapp__tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:0;padding:4px;border:0;border-radius:999px;background:var(--mx-brand-tint-2,#ebe0f3)}
.mx-getapp .mx-getapp__tab{padding:12px 0;border:0;border-radius:999px;text-align:center}
.mx-getapp__tab::before,.mx-getapp__long{display:none}.mx-getapp__short{display:inline}
.mx-getapp__tab b{font-size:14px;letter-spacing:-.01em;color:var(--c-body)}
.mx-getapp__tab[aria-selected=true]{background:#fff!important;box-shadow:0 1px 3px #21102f29}
.mx-getapp__tab[aria-selected=true] i{display:none}
.mx-getapp__desc{display:block;min-height:4.5em;padding:14px 4px;font-size:15px;line-height:1.5;color:var(--c-body)}
}
@media (max-width:359px){.mx-getapp__phone{zoom:.9}}
@media (prefers-reduced-motion:reduce){.mx-getapp *,.mx-getapp *::before,.mx-getapp svg path{transition:none!important;animation:none!important}}
</style>
