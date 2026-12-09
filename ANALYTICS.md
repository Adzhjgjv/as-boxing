# WhatsApp tap tracking

Cookieless page views and WhatsApp tap counts for asboxingfitness.com. Nothing here changes the words or the layout of the site. Tracking is off until you add your own Umami website id.

## Tool

[Umami Cloud](https://cloud.umami.is), Hobby plan ($0). The site loads `https://cloud.umami.is/script.js` only when `NEXT_PUBLIC_UMAMI_WEBSITE_ID` is set.

Vercel Web Analytics is already on the site and still records page views. Its `track()` custom events are not on the free Hobby plan, so a WhatsApp tap cannot be recorded there. See [Custom events](https://vercel.com/docs/analytics/custom-events) and the Hobby column on [Web Analytics pricing](https://vercel.com/docs/analytics/limits-and-pricing).

GoatCounter is also free for a small business and does not use cookies ([terms](https://www.goatcounter.com/help/terms), [privacy](https://www.goatcounter.com/help/privacy)). It was not used because an event cannot carry the page as its own field ([events](https://www.goatcounter.com/help/events)) and Next.js page changes are not counted unless you add extra code ([SPA](https://www.goatcounter.com/help/spa)). Umami’s free plan includes event properties and UTM, and the script counts those page changes itself.

## Why there is no cookie banner

Umami’s Hobby plan is marked “No cookie banners required” ([pricing](https://umami.is/pricing)). The tracker does not set a cookie and does not store a visitor id in the browser. A session id is a hash of the website id, the IP address, the browser’s User-Agent, and a salt that rotates. The IP address is used for that hash and is not stored as its own field ([metric definitions](https://docs.umami.is/docs/metric-definitions)).

The cloud script reads one localStorage key, `umami.disabled`, so a visitor who opted out stays opted out. This site never writes that key, never sets a distinct id, and never calls `umami.identify()`. Collection requests are sent with `credentials: 'omit'` and `keepalive: true`, which is the script’s beacon mode. The click handler does not delay the link.

Commercial use of the service is allowed ([terms](https://umami.is/terms)). Hobby includes 1 website, 100,000 events a month, 6 months of retention, custom events, event properties, and UTM parameters ([pricing](https://umami.is/pricing)). A page view is one event. A tap stores the event plus three properties (`page`, `lang`, `location`), and each property also counts as one event, so one tap is four events. That is still a small fraction of 100,000. If the cap is hit, collection pauses until next month. Hobby is not billed for the extra.

## Env var

`NEXT_PUBLIC_UMAMI_WEBSITE_ID`

The value is your Umami website id (the UUID in the tracking code). It is public in the page source, which is how Umami’s script works. No account is written into the repo. If the variable is missing or blank, the script is not added and taps are not sent.

The value is read when the site is built. Changing it in Vercel does nothing until the next deploy.

## What you do

1. Create a free account at [https://cloud.umami.is/signup](https://cloud.umami.is/signup). Google, GitHub, or email. Do not start a Pro trial.
2. Log in and add the site: **Websites → Add website**. Name it `AS Boxing & Fitness`. Domain: `www.asboxingfitness.com`. Save. ([Add a website](https://docs.umami.is/docs/add-a-website))
3. Open the website, click **Edit**, and copy the tracking code. You only need the `data-website-id` value. Do not paste the script into the site. The code in this repo already loads it. ([Collect data](https://docs.umami.is/docs/collect-data))
4. In the Vercel project, open **Settings → Environment Variables**. Add:
   - Name: `NEXT_PUBLIC_UMAMI_WEBSITE_ID`
   - Value: that id
   - Environments: Production. Add Preview as well if you want the preview URL to count.
5. Redeploy the production deployment. A new build is required.

## Where the numbers are

Sign in at [https://cloud.umami.is](https://cloud.umami.is) and open the website.

- **Page views**, including English and `/pl`: the pages (URL) list on the website dashboard. `/` is English home. `/pl` and `/pl/...` are Polish. Moving between pages without a full reload is still counted ([single-page apps](https://docs.umami.is/docs/guides/track-single-page-apps)).
- **WhatsApp taps**: **Events**, then the event named `whatsapp_tap`. The **Properties** tab breaks that event down ([track events](https://docs.umami.is/docs/track-events)):
  - `page` is the path, such as `/` or `/personal-trainer-erith` or `/pl`
  - `lang` is `en` or `pl`. This is the language of the page, not the language of the phone. Do not use Umami’s browser Language report for this.
  - `location` is where the link sat: `header`, `sticky bar`, `hero`, `FAQ`, `footer`, or `inline`
- **Realtime** shows a visit or a tap a few seconds after it happens.
- **Poster scans**: open the **UTM** insight, or filter **UTM Source** ([UTM](https://docs.umami.is/docs/utm), [filters](https://docs.umami.is/docs/filters)).

A query string stays on the page-view URL, so a poster visit can also show up as its own URL. The tap’s `page` property is the path only, so taps from that visit still group with the Erith page.

## Check that a tap was counted

1. Redeploy after the env var is set.
2. Open the live site in a window that is not blocking `cloud.umami.is` or `gateway.umami.is`. An ad blocker can hide the script. The WhatsApp button still opens. The tap is then not counted.
3. In the browser’s network panel, filter for `gateway.umami.is`. Loading a page should send one POST to `/api/send`.
4. Click a WhatsApp button. WhatsApp should open straight away, in a new tab, the same as before. A second POST should follow. Its body includes `"name":"whatsapp_tap"` and the `page`, `lang`, and `location` fields.
5. In Umami, open **Events** and select `whatsapp_tap`. The new tap is listed with those three properties.

## PureGym Erith poster

No poster or QR image is in the repo. When one is printed, the QR code should open:

https://www.asboxingfitness.com/personal-trainer-erith?utm_source=puregym_poster&utm_medium=qr&utm_campaign=erith_poster

Umami reads those parameters itself. In the UTM insight they show as:

| Parameter | Value |
| --- | --- |
| utm_source | `puregym_poster` |
| utm_medium | `qr` |
| utm_campaign | `erith_poster` |

Filter **UTM Source** to `puregym_poster` to see how many of those visits there were, and which pages they opened. A WhatsApp tap during that visit is still a `whatsapp_tap` event. Filter the event by that UTM source when you want taps that started from the poster.
