import { CookieBanner } from '@/components/cookie-banner'
import { PhoneCallConversion } from '@/components/phone-call-conversion'
import { googleTagBootstrap, googleTagId } from '@/lib/google-public'
import type { Locale } from '@/lib/i18n'

export function GoogleConsent({ locale }: { locale: Locale }) {
  if (!googleTagId) return null

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: googleTagBootstrap(googleTagId) }} />
      <CookieBanner locale={locale} />
      <PhoneCallConversion />
    </>
  )
}
