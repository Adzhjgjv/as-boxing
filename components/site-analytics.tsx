import { WhatsAppTapTracker } from '@/components/whatsapp-tap-tracker'

const UMAMI_SCRIPT = 'https://cloud.umami.is/script.js'

export function SiteAnalytics() {
  const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim()
  if (!websiteId) return null

  const config = JSON.stringify({ websiteId }).replace(/</g, '\\u003c')

  return (
    <>
      <script id="umami-config" dangerouslySetInnerHTML={{ __html: `window.umamiConfig=${config};` }} />
      {/* The id must not be "umami". A DOM id of that name occupies window.umami, and the tracker then refuses to install track(). */}
      <script defer src={UMAMI_SCRIPT} data-website-id={websiteId} />
      <WhatsAppTapTracker />
    </>
  )
}
