# Google Ads readiness

Draft setup for asboxingfitness.com. Nothing here sends ads, and nothing loads a Google tag until the tag id is set and the site is rebuilt.

## What the owner sets up

These accounts are outside the repo. The site only reads the env vars below.

1. **Resend.** Create an account, verify the sending domain, and create an API key. Until `RESEND_API_KEY` is set, the form does not pretend to send. It returns an error and tells the visitor to use WhatsApp.
2. **Cloudflare Turnstile** (optional). Create a widget for `www.asboxingfitness.com`. Set both keys below. If either key is missing, the check stays off.
3. **Google tag.** In Google Ads, create a Google tag and copy the id (`AW-…`). Optional conversion actions: calls from the website for `tel:+447946497738`, and a form submission on the thank-you page. Copy each conversion label on its own, not the full `AW-…/label` string.
4. **Redeploy after every `NEXT_PUBLIC_` change.** Those values are read at build time. Server-only secrets are read on each request, but a static page that shows the Turnstile checkbox is built with the keys that existed at build time, so set both Turnstile keys and redeploy together.

Confirm the enquiry retention in the privacy notice. The pages say messages are kept for **up to 12 months**. That period is a placeholder for the owner to confirm or change before this is merged.

## Env vars

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, to deliver email | Resend API key. If it is unset, `POST /api/contact` returns **503** `email_unconfigured` and does not return `ok`. The form tells the visitor to use WhatsApp. |
| `CONTACT_FROM_EMAIL` | No | From address, for example `AS Boxing & Fitness <hello@asboxingfitness.com>`. If unset, the sender is `AS Boxing & Fitness <onboarding@resend.dev>`, which Resend only delivers to the account address. |
| `FORM_TOKEN_SECRET` | Recommended | HMAC secret for the thank-you link. Use a long random string. If unset, the thank-you page falls back to a `sessionStorage` flag set only after a real `ok` response. That stops a casual direct visit. It is weaker than the HMAC, because anyone can set the flag in their own browser. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | No | Turnstile site key. Shown in the browser. The checkbox is rendered only when this and the secret are both set. |
| `TURNSTILE_SECRET_KEY` | No | Turnstile secret. Server only. Cloudflare is asked to verify the token. A failed or missing token is rejected and never reaches the thank-you page. |
| `NEXT_PUBLIC_GOOGLE_TAG_ID` | No | Google tag id, `AW-…`, `G-…` or `GT-…`. When unset or not in that shape, the consent banner is not rendered and gtag is not loaded. Visitors see no cookie banner and no new cookies. |
| `NEXT_PUBLIC_GOOGLE_CALL_CONVERSION_LABEL` | No | Website-call conversion label. A click on `tel:+447946497738` fires `gtag('event', 'conversion')` only after the visitor has accepted. |
| `NEXT_PUBLIC_GOOGLE_FORM_CONVERSION_LABEL` | No | Form conversion label. Fired once on the thank-you page, only after consent, with the token nonce as `transaction_id`. |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | No | Already used by cookieless Umami (PR #14). Not part of the form. Leave it as it is. |

The enquiry is emailed to `adamsipika6@gmail.com`. That address is a constant in `app/api/contact/route.ts`, not an env var. It is the contact email already published on the site.

## What changed in email delivery

Before this branch, a missing `RESEND_API_KEY` logged the name, email, phone and message and returned HTTP 200 `{ ok: true, delivered: false }`. The form treated that as success.

It now logs only that the key is missing (not the message), returns HTTP 503 `{ code: "email_unconfigured" }`, and does not set `ok`. The English and Polish forms show a WhatsApp fallback. A rejected submission never redirects to `/thank-you`.

## Consent

When `NEXT_PUBLIC_GOOGLE_TAG_ID` is set, the page sets Consent Mode v2 defaults to **denied** for `ad_storage`, `ad_user_data`, `ad_personalization` and `analytics_storage`, with `wait_for_update: 500`. Accept calls `gtag('consent', 'update', …)` to granted. Reject keeps them denied. The choice is stored in the first-party cookie `asb_consent` (180 days, SameSite=Lax) and in `localStorage` under the same name. That storage only remembers the choice. A returning visitor who already accepted is updated to granted in the same inline script, before gtag.js runs. Footer **Cookie settings** / **Ustawienia ciasteczek** opens the banner again. Accept and Reject are the same size and the same style.

## Spam controls on `POST /api/contact`

- Hidden honeypot `company`. A filled value is a normal validation error. The response is not `ok`.
- Minimum time on the page: 3 seconds, from a timestamp taken when the form mounts. A submit older than 24 hours asks for a refresh. A client can forge the timestamp; the honeypot, the rate limit and Turnstile are the stronger layers.
- Name 2–80 characters, message 1–2000, HTML tags stripped. Phone, when required or filled in, must be a UK number or an international number. The contact page can still send a valid email with a blank phone. The short enquiry form has no email, so the phone is required.
- Rate limit: **10 requests per 15 minutes per IP, in memory, per server instance.** On Vercel each isolate has its own map. A cold start clears it. The limit is not shared across regions, so it slows a burst against one instance and does not stop a sender who hits many instances. No extra database or plugin.
- Turnstile, only when both keys are set. Verification failures are not `ok`.

## Thank-you pages

`/thank-you` and `/pl/thank-you` are `noindex, nofollow`, absent from the sitemap, and not linked in the nav or footer. With `FORM_TOKEN_SECRET` set, the API returns a 15-minute HMAC token and the page redirects home when the token is missing, expired or altered. Without the secret, the page shows the confirmation only when `sessionStorage` was set by the successful submit, then clears that flag. A direct visit goes to `/` or `/pl`.

## Google click id

If the landing URL has a `gclid`, it is stored in `sessionStorage` for the tab. WhatsApp prefills then gain ` (found you on Google)` in English and ` (z Google)` in Polish. The visible button text does not change. Umami’s WhatsApp listener is unchanged.

## How to test

Build first: `npm run build` and `npx tsc --noEmit --pretty false`. Unit checks: `node --experimental-strip-types --test lib/contact-validation.test.mts lib/whatsapp-tap.test.mts`.

With no new env vars:

- Home, a guide, and `/pl` show no cookie banner and no `googletagmanager` script.
- The footer links to `/privacy` and `/pl/privacy`. Both are in `/sitemap.xml` with `en-GB`, `pl` and `x-default`.
- `/boxing-coach-belvedere`, `/boxing-coach-bexley`, `/one-to-one-boxing-coaching`, `/boxing-for-beginners-belvedere` and the `/pl` copies show **Send a quick enquiry** / **Wyślij zapytanie** before the FAQ.
- Submit any form. The response is 503, the text points at WhatsApp, and the URL does not change.
- Open `/thank-you` and `/pl/thank-you` directly. Each goes back to that language’s homepage. View source on a direct hit does not include the thank-you sentence when the HMAC secret is unset, because the page waits for the session flag.

With `RESEND_API_KEY`, a verified `CONTACT_FROM_EMAIL`, and `FORM_TOKEN_SECRET`:

- Wait at least three seconds, submit a real name, UK phone and message. The browser lands on `/thank-you?token=…` (or `/pl/thank-you` from a Polish page). Adam’s reply line and the WhatsApp button are visible.
- Change one character of the token, or open `/thank-you` with no token. The site redirects home.
- Fill the hidden Company field in devtools and submit. The response is not ok and there is no thank-you redirect.
- Send again in under three seconds. The form asks you to wait.

With both Turnstile keys set, redeploy, complete the checkbox, and confirm a solved token is accepted. Submit with the checkbox untouched and confirm the API returns `turnstile`.

With `NEXT_PUBLIC_GOOGLE_TAG_ID` set, rebuild:

- The banner appears in English and Polish. Reject and Accept match in size.
- Before a choice, the inline script sets the four storage flags to denied with `wait_for_update: 500`.
- Accept, reload, and confirm the inline script updates those flags to granted and the banner stays closed until Cookie settings is used.
- With the call label set, accept, then click the phone number and confirm a conversion event whose `send_to` is `AW-…/label`. A click before Accept does not fire it.
- With the form label set, accept, submit, and confirm one conversion on the thank-you page. Reload does not fire a second one for the same token.

With `?gclid=CjwKtestGclid123` on an English page, a WhatsApp link’s prefill ends with `(found you on Google)`. The same click id on `/pl` ends with `(z Google)`.
