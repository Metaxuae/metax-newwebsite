// Interactive phone demo of the Mobile app section (MobileAppSection.vue renders the frame and calls this on mount).
// The four main screens are app screenshots (resources/images/app/*.webp, 590 x 1280) with transparent tap areas on top;
// account, transfer, exchange, statement and support screens are drawn here as HTML.
// It owns the DOM inside the section, so MobileAppSection.vue must stay free of reactive state.
export function initAppDemo(root) {
  const FLAG = {"GBP": "<path fill='#1f3478' d='M0 0h34v34H0z'/><path stroke='#fff' stroke-width='6' d='m0 0 34 34M34 0 0 34'/><path stroke='#cf2539' stroke-width='2.2' d='m0 0 34 34M34 0 0 34'/><path stroke='#fff' stroke-width='10' d='M17 0v34M0 17h34'/><path stroke='#cf2539' stroke-width='6' d='M17 0v34M0 17h34'/>", "EUR": "<path fill='#24459c' d='M0 0h34v34H0z'/><circle cx='17.0' cy='7.0' r='1.4' fill='#ffd23f'/><circle cx='22.0' cy='8.3' r='1.4' fill='#ffd23f'/><circle cx='25.7' cy='12.0' r='1.4' fill='#ffd23f'/><circle cx='27.0' cy='17.0' r='1.4' fill='#ffd23f'/><circle cx='25.7' cy='22.0' r='1.4' fill='#ffd23f'/><circle cx='22.0' cy='25.7' r='1.4' fill='#ffd23f'/><circle cx='17.0' cy='27.0' r='1.4' fill='#ffd23f'/><circle cx='12.0' cy='25.7' r='1.4' fill='#ffd23f'/><circle cx='8.3' cy='22.0' r='1.4' fill='#ffd23f'/><circle cx='7.0' cy='17.0' r='1.4' fill='#ffd23f'/><circle cx='8.3' cy='12.0' r='1.4' fill='#ffd23f'/><circle cx='12.0' cy='8.3' r='1.4' fill='#ffd23f'/>", "USD": "<path fill='#fff' d='M0 0h34v34H0z'/><path stroke='#c22f42' stroke-width='2.7' d='M0 1.3h34M0 6.6h34M0 11.8h34M0 17h34M0 22.2h34M0 27.5h34M0 32.7h34'/><path fill='#2f3d74' d='M0 0h17v18H0z'/><path stroke='#fff' stroke-width='1.4' stroke-linecap='round' stroke-dasharray='0 4' d='M5 5h11M7 9h9M5 13h11'/>", "AED": "<path fill='#fff' d='M0 0h34v34H0z'/><path fill='#12803f' d='M0 0h34v11.3H0z'/><path fill='#17151a' d='M0 22.7h34V34H0z'/><path fill='#d22b34' d='M0 0h10v34H0z'/>"}, ICON = {"home": "M4 11l8-7 8 7v9h-5v-6H9v6H4z", "send": "M21 3 10 14M21 3l-7 18-4-7-7-4z", "people": "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.5a3.3 3.3 0 0 1 0 6.2M18 14.4c2.200.8 3.500 2.900 3.500 5.600", "fx": "M4 9h15l-4-4M20 15H5l4 4", "user": "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 3.500-6.500 8-6.500s8 2.500 8 6.500", "list": "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01", "doc": "M6 3h8l5 5v13H6zM14 3v5h5M9 13h6M9 17h6", "chat": "M4 5h16v11H10l-5 4v-4H4z", "globe": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18", "back": "M15 5l-7 7 7 7", "next": "M9 5l7 7-7 7", "down": "M5 9l7 7 7-7", "swap": "M8 4v16l-4-4M16 20V4l4 4", "eye": "M2 12s3.5-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", "eyeoff": "M3 3l18 18M10 5.200C17 4 22 12 22 12s-1 2-3 4M6 7c-2.600 2-4 5-4 5s3.500 7 10 7c1.500 0 2.800-.4 4-.9", "del": "M9 5h12v14H9l-7-7zM12 9l6 6M18 9l-6 6"};
  const flag = (c) => `<svg class="mx-getapp__fl" viewBox="0 0 34 34" aria-hidden="true">${FLAG[c]}</svg>`;
  const icon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;

  // ---- Sample data. Every name, balance and rate here is made up for the demo. ----
  const PER_GBP = { GBP: 1, EUR: 1.15, USD: 1.3, AED: 4.77 };
  const CODES = Object.keys(PER_GBP);
  const SIGN = { GBP: '£', EUR: '€', USD: '$', AED: 'AED ' };
  const PAY = [
    { t: 'UK Faster Payments', c: 'GBP', to: 'Brightline Print Ltd' },
    { t: 'AED transfer', c: 'AED', to: 'Oasis Events FZ-LLC' },
    { t: 'USD transfer', c: 'USD', to: 'Harbor Catering LLC' },
    { t: 'SEPA', c: 'EUR', to: 'Nordhaus Hosting GmbH' },
    { t: 'CHAPS', c: 'GBP', to: 'Brightline Print Ltd' },
    { t: 'SWIFT', c: 'USD', to: 'Lumen Supplies Pte' },
  ];
  // Tap areas over the app screenshots: [action, label, x, y, width, height] in screenshot pixels (590 x 1280).
  const SPOTS = {
    home: [
      ['open:GBP', 'GBP account details', 76, 257, 440, 260],
      ['go:transfer', 'Transfer', 62, 645, 86, 112], ['open:GBP', 'Transactions', 180, 645, 104, 112],
      ['go:statement', 'Statements', 316, 645, 96, 112], ['go:support', 'Support', 441, 645, 88, 112],
      ['miss:Wallets', 'Wallets', 41, 781, 508, 69], ['open:GBP', 'Transaction history', 41, 870, 508, 69],
      ['go:exchange', 'Top FX rates', 35, 974, 520, 180],
    ],
    transfer: [
      ['pay:0', 'UK Faster Payments', 40, 256, 510, 72], ['pay:1', 'AED transfer', 40, 331, 510, 70],
      ['pay:2', 'USD transfer', 40, 402, 510, 70], ['pay:3', 'Eurozone transfer', 40, 474, 510, 72],
      ['pay:4', 'CHAPS international', 40, 652, 510, 74], ['pay:5', 'SWIFT', 40, 727, 510, 72],
      ['miss:Crypto Transfer', 'Crypto transfer', 40, 904, 510, 74], ['go:exchange', 'FX exchange', 40, 979, 510, 70],
      ['go:exchange', 'Convert between own accounts', 40, 1051, 510, 70],
    ],
    people: [
      ['pay:4', 'CHAPS', 162, 185, 129, 143], ['pay:3', 'SEPA', 300, 185, 129, 143], ['pay:5', 'SWIFT', 437, 185, 129, 143],
      ['pay:1', 'AED', 24, 343, 129, 143], ['pay:2', 'USD', 162, 343, 129, 143], ['go:exchange', 'FX exchange', 300, 343, 129, 143],
      ['miss:Crypto Wallet', 'Crypto wallet', 437, 343, 129, 143],
      ['miss:Search', 'Search beneficiaries', 464, 515, 42, 42], ['miss:Add beneficiary', 'Add beneficiary', 518, 514, 45, 45],
      ...['Brightline Print Ltd', 'Nova Studio Ltd', 'Sam Carter', 'Maya Reed'].map((n, i) => ['pay:0:' + n, 'Pay ' + n, 37, 620 + i * 137, 516, 121]),
    ],
    profile: [
      ['open:GBP', 'Account details', 40, 377, 502, 74], ['go:support', 'Support', 40, 453, 502, 70], ['miss:Security', 'Security', 40, 525, 502, 66],
      ['go:support', 'FAQs', 40, 661, 502, 75], ['miss:Terms and conditions', 'Terms and conditions', 40, 738, 502, 70], ['miss:Privacy policy', 'Privacy policy', 40, 809, 502, 66],
      ['miss:Open new account', 'Open new account', 40, 945, 502, 75], ['miss:Close account', 'Close account', 40, 1022, 502, 70], ['reset', 'Sign out and restart the demo', 40, 1093, 502, 60],
    ],
  };
  const ASK = [
    ['Which currencies can I hold?', 'GBP, EUR, USD and AED, each in its own account.'],
    ['Can I send money abroad?', 'Yes. SWIFT payments reach 180+ countries.'],
  ];
  const fresh = () => ({
    view: 'home', cur: 'GBP', pay: 0, name: '', peek: false, amt: '250', from: 'GBP', to: 'EUR', typed: false,
    hide: false, greeted: false, asked: [], done: null,
    acc: {
      GBP: { rail: 'Faster Payments', no: '532******982', bal: 24860.4, tx: [['Payment received', 'Faster Payments', 2450], ['Brightline Print Ltd', 'Faster Payments', -640]] },
      EUR: { rail: 'SEPA Instant', no: 'IBAN •••• •••• •••• 7730', bal: 18240, tx: [['Payment received', 'SEPA Instant', 3800], ['Nordhaus Hosting GmbH', 'SEPA Instant', -520]] },
      USD: { rail: 'ACH · Fedwire', no: 'Account •••• •••• 1946', bal: 9615.75, tx: [['Payment received', 'Fedwire', 3100], ['Harbor Catering LLC', 'ACH', -780]] },
      AED: { rail: 'Local AED', no: 'AE•• •••• •••• •••• 5508', bal: 42300, tx: [['Payment received', 'Local AED', 9000], ['Oasis Events FZ-LLC', 'Local AED', -1700]] },
    },
  });
  let S = fresh();

  const $$ = (s) => [...root.querySelectorAll(s)];
  const $ = (s) => root.querySelector(s);
  const screen = $('.mx-getapp__scr'), toastEl = $('.mx-getapp__toast');
  const tabs = $$('[role="tab"]'), nav = $$('.mx-getapp__nav button'), shots = $$('.mx-getapp__shot'), desc = $('.mx-getapp__desc');
  const NAV = { home: 0, account: 0, statement: 0, support: 0, transfer: 1, amount: 1, review: 1, code: 1, exchange: 1, done: 1, people: 2, profile: 4 };
  const fmt = (n, c) => SIGN[c] + Math.abs(n).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const signed = (n, c) => (n > 0 ? '+' : '−') + fmt(n, c);
  const shown = (c) => (S.hide ? '••••••' : fmt(S.acc[c].bal, c));
  const rate = () => PER_GBP[S.to] / PER_GBP[S.from];
  const cents = (n) => Math.round(n * 100) / 100;

  const btn = (a, cls, html, extra = '') => `<button type="button" data-a="${a}" class="${cls}" ${extra}>${html}</button>`;
  const head = (t, back) => `<div class="mx-getapp__hd">${back ? btn('go:' + back, 'mx-getapp__back', icon('back'), 'aria-label="Back"') : ''}<em>${t}</em></div>`;
  const spots = (v) => SPOTS[v].map(([a, label, x, y, w, h]) => btn(a, 'mx-getapp__spot', '', `aria-label="${label}" style="left:${(x / 5.9).toFixed(2)}%;top:${(y * 0.4746).toFixed(1)}px;width:${(w / 5.9).toFixed(2)}%;height:${(h * 0.4746).toFixed(1)}px"`)).join('');
  const cta = (a, t, off) => btn(a, 'mx-getapp__cta', t, off ? 'disabled' : '');
  const eye = () => btn('hide', 'mx-getapp__eye', icon(S.hide ? 'eyeoff' : 'eye'), `aria-label="${S.hide ? 'Show' : 'Hide'} balances"`);
  const pad = () => `<div class="mx-getapp__pad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map((k) => btn('key:' + k, '', k === 'del' ? icon('del') : k, k === 'del' ? 'aria-label="Delete"' : k === '.' ? 'aria-label="Decimal point"' : '')).join('')}</div>`;
  const typed = () => { const [a, b] = S.amt.split('.'); return Number(a).toLocaleString('en-GB') + (b === undefined ? '' : '.' + b); };
  const payee = () => S.name || PAY[S.pay].to;
  const check = (c) => { const n = +S.amt; return !n ? 'Enter an amount' : n > S.acc[c].bal ? 'More than your balance' : ''; };

  const VIEW = {
    home: () => spots('home') + (S.peek ? `<span class="mx-getapp__peek">${fmt(S.acc.GBP.bal, 'GBP')}</span>` : '') + btn('peek', 'mx-getapp__spot mx-getapp__peekbtn' + (S.peek ? ' is-on' : ''), S.peek ? icon('eye') : '', `aria-label="${S.peek ? 'Hide' : 'Show'} balance"`),
    transfer: () => spots('transfer'),
    people: () => spots('people'),
    profile: () => spots('profile'),
    account: () => {
      const a = S.acc[S.cur];
      return head('Account', 'home') + `<div class="mx-getapp__chips" role="group" aria-label="Account">${CODES.map((c) => btn('open:' + c, '', c, `aria-pressed="${c === S.cur}"`)).join('')}</div>
      <div class="mx-getapp__hero"><div>${flag(S.cur)}<span>${S.cur} account<small>${a.rail}</small></span>${eye()}</div><strong>${shown(S.cur)}</strong><small>${a.no}</small></div>
      <div class="mx-getapp__acts">${btn('pay:' + PAY.findIndex((p) => p.c === S.cur), '', icon('send') + 'Transfer')}${btn('fxfrom:' + S.cur, '', icon('fx') + 'Exchange')}${btn('go:statement', '', icon('doc') + 'Statements')}${btn('go:support', '', icon('chat') + 'Support')}</div>
      <div class="mx-getapp__sub">Transactions</div>` +
      a.tx.map((t) => `<div class="mx-getapp__tx${t[3] ? ' is-new' : ''}"><div>${t[0]}<small>${t[1]}</small></div><span class="mx-getapp__num ${t[2] > 0 ? 'mx-getapp__up' : ''}">${signed(t[2], S.cur)}</span></div>`).join('');
    },
    statement: () => {
      const tx = S.acc[S.cur].tx, sum = (f) => tx.filter(f).reduce((n, t) => n + t[2], 0);
      const row = (k, v) => `<div class="mx-getapp__tx"><div>${k}</div><span class="mx-getapp__num">${v}</span></div>`;
      return head(S.cur + ' statement', 'account') + `<div class="mx-getapp__box">${row('Opening balance', fmt(S.acc[S.cur].bal - sum(() => true), S.cur))}${row('Money in', fmt(sum((t) => t[2] > 0), S.cur))}${row('Money out', fmt(sum((t) => t[2] < 0), S.cur))}${row('Closing balance', fmt(S.acc[S.cur].bal, S.cur))}</div>`;
    },
    support: () => head('Support', 'account') + `<div class="mx-getapp__chat"><p>Hello. What would you like to know?</p>${S.asked.map((i) => `<p class="is-me">${ASK[i][0]}</p><p>${ASK[i][1]}</p>`).join('')}</div>` +
      ASK.map((q, i) => (S.asked.includes(i) ? '' : btn('ask:' + i, 'mx-getapp__ask', q[0]))).join(''),
    amount: () => {
      const p = PAY[S.pay], bad = check(p.c);
      return head(p.t, 'transfer') + `<div class="mx-getapp__to">To<b>${payee()}</b></div>
      <div class="mx-getapp__big">${SIGN[p.c]}${typed()}</div><div class="mx-getapp__hint${bad ? ' is-bad' : ''}" role="status">${bad || 'Balance ' + fmt(S.acc[p.c].bal, p.c)}</div>${pad()}${cta('go:review', 'Continue', bad)}`;
    },
    review: () => {
      const p = PAY[S.pay], row = (k, v) => `<div class="mx-getapp__tx"><div>${k}</div><span class="mx-getapp__num">${v}</span></div>`;
      return head('Check and confirm', 'amount') + `<div class="mx-getapp__box">${row('To', payee())}${row('Amount', fmt(+S.amt, p.c))}${row('From', p.c + ' account')}${row('Type', p.t)}</div>${cta('code', 'Confirm with 2FA')}`;
    },
    code: () => head('Enter your 2FA code') + `<div class="mx-getapp__code" role="status" aria-label="Filling in a sample code">${'<i></i>'.repeat(6)}</div><div class="mx-getapp__hint">Filling in a sample code</div>`,
    exchange: () => {
      const bad = check(S.from), side = (k, label, val) => `<div class="mx-getapp__fx"><small>${label}</small><div><u>${val}</u>${btn('cycle:' + k, '', flag(S[k]) + S[k] + icon('down'), `aria-label="${label} ${S[k]}. Change currency"`)}</div></div>`;
      return head('FX Exchange', 'transfer') + `<div class="mx-getapp__pair">${side('from', 'You convert', typed())}${btn('swap', 'mx-getapp__swap', icon('swap'), 'aria-label="Swap currencies"')}${side('to', 'You receive', cents(+S.amt * rate()).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }))}</div>
      <div class="mx-getapp__rate${bad ? ' is-bad' : ''}" role="status">${bad ? bad : `Example rate<b>1 ${S.from} = ${rate().toFixed(4)} ${S.to}</b>`}</div>${pad()}${cta('convert', 'Exchange', bad)}`;
    },
    done: () => `<div class="mx-getapp__done"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30"/><path d="m20 33 8 8 16-17"/></svg><strong>${S.done.t}</strong><p>${S.done.s}</p></div>${cta('open:' + S.done.c, `See ${S.done.c} account`)}${btn('go:' + S.done.again, 'mx-getapp__ask', S.done.againText)}`,
  };

  const draw = (dir) => {
    const act = document.activeElement, inside = screen.contains(act), key = inside && act.dataset.a;
    const shot = S.view in SPOTS, n = NAV[S.view];
    screen.classList.toggle('is-shot', shot);
    screen.innerHTML = shot ? VIEW[S.view]() : `<div class="mx-getapp__v${dir ? (dir < 0 ? ' is-back' : ' is-fwd') : ''}">${VIEW[S.view]()}</div>`;
    if (dir) screen.scrollTop = 0;
    shots.forEach((m) => m.classList.toggle('is-on', +m.dataset.nav === n));
    if (inside) ([...screen.querySelectorAll('[data-a]')].find((b) => b.dataset.a === key && !b.disabled) || screen).focus({ preventScroll: true });
    nav.forEach((b, i) => { i === n ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
    const t = [0, 1, 2, undefined, 3][n];
    if (t !== undefined) {
      tabs.forEach((b, i) => { b.setAttribute('aria-selected', i === t); b.tabIndex = i === t ? 0 : -1; });
      screen.setAttribute('aria-labelledby', tabs[t].id);
      desc.textContent = tabs[t].querySelector('i').textContent;
    }
  };
  const go = (view, dir = 1) => {
    if (view === 'exchange' || view === 'amount') S.typed = false;
    S.view = view; draw(dir);
    if (view === 'account' && !S.greeted) { S.greeted = true; incoming(); }
  };

  let toastTimer;
  const toast = (title, sub, c) => {
    toastEl.innerHTML = `${c ? flag(c) : ''}<span>${title}<small>${sub}</small></span>`;
    toastEl.dataset.a = c ? 'open:' + c : 'dismiss';
    toastEl.classList.add('is-on');
    toastEl.tabIndex = 0;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 3800);
  };
  const hideToast = () => { toastEl.classList.remove('is-on'); toastEl.tabIndex = -1; };
  const book = (c, name, via, n) => {
    const a = S.acc[c];
    a.bal = cents(a.bal + n);
    a.tx.forEach((t) => { t[3] = false; });
    a.tx.unshift([name, via, n, true]);
  };
  // The first time an account is opened, a sample payment arrives.
  const incoming = () => {
    const st = S, c = S.cur;
    setTimeout(() => {
      if (S !== st) return;
      book(c, 'Payment received', S.acc[c].rail.split(' · ')[0], 1200);
      if (S.view === 'account' || S.view === 'home' || S.view === 'statement') draw(0);
      toast('Payment received', '+' + fmt(1200, c) + ' · ' + c + ' account', c);
    }, 1300);
  };
  const runCode = () => {
    const st = S;
    go('code');
    const cells = [...screen.querySelectorAll('.mx-getapp__code i')];
    cells.forEach((el, i) => setTimeout(() => { el.textContent = '204816'[i]; el.className = 'is-on'; }, 350 + i * 150));
    setTimeout(() => {
      if (S !== st || S.view !== 'code') return; // the visitor moved on, so nothing is sent
      const p = PAY[S.pay], n = +S.amt;
      book(p.c, payee(), p.t, -n);
      S.done = { t: fmt(n, p.c) + ' sent', s: 'To ' + payee(), c: p.c, again: 'transfer', againText: 'Send another' };
      go('done');
      toast('Transfer sent', '−' + fmt(n, p.c) + ' · ' + p.c + ' account', p.c);
    }, 1700);
  };
  const press = (k) => {
    let a = S.typed ? S.amt : k === 'del' ? S.amt : '';
    S.typed = true;
    if (k === 'del') a = a.slice(0, -1);
    else if (k === '.') { if (!a.includes('.')) a = (a || '0') + '.'; }
    else if (a.includes('.') ? a.split('.')[1].length < 2 : a.length < 6) a = a === '0' ? k : a + k;
    S.amt = a || '0';
    draw(0);
  };

  const ACT = {
    go: (v) => go(v, v === 'home' || (v === 'account' && S.view !== 'home') || (v === 'transfer' && (S.view === 'amount' || S.view === 'exchange')) || (v === 'amount' && S.view === 'review') ? -1 : 1),
    open: (c) => { const same = S.view === 'account'; S.cur = c; hideToast(); same ? draw(0) : go('account'); },
    pay: (i, name) => { S.pay = +i; S.name = name || ''; S.amt = '250'; go('amount'); },
    fxfrom: (c) => { S.from = c; if (S.to === c) S.to = c === 'GBP' ? 'EUR' : 'GBP'; S.amt = '250'; go('exchange'); },
    key: press,
    code: runCode,
    cycle: (k) => { const o = S[k === 'from' ? 'to' : 'from']; let i = CODES.indexOf(S[k]); do i = (i + 1) % 4; while (CODES[i] === o); S[k] = CODES[i]; draw(0); },
    swap: () => { [S.from, S.to] = [S.to, S.from]; draw(0); },
    convert: () => {
      const n = +S.amt, got = cents(n * rate()), { from, to } = S;
      book(from, 'Exchange to ' + to, 'Between your accounts', -n);
      book(to, 'Exchange from ' + from, 'Between your accounts', got);
      S.done = { t: fmt(got, to) + ' added', s: `Exchanged from ${fmt(n, from)}`, c: to, again: 'exchange', againText: 'Exchange again' };
      go('done');
    },
    ask: (i) => { S.asked.push(+i); draw(0); },
    hide: () => { S.hide = !S.hide; draw(0); },
    peek: () => { S.peek = !S.peek; draw(0); },
    miss: (what) => toast(what, 'Get the app to use this.', ''),
    dismiss: hideToast,
    reset: () => { S = fresh(); hideToast(); draw(-1); },
  };
  const phone = $('.mx-getapp__phone'), stage = $('.mx-getapp__stage');
  phone.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a]');
    if (!b) return;
    phone.classList.add('is-used');
    const [name, ...args] = b.dataset.a.split(':');
    ACT[name](...args);
  });
  // Typing on a real keyboard works on the amount screens once the phone has focus.
  phone.addEventListener('keydown', (e) => {
    if ((S.view !== 'amount' && S.view !== 'exchange') || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key === 'Backspace' ? 'del' : /^[0-9.]$/.test(e.key) ? e.key : '';
    if (k) { e.preventDefault(); press(k); }
  });

  const START = [() => go('home', -1), () => go('transfer'), () => go('people'), () => go('profile')];
  const pick = (i, focus) => { phone.classList.add('is-used'); START[i](); if (focus) tabs[i].focus(); };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(i));
    t.addEventListener('keydown', (e) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      const to = step ? (i + step + tabs.length) % tabs.length : { Home: 0, End: tabs.length - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); pick(to, true); }
    });
  });

  // The phone leans towards the pointer, and lies flat as soon as you are on it.
  if (matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
    const flat = () => { phone.style.transform = ''; };
    stage.addEventListener('pointermove', (e) => {
      if (phone.contains(e.target)) return flat();
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      phone.style.transform = `perspective(1100px) rotateY(${(x * 14).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`;
    });
    stage.addEventListener('pointerleave', flat);
  }

  const os = $$('[data-os]');
  os.forEach((b) => b.addEventListener('click', () => {
    os.forEach((o) => o.setAttribute('aria-pressed', o === b));
    $$('[data-qr]').forEach((q) => q.toggleAttribute('hidden', q.dataset.qr !== b.dataset.os));
  }));
  draw(0);
}
