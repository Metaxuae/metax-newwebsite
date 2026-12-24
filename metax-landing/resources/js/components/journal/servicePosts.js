// Journal: guides to Metax services, written for the new site (not on the live blog).
// Every product fact comes from the live metaxpayments.com pages (home, business, personal, multicurrency,
// bulkpayout, affiliate, coming-soon, about, contact and the site footer). General explanations of payment
// rails are generic. No fees, limits, statistics, customers or partner banks are stated. No publication dates.
// Body blocks: { p, lead? , link? } paragraph (link = { label, href } appended), { h2 }, { ul: [...] }, { quote }.
import { PORTAL_REGISTER } from '@/config/links'

const openAccount = (text = 'Ready to get started?') => ({
  p: text,
  link: { label: 'Open an account with Metax.', href: PORTAL_REGISTER },
})
const contactUs = (text) => ({ p: text, link: { label: 'Contact our team.', href: '/contact' } })

export const serviceJournalPosts = [
  {
    slug: 'open-an-online-business-account-in-24-hours',
    category: 'Accounts',
    title: 'Opening an online business account in 24 hours*',
    excerpt: 'How Metax gets businesses from first conversation to a working account, fast.',
    readTime: '3 min read',
    cover: { tone: 'lime', icon: 'rocket' },
    body: [
      {
        lead: 'Opening a business account should not hold your business back.',
        p: 'Traditional business banking often means branch visits, long forms and weeks of back-and-forth. Metax was built to change that: our online business account can be opened in just 24 hours*, with no excessive paperwork and a fully digital onboarding process.',
      },
      { h2: 'Designed for businesses' },
      {
        p: 'A Metax business account is made for the way companies actually operate. You can hold, send and receive funds in GBP, EUR, USD and AED, and manage payments, transfers and accounts from one secure digital platform, on the web or in the Metax mobile app.',
      },
      {
        ul: [
          'GBP accounts with Faster Payments, Bacs and CHAPS.',
          'EUR accounts on the SEPA network, including SEPA Instant.',
          'USD accounts with ACH, Fedwire and SWIFT.',
          'AED accounts for transfers across UAE banks.',
        ],
      },
      { h2: 'Three steps to a working account' },
      {
        p: 'Account opening at Metax follows the same simple path for every business.',
      },
      {
        lead: '1. Consult with our team.',
        p: 'Connect with the Metax team to discuss your business goals. Our experts will help you choose the right account for your needs.',
      },
      {
        lead: '2. KYC/KYB verification.',
        p: 'Complete a quick, secure and automated verification of your business and the people behind it. It is fully compliant, accurate and hassle-free.',
      },
      {
        lead: '3. Start using your account.',
        p: 'Once approved, your account is active. Send, receive and manage your finances securely with Metax.',
      },
      { h2: 'Secure and reliable from day one' },
      {
        p: 'Speed does not come at the cost of security. Metax works with regulated third-party banking partners across the UK, Europe and the UAE, who hold and safeguard client funds in line with applicable regulatory requirements. Advanced encryption protects every transaction, and real-time notifications keep you informed of every payment.',
      },
      { h2: 'What you can do once you are live' },
      {
        p: 'From day one, your business account gives you access to local and international payment rails in each currency, multi-currency balances with transparent exchange rates, and mass payouts for payroll, vendor and partner payments. International transfers through SWIFT reach more than 180 countries, subject to an eligibility check.',
      },
      { h2: 'Support when you need it' },
      {
        p: 'Your account is accessible 24/7 through the Metax web portal and the mobile apps for iOS and Android, and our support team is available around the clock on +1 (778) 745 3531 or at support@metaxpayments.com. If you would rather talk things through before applying, you can book an appointment with our team at a time that suits you.',
      },
      { quote: 'Fast approval, no excessive paperwork, and an account built around your business.' },
      {
        p: 'Whether you are a growing company expanding into new markets or an established business looking for a smarter way to move money, the first step is a short conversation.',
      },
      openAccount('Ready to open your business account?'),
    ],
  },
  {
    slug: 'gbp-accounts-faster-payments-bacs-and-chaps-explained',
    category: 'Digital Payments',
    title: 'GBP accounts: Faster Payments, Bacs and CHAPS explained',
    excerpt: 'The three UK payment schemes behind a Metax GBP account, and when to use each.',
    readTime: '3 min read',
    cover: { tone: 'cobalt', icon: 'chart' },
    body: [
      {
        lead: 'A GBP account is only as useful as the payment schemes behind it.',
        p: 'The Metax GBP account gives businesses and individuals dedicated UK account details and access to the three main UK payment schemes: Faster Payments, Bacs and CHAPS. Each one is designed for a different kind of payment, so it helps to know which to use and when.',
      },
      { h2: 'Faster Payments (FPS)' },
      {
        p: 'Faster Payments is the UK scheme for everyday transfers. It is built for speed: with Metax, domestic transfers across the UK are processed within seconds, anytime and anywhere. It is the natural choice for paying suppliers, sending money to a contractor or moving funds between accounts.',
      },
      { h2: 'Bacs' },
      {
        p: 'Bacs is the UK scheme for scheduled, batch-based payments. Rather than sending each payment the moment it is created, Bacs processes payments in batches, which makes it well suited to regular, predictable payments such as payroll and recurring supplier runs.',
      },
      { h2: 'CHAPS' },
      {
        p: 'CHAPS is designed for high-value transactions that need to arrive the same day. Metax supports CHAPS for secure, same-day settlement, making it the right choice for large, time-critical payments such as property transactions or significant supplier invoices.',
      },
      {
        ul: [
          'Faster Payments: instant domestic transfers for everyday payments.',
          'Bacs: scheduled batch payments such as payroll.',
          'CHAPS: high-value payments with same-day settlement.',
        ],
      },
      { h2: 'Beyond the UK' },
      {
        p: 'A Metax GBP account is not limited to domestic payments. With SWIFT support, you can send payments to more than 180 countries (subject to an eligibility check). And because Metax accounts are multi-currency, you can hold and manage GBP alongside EUR, USD and AED from one platform.',
      },
      { h2: 'Complete control' },
      {
        p: 'Every GBP account comes with real-time tracking of balances and transactions, instant notifications and access through the Metax web portal and mobile apps. Metax GBP accounts are built to stay aligned with UK financial standards, with funds held by regulated banking partners.',
      },
      { h2: 'Choosing the right scheme' },
      {
        p: 'A simple rule of thumb: if a payment is urgent and of everyday size, use Faster Payments. If it is one of many regular payments that can be scheduled, Bacs is designed for the job. If it is large and must settle the same day, CHAPS is the safest route. Your Metax account supports all three, so you can choose per payment rather than per provider.',
      },
      { h2: 'Getting paid in GBP' },
      {
        p: 'Receiving money is just as simple. Share your dedicated UK account details with customers, clients or employers, and incoming payments arrive in your GBP account, with an instant notification each time. For businesses, that means faster visibility of customer payments; for individuals, it means knowing the moment your money lands.',
      },
      { quote: 'Send, receive and hold funds securely in British Pounds, with complete control.' },
      openAccount('Need a GBP account for your business or for yourself?'),
    ],
  },
  {
    slug: 'eur-accounts-and-sepa-instant',
    category: 'Digital Payments',
    title: 'EUR accounts and SEPA Instant: Euro payments in real time',
    excerpt: 'How a Metax EUR account uses SEPA and SEPA Instant to move Euros across the Eurozone.',
    readTime: '3 min read',
    cover: { tone: 'sand', icon: 'flag' },
    body: [
      {
        lead: 'Doing business in Europe means moving Euros quickly and reliably.',
        p: 'The Metax EUR account is designed for secure, fast and reliable Euro payments across the SEPA network. It is available as both a business and a personal account, with dedicated IBAN details for sending and receiving funds.',
      },
      { h2: 'What is SEPA?' },
      {
        p: 'SEPA, the Single Euro Payments Area, is a standardised system for Euro-denominated bank transfers across participating European countries. It removes the difference between national and cross-border Euro payments: a transfer from one SEPA country to another follows the same rules and formats as a domestic one, using IBAN and BIC details.',
      },
      { h2: 'SEPA Instant: real time, 24/7' },
      {
        p: 'SEPA Instant takes standard SEPA transfers a step further. Payments are sent and received in real time, and the service is available 24/7 across the Eurozone, including evenings, weekends and holidays. For businesses, that means uninterrupted operations; for individuals, it means money arrives when it is needed.',
      },
      {
        ul: [
          'Send and receive Euro payments instantly with SEPA Instant.',
          'Move funds effortlessly within the Eurozone.',
          'Monitor every payment in real time, accurately.',
        ],
      },
      { h2: 'Who is it for?' },
      {
        p: 'A Metax EUR business account suits companies that sell to European customers, pay European suppliers or run teams in the Eurozone. A EUR personal account gives individuals secure, transparent money management across the Eurozone, with access anytime through the Metax digital platforms.',
      },
      { h2: 'One account among several' },
      {
        p: 'Your EUR account sits alongside GBP, USD and AED accounts on the same platform, so you can manage all your currencies in one place, with transparent exchange rates when you need to convert between them.',
      },
      { h2: 'Getting paid in Euros' },
      {
        p: 'With your own IBAN, European customers and partners can pay you as easily as they would pay a local supplier. Incoming payments arrive in your EUR account and are visible straight away, with an instant notification for each one.',
      },
      { h2: 'SEPA or SWIFT?' },
      {
        p: 'For Euro payments within the SEPA area, SEPA and SEPA Instant are usually the simplest and most efficient routes. For payments to countries outside the SEPA area, Metax supports international transfers through SWIFT, reaching more than 180 countries, subject to an eligibility check. Our team can help you decide which route suits each payment.',
      },
      { quote: 'Real-time SEPA Instant transfers, available 24/7 across the Eurozone.' },
      openAccount('Ready to send and receive Euros instantly?'),
    ],
  },
  {
    slug: 'usd-accounts-ach-fedwire-and-swift',
    category: 'Digital Payments',
    title: 'USD accounts: ACH vs Fedwire vs SWIFT',
    excerpt: 'Three ways to move US Dollars with a Metax USD account, and which one fits.',
    readTime: '3 min read',
    cover: { tone: 'ink', icon: 'receipt' },
    body: [
      {
        lead: 'The US Dollar remains the currency of global trade.',
        p: 'The Metax USD account is designed for secure, efficient and seamless Dollar transactions worldwide. It gives you three ways to move USD: ACH, Fedwire and SWIFT. Knowing the difference helps you choose the right one for each payment.',
      },
      { h2: 'ACH: efficient domestic transfers' },
      {
        p: 'ACH, the Automated Clearing House network, is the backbone of everyday domestic payments in the United States. It processes payments in batches, which makes it an efficient choice for routine domestic transfers such as supplier payments, payroll and recurring bills.',
      },
      { h2: 'Fedwire: high-value, same-day' },
      {
        p: 'Fedwire is the US system for high-value transfers. Payments are settled individually rather than in batches, and Metax supports Fedwire for high-value transfers with same-day settlement. It is the right tool when a large payment needs to arrive the same day.',
      },
      { h2: 'SWIFT: international reach' },
      {
        p: 'SWIFT is the global network banks use to send international payments. With a Metax USD account, you can send and receive international payments securely through SWIFT, reaching more than 180 countries (subject to an eligibility check).',
      },
      {
        ul: [
          'ACH: efficient domestic USD payments.',
          'Fedwire: high-value domestic transfers with same-day settlement.',
          'SWIFT: secure international USD payments to 180+ countries.',
        ],
      },
      { h2: 'Business and personal' },
      {
        p: 'USD accounts are available for businesses and individuals. Business accounts help companies manage global transactions with ease; personal accounts offer secure, fast and reliable money management in US Dollars, accessible anytime, anywhere, digitally.',
      },
      {
        p: 'Like every Metax account, your USD account is managed from one platform alongside GBP, EUR and AED, with real-time notifications for every transaction.',
      },
      { h2: 'Choosing the right route' },
      {
        ul: [
          'Routine domestic payment, not urgent: ACH.',
          'Large domestic payment that must settle today: Fedwire.',
          'Payment to or from outside the United States: SWIFT.',
        ],
      },
      {
        p: 'Your Metax USD account supports all three, so you choose the route for each payment rather than opening separate accounts. If you are unsure which applies, our team can help.',
      },
      { h2: 'Getting paid in Dollars' },
      {
        p: 'Share your USD account details with customers and partners to receive Dollar payments directly. Holding USD means you can pay US suppliers from the same balance, without converting every transaction.',
      },
      { quote: 'Trusted global connectivity and consistent reliability in every transfer.' },
      openAccount('Ready to move US Dollars with confidence?'),
    ],
  },
  {
    slug: 'aed-dirham-accounts-for-uae-business',
    category: 'Accounts',
    title: 'AED Dirham accounts for UAE business',
    excerpt: 'Manage payments, collections and settlements in Dirhams with a Metax AED account.',
    readTime: '3 min read',
    cover: { tone: 'clay', icon: 'calendar' },
    body: [
      {
        lead: 'Doing business in the UAE calls for a Dirham account that keeps up.',
        p: 'The Metax AED account is a secure and efficient way to manage payments, collections and settlements in UAE Dirhams. It is designed to simplify UAE transactions for businesses, and is also available as a personal account for everyday finances.',
      },
      { h2: 'Built for local payments' },
      {
        p: 'With a Metax AED account, you can send, receive and hold funds in Dirhams securely and efficiently, and move funds easily across UAE banks. AED transfers are designed for business agility, so local payments are handled quickly and without delays.',
      },
      {
        ul: [
          'Seamless transfers: move funds easily across UAE banks.',
          'Same-day settlement: settle AED payments quickly and securely.',
          'Real-time tracking: follow every transaction instantly, with full transparency.',
        ],
      },
      { h2: 'Reliable and secure' },
      {
        p: 'Metax AED accounts are built on trusted payment infrastructure. Metax works with regulated payment providers across the UK, Europe and the UAE, and every transaction is safe, stable and transparent.',
      },
      { h2: 'Part of a multi-currency setup' },
      {
        p: 'Many businesses that operate in the UAE also trade with the UK, Europe or the United States. Your AED account sits alongside GBP, EUR and USD accounts on the same Metax platform, so you can manage every currency in one place, from the web portal or the Metax mobile app.',
      },
      { h2: 'Who it suits' },
      {
        p: 'An AED account is a good fit for UAE-based companies that want a fully digital way to manage their Dirham payments, and for international businesses that trade with UAE customers or suppliers and want to receive and pay in local currency.',
      },
      { h2: 'Getting started' },
      {
        p: 'Opening an AED account follows the same three steps as every Metax account: a consultation with our team, a quick and secure KYC/KYB verification, and then you can start using your account. Onboarding is 100% digital, with no paperwork, and support is available 24/7.',
      },
      {
        p: 'Because Metax accounts are fully digital, you can manage AED payments from the web portal or the mobile apps, check balances and incoming collections in real time, and receive an instant notification for every transaction, wherever your team is based.',
      },
      { quote: 'Send, receive and hold funds in Dirhams, securely and efficiently.' },
      openAccount('Ready to simplify your UAE transactions?'),
    ],
  },
  {
    slug: 'multi-currency-accounts-for-global-businesses',
    category: 'Accounts',
    title: 'Multi-currency accounts for global businesses',
    excerpt: 'Hold, send and receive multiple currencies from one platform, with transparent rates.',
    readTime: '3 min read',
    cover: { tone: 'forest', icon: 'chart' },
    body: [
      {
        lead: 'Global business should not mean juggling a separate account in every country.',
        p: 'Metax multi-currency accounts let you hold, send and receive multiple currencies seamlessly, all from one intuitive digital platform. They are an effortless global payment solution for a borderless business world.',
      },
      { h2: 'Four currencies, one platform' },
      {
        p: 'Metax business accounts are available in GBP, EUR, USD and AED, each with access to the right local and international payment rails: Faster Payments, Bacs and CHAPS for GBP; SEPA and SEPA Instant for EUR; ACH, Fedwire and SWIFT for USD; and transfers across UAE banks for AED.',
      },
      { h2: 'What a multi-currency account gives you' },
      {
        ul: [
          'Streamlined global transactions: manage cross-border payments efficiently, with real-time conversions and transparent exchange rates.',
          'Unified financial management: access and control all currency accounts from one platform.',
          'Room to grow: expand your reach with effortless currency management and borderless transactions.',
        ],
      },
      { h2: 'Why it matters' },
      {
        p: 'When you hold funds in the currencies you trade in, you can pay suppliers and receive customer payments without converting every transaction. That reduces the need for frequent conversions and gives you more control over when you exchange, and at what rate.',
      },
      {
        p: 'Multi-account access means your whole picture is visible at once: balances, incoming payments and outgoing transfers across every currency, with real-time notifications for each transaction.',
      },
      { h2: 'Who it suits' },
      {
        p: 'Multi-currency accounts suit importers and exporters, e-commerce businesses selling internationally, agencies with overseas clients, and any company with suppliers, staff or partners in more than one country. They also pair naturally with Metax mass payouts, so you can fund payroll or vendor runs from the currency you already hold.',
      },
      { h2: 'Getting started' },
      {
        p: 'Opening a multi-currency account starts with a consultation with our team, followed by a quick KYC/KYB verification. Once approved, you can start using your accounts straight away, on the web portal or in the Metax mobile apps.',
      },
      {
        p: 'Every currency account is protected by the same security: advanced encryption, automated verification at onboarding, and funds held by regulated third-party banking partners who safeguard client funds in line with applicable regulatory requirements.',
      },
      { quote: 'Hold, send and receive funds in multiple currencies, all in one place.' },
      openAccount('Ready to simplify your international payments?'),
    ],
  },
  {
    slug: 'mass-payouts-csv-excel-upload-with-2fa',
    category: 'Digital Payments',
    title: 'Mass payouts: pay everyone with one CSV or Excel upload',
    excerpt: 'Fill in a predefined template, upload it and confirm the batch with 2FA.',
    readTime: '4 min read',
    cover: { tone: 'green', icon: 'receipt' },
    body: [
      {
        lead: 'Paying one supplier is easy. Paying hundreds is a process.',
        p: 'Payroll runs, vendor payments and partner commissions all share the same challenge: many payments, to many recipients, that all need to be right. Metax Mass Payouts turn that process into a single file upload. You fill in a predefined CSV or Excel template, upload it to the Metax portal and confirm the batch with two-factor authentication (2FA).',
      },
      { h2: 'What are mass payouts?' },
      {
        p: 'Instead of creating payments one by one, mass payouts let you send fast, accurate and secure transactions to many recipients in one run. It is efficient, scalable and cost-effective, and it frees your finance team from repetitive manual work and the keying errors that come with it.',
      },
      {
        ul: [
          'One file, many payments: upload a CSV or Excel file and every row becomes a payment.',
          'Predefined template: a fixed format, so every file you upload is structured the same way.',
          '2FA on every batch: nothing is sent until an authorised user confirms it with two-factor authentication.',
          'Built to scale: streamline payroll, vendor and partner payments as your business grows.',
        ],
      },
      { h2: 'How it works, step by step' },
      {
        lead: '1. Download the predefined template.',
        p: 'Start from the Metax template in CSV or Excel format. It sets out the details each payment needs, such as the recipient, their bank details, the amount and the currency, so your file is in the right shape from the start.',
      },
      {
        lead: '2. Fill in your payments.',
        p: 'Add one row per payment. Many finance teams export this straight from their payroll or accounting software and paste it into the template, which keeps the data consistent with their own records.',
      },
      {
        lead: '3. Upload the file.',
        p: 'Upload the completed CSV or Excel file in the Metax portal. Because every file follows the same template, the batch can be read and checked consistently.',
      },
      {
        lead: '4. Review the batch.',
        p: 'Before anything is sent, review the summary: the number of recipients, the total amount and the account it will be paid from, checked against your available balance.',
      },
      {
        lead: '5. Confirm with 2FA.',
        p: 'Authorise the batch with two-factor authentication. Only then are the payments released and sent.',
      },
      {
        lead: '6. Track every payment.',
        p: 'Follow each payment in real time and reconcile completed payouts against your records, with a clear audit trail for every batch.',
      },
      { h2: 'Why 2FA matters for mass payouts' },
      {
        p: 'A mass payout moves a lot of money in a single action, so it deserves more than a password. Two-factor authentication adds a second check that only the authorised user can complete, which protects your business if login details are ever compromised and makes sure every batch is released deliberately.',
      },
      { h2: 'Common uses' },
      {
        lead: 'Payroll.',
        p: 'Pay your whole team accurately and on schedule, every cycle, from one file.',
      },
      {
        lead: 'Vendor payments.',
        p: 'Settle supplier invoices in a single run instead of dozens of separate transfers.',
      },
      {
        lead: 'Partner payments.',
        p: 'Pay affiliates, contractors or marketplace sellers reliably, wherever they are.',
      },
      { h2: 'Global payouts' },
      {
        p: 'Metax supports global payouts in EUR, GBP, USD and AED, with efficient routing via SEPA, SWIFT and local banking channels. Combined with multi-currency accounts, you can fund payouts from the currency you hold, track every payment in real time and keep a clear audit trail.',
      },
      { h2: 'Getting your file right' },
      {
        ul: [
          'Always start from the latest predefined template and keep its columns as they are.',
          'Keep recipient details up to date, especially for anyone you are paying for the first time.',
          'Check totals against your payroll or accounts payable report before you upload.',
          'Review the batch summary carefully before you confirm it with 2FA.',
        ],
      },
      { h2: 'Getting started' },
      {
        p: 'Mass payouts are available to Metax business account holders. If you are new to Metax, the process starts with a consultation with our team, followed by KYB verification. Tell us about your payout needs, such as how many recipients you pay, how often and in which currencies, and we will help you set things up.',
      },
      { quote: 'One file. One confirmation. Everyone paid.' },
      contactUs('Want to set up mass payouts for your business?'),
    ],
  },
  {
    slug: 'the-metax-affiliate-program-refer-and-earn',
    category: 'Company',
    title: 'The Metax affiliate program: refer and earn',
    excerpt: 'Partner with Metax, refer businesses and clients, and earn commissions.',
    readTime: '3 min read',
    cover: { tone: 'lime', icon: 'chat' },
    body: [
      {
        lead: 'Good partnerships grow both ways.',
        p: 'The Metax Affiliate Program lets you collaborate, refer and earn with Metax’s trusted partnership network. If you work with businesses or individuals who need fast, secure and borderless payment solutions, you can introduce them to Metax and earn rewarding commissions.',
      },
      { h2: 'How it works' },
      {
        p: 'As a Metax affiliate, you promote Metax payment solutions to your network. When the businesses and clients you refer use Metax services, you earn commission. It is a simple way to add value for your contacts while growing your own income.',
      },
      {
        ul: [
          'Grow with every referral: expand your income potential by referring businesses and clients to Metax services.',
          'Simple and transparent: track referrals, commissions and performance through a dedicated affiliate dashboard.',
          'Long-term partnership: build sustainable growth with Metax through trust, collaboration and shared success.',
        ],
      },
      { h2: 'What you can refer' },
      {
        p: 'Your referrals get access to the full Metax offer: business and personal accounts in GBP, EUR, USD and AED, multi-currency accounts, mass payouts, international transfers through SWIFT, and a fully digital onboarding process with business accounts that can be opened in 24 hours*.',
      },
      { h2: 'Who it suits' },
      {
        p: 'The program is a natural fit for advisers, consultants, agencies and platforms whose clients send and receive money internationally, as well as anyone with a network of businesses that could benefit from smarter payment tools.',
      },
      { h2: 'Getting started' },
      {
        p: 'Joining the program starts with a conversation. Get in touch with the Metax team to tell us about your network and how you would like to work together. Once you are set up, you can start referring businesses and clients and follow your referrals, commissions and performance in the affiliate dashboard.',
      },
      { h2: 'Why partners choose Metax' },
      {
        p: 'Metax offers a product that is easy to explain: fast, secure and borderless payment solutions, a fully digital onboarding process and 24/7 support. That makes referrals straightforward for you, and a good experience for the people you introduce.',
      },
      {
        p: 'Because every Metax account starts with a consultation, the businesses and clients you refer get personal guidance from our team from the very first conversation, and help choosing the right account for their needs.',
      },
      { quote: 'Connect. Earn. Grow.' },
      contactUs('Interested in becoming a Metax affiliate?'),
    ],
  },
  {
    slug: 'kyc-kyb-verification-what-to-prepare',
    category: 'Guides',
    title: 'KYC and KYB verification: what to prepare',
    excerpt: 'Why verification matters, and how to make the second onboarding step smooth.',
    readTime: '3 min read',
    cover: { tone: 'sand', icon: 'calendar' },
    body: [
      {
        lead: 'Verification is the step that keeps everyone’s money safe.',
        p: 'Before any regulated payment provider can open an account, it needs to know who it is working with. At Metax, this is the second step of account opening: a quick, secure and automated KYC/KYB verification that is fully compliant, accurate and hassle-free.',
      },
      { h2: 'KYC and KYB, explained' },
      {
        p: 'KYC stands for Know Your Customer: verifying the identity of an individual. KYB stands for Know Your Business: verifying a company, its ownership and the people who control it. Personal accounts go through KYC; business accounts go through KYB, which includes KYC for the key people behind the business.',
      },
      { h2: 'Why it is required' },
      {
        p: 'Metax Payments Ltd is registered as a Money Services Business with FINTRAC in Canada and as a Payment Service Provider with the Bank of Canada. Our services are delivered with regulated banking partners across the UK, Europe and the UAE. Verification is part of meeting anti-money laundering and counter-terrorist financing (AML/CFT) requirements, and it protects you, your funds and the wider financial system.',
      },
      { h2: 'What to have ready' },
      {
        p: 'The exact documents depend on your situation, and our team will confirm what is needed during your consultation. As a general guide, it helps to prepare:',
      },
      {
        ul: [
          'A valid photo ID for each individual being verified.',
          'Proof of address.',
          'For businesses: company registration details and documents.',
          'For businesses: details of directors and beneficial owners.',
          'A clear description of what your business does and how you plan to use the account.',
        ],
      },
      { h2: 'Tips for a smooth verification' },
      {
        p: 'Make sure documents are current, clear and complete, and that names and addresses match across them. Answer questions about your business activity openly: the clearer the picture, the faster the review. Onboarding at Metax is 100% digital, so there is no paperwork to post and no branch to visit.',
      },
      { h2: 'After verification' },
      {
        p: 'Once your verification is approved, your account is active and you can start sending, receiving and managing your finances. Verification is not only a one-off step: regulated providers keep information up to date over time, so we may occasionally ask you to confirm or refresh your details.',
      },
      { quote: 'Consult with our team, verify, and start using your account.' },
      contactUs('Have a question about verification before you apply?'),
    ],
  },
  {
    slug: 'managing-payments-on-the-metax-mobile-and-web-apps',
    category: 'Guides',
    title: 'Managing payments on the Metax mobile and web apps',
    excerpt: 'Your accounts, anytime, anywhere: what you can do on mobile and on the web.',
    readTime: '2 min read',
    cover: { tone: 'cobalt', icon: 'chat' },
    body: [
      {
        lead: 'Your business. Your finance. Anywhere.',
        p: 'Metax accounts are fully digital. Whether you prefer a desktop browser or your phone, you can manage your daily payment operations, from monitoring balances to executing payments, seamlessly and securely, all in one platform.',
      },
      { h2: 'Two ways to access your accounts' },
      {
        lead: 'The web portal.',
        p: 'Sign in from any browser to manage your accounts with a full-screen view, ideal for finance teams handling payments, reviewing transactions and preparing payouts.',
      },
      {
        lead: 'The Metax mobile apps.',
        p: 'Available on the App Store and Google Play, the apps keep you connected to your finances anytime, anywhere, with instant access.',
      },
      { h2: 'What you can do' },
      {
        ul: [
          'Monitor account balances across GBP, EUR, USD and AED.',
          'Send and receive payments, locally and internationally.',
          'Manage all your accounts in one place with multi-account access.',
          'Track every transaction in real time.',
          'Receive instant notifications for every transaction.',
        ],
      },
      { h2: 'Available 24/7' },
      {
        p: 'Your accounts are accessible 24/7 via web or mobile, and Metax support is available around the clock on +1 (778) 745 3531 or at support@metaxpayments.com.',
      },
      { h2: 'Secure by design' },
      {
        p: 'Every session and transaction is protected with advanced encryption, and real-time alerts mean you always know what is happening in your accounts. If something looks unexpected, you will know straight away.',
      },
      { h2: 'Getting the apps' },
      {
        p: 'Download Metax Payments from the App Store or Google Play and sign in with your account details. The web portal is available from the Login button on our website. Both give you access to the same accounts, so you can start a task on your desktop and check on it from your phone.',
      },
      { h2: 'For businesses' },
      {
        p: 'Business account holders can use the web portal to manage daily payment operations at scale, from reviewing balances across currencies to preparing mass payouts for payroll, vendors and partners, while the mobile apps keep decision-makers informed on the move.',
      },
      {
        p: 'Whichever you use, you see the same up-to-date picture: the same balances, the same transactions and the same notifications, so nothing is missed when you switch between devices.',
      },
      { quote: 'Elegant. Fast. Connected.' },
      openAccount('Ready to manage your money from anywhere?'),
    ],
  },
  {
    slug: 'real-time-notifications-and-payment-control',
    category: 'Guides',
    title: 'Real-time notifications and payment control',
    excerpt: 'Why instant transaction alerts matter for transparency, security and cash flow.',
    readTime: '2 min read',
    cover: { tone: 'ink', icon: 'chart' },
    body: [
      {
        lead: 'You cannot control what you cannot see.',
        p: 'Metax keeps you informed in real time with instant transaction updates, giving you full control and transparency over your accounts. Every incoming and outgoing payment triggers an alert, so you always know where your money is.',
      },
      { h2: 'Why real-time matters' },
      {
        lead: 'Cash flow.',
        p: 'Know the moment a customer payment arrives, so you can release orders, pay suppliers or move funds without waiting for an end-of-day statement.',
      },
      {
        lead: 'Security.',
        p: 'Instant alerts are one of the simplest ways to spot unexpected activity. If you see a transaction you do not recognise, you can act straight away.',
      },
      {
        lead: 'Transparency.',
        p: 'Real-time tracking of balances and transactions gives your team one up-to-date view of every account.',
      },
      { h2: 'Control across every account' },
      {
        p: 'Because Metax brings GBP, EUR, USD and AED accounts together in one platform, notifications and tracking cover all your currencies. Multi-account access means you can manage everything in one place, on the web portal or in the mobile apps.',
      },
      {
        ul: [
          'Instant alerts for every transaction.',
          'Real-time tracking of spending and balances.',
          'Access anytime, via web or mobile.',
          'Advanced encryption on every transaction.',
        ],
      },
      { h2: 'Good habits' },
      {
        p: 'Keep notifications switched on for every account, review recent activity regularly, and contact Metax support straight away if anything looks wrong. Support is available 24/7.',
      },
      { h2: 'Notifications for teams' },
      {
        p: 'For businesses, real-time updates are useful well beyond the finance team. Sales can confirm a customer has paid, operations can release an order, and management can keep an eye on cash flow across currencies. When payment information is available the moment it happens, fewer decisions wait for a report.',
      },
      {
        p: 'For individuals, the benefit is simpler: you always know when money arrives, when a payment leaves your account and what your balance is.',
      },
      {
        p: 'Real-time visibility also makes reconciliation easier. When every transaction is recorded and notified as it happens, matching payments to invoices, orders or payroll records becomes a routine check rather than a month-end chore.',
      },
      { quote: 'Instant alerts for every transaction, for full control and transparency.' },
      openAccount('Want complete visibility of your payments?'),
    ],
  },
  {
    slug: 'how-metax-safeguards-client-funds',
    category: 'Company',
    title: 'How Metax safeguards client funds',
    excerpt: 'Metax is not a bank. Here is how our regulated partners hold and protect your funds.',
    readTime: '3 min read',
    cover: { tone: 'forest', icon: 'flag' },
    body: [
      {
        lead: 'Knowing where your money is held matters.',
        p: 'We believe clients should understand exactly how Metax works. This article explains who we are, how we are registered and how client funds are held and safeguarded.',
      },
      { h2: 'Metax is not a bank' },
      {
        p: 'Metax is a payments company, not a bank. We do not offer deposit-taking services or deposit protection schemes (such as FDIC, CDIC, FSCS or similar). All payment services are provided by regulated third-party banking partners, who hold and safeguard client funds in line with applicable regulatory requirements.',
      },
      { h2: 'Who we are' },
      {
        p: 'Metax Payments Ltd is incorporated in Canada, with its registered office in Vancouver, British Columbia. The company is registered as a Money Services Business (MSB) with the Financial Transactions and Reports Analysis Centre of Canada (FINTRAC), and as a Payment Service Provider (PSP) with the Bank of Canada under the Retail Payment Activities Act (RPAA). Metax Payments UK Ltd is a company registered in the UK.',
      },
      { h2: 'Regulated partners across three regions' },
      {
        p: 'Metax has strengthened its global payment infrastructure through partnerships with regulated financial institutions across the UK, Europe and the UAE. These partnerships extend our international coverage, increase transaction speed and strengthen the reliability of services available to all Metax clients.',
      },
      { h2: 'How funds are protected' },
      {
        ul: [
          'All funds are held with regulated institutions in the UK, EU and UAE.',
          'Funds are safeguarded under UK and EU regulatory requirements.',
          'Segregated accounts provide transparent client fund protection.',
          'Enhanced AML/CFT monitoring is applied across the platform.',
        ],
      },
      { h2: 'Security in every transaction' },
      {
        p: 'Alongside safeguarding, Metax protects your data and payments with advanced encryption, automated KYC/KYB verification at onboarding and real-time notifications for every transaction.',
      },
      { h2: 'Where to find more' },
      {
        p: 'Our Legal Disclaimer, Terms and Conditions, Privacy Policy and Cookie Policy are available on our website. If you have any question about how Metax works, our support team is available 24/7 on +1 (778) 745 3531 or at support@metaxpayments.com.',
      },
      {
        p: 'Together, these measures mean your money is held by regulated institutions, kept separate and monitored, while Metax provides the platform, the tools and the support you use to manage it.',
      },
      { quote: 'Honest, transparent and ethical operations: one of our core values.' },
      contactUs('Have a question about how your funds are held?'),
    ],
  },
  {
    slug: 'personal-accounts-for-everyday-payments',
    category: 'Accounts',
    title: 'Personal accounts for everyday payments',
    excerpt: 'Simple, secure accounts in GBP, EUR and USD, built for everyday money management.',
    readTime: '2 min read',
    cover: { tone: 'sand', icon: 'rocket' },
    body: [
      {
        lead: 'Managing your own money should be simple.',
        p: 'Metax personal accounts are smart, secure and effortless, built for everyday payments with complete control, anytime, anywhere. Setting up an account is quick, so you can start receiving payments and sending money abroad without delay.',
      },
      { h2: 'Accounts in the currencies you use' },
      {
        ul: [
          'GBP personal accounts: send and receive funds instantly with Faster Payments, and track spending and balances in real time.',
          'EUR personal accounts: send and receive Euro payments instantly with SEPA Instant.',
          'USD personal accounts: send and receive payments securely with SWIFT, and make quick domestic transfers with ACH.',
          'AED personal accounts: instant AED payments across the UAE.',
        ],
      },
      { h2: 'Built for everyday life' },
      {
        lead: 'Instant transfers.',
        p: 'Send and receive money securely within seconds.',
      },
      {
        lead: 'Global accessibility.',
        p: 'Manage your finances anytime, anywhere through mobile or web.',
      },
      {
        lead: 'Enhanced security.',
        p: 'Enjoy peace of mind with advanced encryption and instant notifications for every transaction.',
      },
      { h2: 'Opening your account' },
      {
        p: 'Onboarding is 100% digital. Speak to our team, complete a quick KYC verification online, and start using your account once approved. There is no paperwork to post and no branch to visit.',
      },
      {
        p: 'Your funds are held by regulated third-party banking partners, who safeguard client funds in line with applicable regulatory requirements.',
      },
      { h2: 'Sending money abroad' },
      {
        p: 'Personal accounts are not limited to domestic payments. With a USD account you can send and receive payments internationally through SWIFT, and because your accounts sit together on one platform, you can manage several currencies without opening accounts with different providers.',
      },
      { h2: 'Who it suits' },
      {
        p: 'Metax personal accounts suit people who are paid or send money across borders, people who live between countries, and anyone who wants simple, fully digital money management with real-time control over every transaction.',
      },
      {
        p: 'Every personal account comes with real-time tracking of spending and balances, so you always have a clear picture of your money, whether you are at home or travelling.',
      },
      { quote: 'Simple, secure and built for everyday payments.' },
      openAccount('Ready to take control of your finances?'),
    ],
  },
  {
    slug: 'choosing-the-right-account-personal-vs-business',
    category: 'Guides',
    title: 'Choosing the right account: personal vs business',
    excerpt: 'What sets the two apart, and how to decide which Metax account fits your needs.',
    readTime: '2 min read',
    cover: { tone: 'clay', icon: 'chat' },
    body: [
      {
        lead: 'The right account depends on whose money you are moving.',
        p: 'Metax offers both personal and business accounts. They share the same secure, digital platform, but they are designed for different needs. Here is how to decide.',
      },
      { h2: 'Choose a personal account if…' },
      {
        ul: [
          'You are managing your own money rather than a company’s.',
          'You want to send and receive everyday payments in GBP, EUR or USD.',
          'You send money abroad to family, or receive payments from overseas.',
        ],
      },
      {
        p: 'Personal accounts are simple, secure and built for everyday payments, with complete control anytime, anywhere.',
      },
      { h2: 'Choose a business account if…' },
      {
        ul: [
          'You are paying suppliers, staff or partners on behalf of a company.',
          'You trade internationally and need accounts in GBP, EUR, USD or AED.',
          'You need high-value payments such as CHAPS or Fedwire, or mass payouts for payroll and vendors.',
          'You want multi-currency accounts with transparent exchange rates.',
        ],
      },
      {
        p: 'Business accounts empower companies with seamless, secure tools to power their financial operations, and can be opened online in just 24 hours*.',
      },
      { h2: 'What both have in common' },
      {
        ul: [
          '100% digital onboarding, with no paperwork.',
          'Access 24/7 via the web portal and mobile apps.',
          'Real-time notifications for every transaction.',
          'Advanced encryption and funds held by regulated partners.',
        ],
      },
      { h2: 'Still not sure?' },
      {
        p: 'The first step of opening any Metax account is a consultation with our team. Tell us what you need, and our experts will help you choose the right account. Verification then follows: KYC for personal accounts, KYB for business accounts.',
      },
      { h2: 'Personal and business finances' },
      {
        p: 'If you run a business, keeping company payments in a business account and your own money in a personal account makes bookkeeping simpler and gives you a clearer view of each. Our team can talk you through the options that fit your situation.',
      },
      {
        p: 'Whichever you choose, you will manage it from the same Metax web portal and mobile apps, with the same security, the same real-time notifications and the same 24/7 support.',
      },
      { quote: 'Our experts will help you choose the right account for your needs.' },
      contactUs('Want help choosing?'),
    ],
  },
  {
    slug: 'metax-cards-coming-soon',
    category: 'Company',
    title: 'Metax cards: coming soon',
    excerpt: 'Tap. Pay. Go. Cards are on the way. Here is what you can use today.',
    readTime: '2 min read',
    cover: { tone: 'lime', icon: 'card' },
    body: [
      {
        lead: 'Tap. Pay. Go.',
        p: 'Metax cards are coming soon. We are not issuing cards yet, and we will share details when they are ready. In the meantime, everything else you need to move money is available today.',
      },
      { h2: 'Available today' },
      {
        p: 'While cards are on the way, Metax already offers a complete digital payments ecosystem for businesses and individuals:',
      },
      {
        ul: [
          'Business accounts in GBP, EUR, USD and AED, opened online in just 24 hours*.',
          'Personal accounts for everyday payments.',
          'Multi-currency accounts to hold, send and receive multiple currencies.',
          'Mass payouts for payroll, vendor and partner payments.',
          'International payments through SWIFT to 180+ countries (subject to eligibility).',
          'The Metax affiliate program: refer and earn.',
        ],
      },
      { h2: 'Payments, the way you need them' },
      {
        p: 'Metax accounts give you access to the major payment rails in each currency: Faster Payments, Bacs and CHAPS for GBP; SEPA and SEPA Instant for EUR; ACH, Fedwire and SWIFT for USD; and transfers across UAE banks for AED. Everything is managed from one platform, on the web or in the Metax mobile apps, with real-time notifications for every transaction.',
      },
      { h2: 'Stay informed' },
      {
        p: 'Keep an eye on the Journal and on our website for news about Metax cards.',
      },
      { h2: 'Why accounts come first' },
      {
        p: 'A card is only as useful as the account behind it. By opening a Metax account today, you get the foundation in place: accounts in the currencies you use, access to local and international payment rails, and a fully digital onboarding process. Business accounts can be opened online in just 24 hours*.',
      },
      {
        p: 'Until cards arrive, your Metax account already lets you send, receive and hold funds in GBP, EUR, USD and AED.',
      },
      { quote: 'Cards are coming soon. Accounts, transfers and payouts are ready now.' },
      openAccount('Start with an account today.'),
    ],
  },
]
