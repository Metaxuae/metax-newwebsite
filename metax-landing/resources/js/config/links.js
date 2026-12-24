// Single source of truth for external links (taken from the live metaxpayments.com site).
export const PORTAL_LOGIN = 'https://v2live.metaxpayments.com/login'
export const PORTAL_REGISTER = 'https://v2live.metaxpayments.com/register-affiliate/AF58935723'
export const APP_STORE = 'https://apps.apple.com/us/app/metax-payments/id6505099167'
export const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.metaxpayments.bank'
export const SUPPORT_EMAIL = 'support@metaxpayments.com'

// Microsoft Bookings page for consultations / appointments.
export const BOOK_APPOINTMENT =
  'https://bookings.cloud.microsoft/bookwithme/user/e3700c32ae3c4cba84cd8330dbc70e5a@metaxpayments.com/meetingtype/OXethCQAvk-P0C3zq0cUCg2?anonymous&ismsaljsauthenabled&ep=mlink'

// Contact form: PHP endpoint on the same server (public/api/contact.php sends through Brevo).
export const CONTACT_ENDPOINT = '/api/contact.php'
// Google reCAPTCHA v2 (checkbox) SITE key (public), same key as the previous metaxpayments.com site.
// 1x00000000000000000000AA is Cloudflare's test key: it always passes, so it gives NO spam protection.
export const RECAPTCHA_SITE_KEY = '6LftvxcsAAAAAMvwV46MFaBa7n_OI1ga7GsjFuHr'
