import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'

import { inter, oswald } from '@/lib/fonts'
import '../globals.css'

const siteUrl = 'https://www.asboxingfitness.com'
const description =
  'Trener personalny w Bexley: siła, redukcja tkanki tłuszczowej i sesje dla początkujących na siłowni w Erith oraz boks w Belvedere Boxing Club. Od £50. Umów się na WhatsAppie.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: {
    google: 'RGwJn_nuzhoUP61stizYxmHxLlEOorWBbO7PL_bXLlM',
  },
  title: {
    default: 'Trener personalny Bexley | AS Boxing & Fitness',
    template: '%s | AS Boxing & Fitness',
  },
  description,
  openGraph: {
    type: 'website',
    url: `${siteUrl}/pl`,
    siteName: 'AS Boxing & Fitness',
    locale: 'pl_PL',
    title: 'Trener personalny Bexley | AS Boxing & Fitness',
    description,
    images: [
      {
        url: '/image.webp',
        width: 1146,
        height: 572,
        alt: 'Boks na zawodach, AS Boxing & Fitness',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trener personalny Bexley | AS Boxing & Fitness',
    description,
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
    <html lang="pl" className="bg-background">
      <body className={`${inter.variable} ${oswald.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
