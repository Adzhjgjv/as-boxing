import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

import { ThankYouGuard } from '@/components/thank-you-guard'
import { ThankYouView } from '@/components/views/thank-you-view'
import { verifyFormToken } from '@/lib/form-token'
import { absoluteUrl } from '@/lib/i18n'

export const runtime = 'nodejs'

export const metadata: Metadata = {
  title: 'Dzięki',
  description: 'Zapytanie zostało wysłane.',
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  alternates: { canonical: absoluteUrl('pl', '/thank-you') },
}

type PageProps = { searchParams: Promise<{ token?: string | string[] }> }

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams
  const token = Array.isArray(params.token) ? params.token[0] : params.token
  const secret = process.env.FORM_TOKEN_SECRET?.trim()

  if (secret) {
    const verified = token ? verifyFormToken(token, secret) : null
    if (!verified) redirect('/pl')
    return <ThankYouView locale="pl" transactionId={verified.nonce} />
  }

  return <ThankYouGuard locale="pl" />
}
