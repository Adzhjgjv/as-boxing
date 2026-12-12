/** Public Google Ads and consent settings. Safe to import from client components. */

const TAG_RE = /^(?:AW|GT|G)-[A-Za-z0-9]{4,24}$/
const LABEL_RE = /^[A-Za-z0-9_-]{3,80}$/
const GCLID_RE = /^[A-Za-z0-9._-]{5,200}$/
const TURNSTILE_SITE_RE = /^[A-Za-z0-9_-]{10,120}$/

function publicValue(name: string): string {
  const value = process.env[name]
  return typeof value === 'string' ? value.trim() : ''
}

function matched(value: string, pattern: RegExp): string {
  return pattern.test(value) ? value : ''
}

/** Google tag id (for example AW-123456789). Empty when unset or not a tag id. */
export const googleTagId = matched(publicValue('NEXT_PUBLIC_GOOGLE_TAG_ID'), TAG_RE)

/** Conversion label only, not the full AW-id/label send_to string. */
export const googleCallLabel = matched(publicValue('NEXT_PUBLIC_GOOGLE_CALL_CONVERSION_LABEL'), LABEL_RE)

export const googleFormLabel = matched(publicValue('NEXT_PUBLIC_GOOGLE_FORM_CONVERSION_LABEL'), LABEL_RE)

/** Cloudflare Turnstile site key. The secret stays on the server. */
export const turnstileSiteKey = matched(publicValue('NEXT_PUBLIC_TURNSTILE_SITE_KEY'), TURNSTILE_SITE_RE)

export const CONSENT_COOKIE = 'asb_consent'
export const CONSENT_STORAGE_KEY = 'asb_consent'
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 180

export const OPEN_CONSENT_EVENT = 'asb-open-consent'
export const CONSENT_EVENT = 'asb-consent'

export const GCLID_KEY = 'asb_gclid'
export const ENQUIRY_OK_KEY = 'asb_enquiry_ok'
export const ENQUIRY_TX_KEY = 'asb_enquiry_tx'

export const GOOGLE_NOTE_EN = ' (found you on Google)'
export const GOOGLE_NOTE_PL = ' (z Google)'

export type ConsentChoice = 'granted' | 'denied'

export function isGclid(value: string): boolean {
  return GCLID_RE.test(value)
}

export function appendGoogleNote(text: string, locale: 'en' | 'pl'): string {
  if (text.includes(GOOGLE_NOTE_EN) || text.includes(GOOGLE_NOTE_PL)) return text
  return `${text}${locale === 'pl' ? GOOGLE_NOTE_PL : GOOGLE_NOTE_EN}`
}

/**
 * One blocking snippet. Consent defaults are queued before gtag.js is inserted.
 * The tag id is regex-checked before it is interpolated.
 */
export function googleTagBootstrap(tagId: string): string {
  return `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500
});
(function () {
  var choice = null;
  try {
    var match = document.cookie.match(/(?:^|; )${CONSENT_COOKIE}=(granted|denied)/);
    if (match) choice = match[1];
  } catch (e) {}
  if (!choice) {
    try {
      var stored = localStorage.getItem('${CONSENT_STORAGE_KEY}');
      if (stored === 'granted' || stored === 'denied') choice = stored;
    } catch (e) {}
  }
  if (choice === 'granted') {
    gtag('consent', 'update', {
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted'
    });
  }
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=${tagId}';
  document.head.appendChild(script);
  gtag('js', new Date());
  gtag('config', '${tagId}');
})();
`.trim()
}
