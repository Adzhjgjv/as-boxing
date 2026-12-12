import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'

import { GoogleClickNote } from '@/components/google-click-note'
import { GoogleConsent } from '@/components/google-consent'
import { SiteAnalytics } from '@/components/site-analytics'
import { inter, oswald } from '@/lib/fonts'
import '../globals.css'

const siteUrl = 'https://www.asboxingfitness.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: {
    google: 'RGwJn_nuzhoUP61stizYxmHxLlEOorWBbO7PL_bXLlM',
  },
  title: {
    default: 'Personal Trainer Bexley | AS Boxing & Fitness',
    template: '%s | AS Boxing & Fitness',
  },
  description:
    'Personal trainer for Bexley: strength, fat loss and beginner sessions at a gym in Erith, and boxing at Belvedere Boxing Club. From £50. Book on WhatsApp.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'AS Boxing & Fitness',
    title: 'Personal Trainer Bexley | AS Boxing & Fitness',
    description:
      'Personal trainer for Bexley: strength, fat loss and beginner sessions at a gym in Erith, and boxing at Belvedere Boxing Club. From £50. Book on WhatsApp.',
    images: [
      {
        url: '/image.webp',
        width: 1146,
        height: 572,
        alt: 'Boxing in competition for AS Boxing & Fitness',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Personal Trainer Bexley | AS Boxing & Fitness',
    description:
      'Personal trainer for Bexley: strength, fat loss and beginner sessions at a gym in Erith, and boxing at Belvedere Boxing Club. From £50. Book on WhatsApp.',
    images: ['/image.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-GB" className="bg-background">
      <body className={`${inter.variable} ${oswald.variable} font-sans antialiased`}>
        <GoogleConsent locale="en" />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <SiteAnalytics />
        <GoogleClickNote />
      </body>
    </html>
  )
}
