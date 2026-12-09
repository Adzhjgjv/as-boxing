import Link from 'next/link'

import { localizedPath, type Locale } from '@/lib/i18n'

export function RichText({ text, locale = 'en' }: { text: string; locale?: Locale }) {
  const pattern = /\[([^\]]+)\]\((\/[^)\s]+)\)/g
  const nodes: React.ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index))
    const href = localizedPath(locale, match[2])
    nodes.push(
      <Link key={`${href}-${match.index}`} href={href} className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 transition-colors hover:text-primary">
        {match[1]}
      </Link>,
    )
    lastIndex = match.index + match[0].length
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex))
  return <>{nodes}</>
}
