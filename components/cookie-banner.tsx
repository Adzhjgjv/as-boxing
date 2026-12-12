'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'

import { applyConsent, readConsent, writeConsent } from '@/lib/consent'
import { OPEN_CONSENT_EVENT, type ConsentChoice } from '@/lib/google-public'
import { localizedPath, type Locale } from '@/lib/i18n'

const choiceButton =
  'inline-flex min-h-12 flex-1 items-center justify-center border border-border bg-card px-4 py-3 text-sm font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

export function CookieBanner({ locale }: { locale: Locale }) {
  const pl = locale === 'pl'
  const titleId = useId()
  const bodyId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (readConsent() === null) setOpen(true)
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_CONSENT_EVENT, reopen)
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen)
  }, [])

  useEffect(() => {
    if (open) dialogRef.current?.focus()
  }, [open])

  if (!open) return null

  const choose = (choice: ConsentChoice) => {
    writeConsent(choice)
    applyConsent(choice)
    setOpen(false)
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      aria-describedby={bodyId}
      tabIndex={-1}
      className="fixed inset-x-3 bottom-20 z-[70] border border-border bg-card p-4 shadow-2xl outline-none lg:inset-x-auto lg:right-4 lg:bottom-4 lg:max-w-md"
    >
      <p id={titleId} className="text-sm font-semibold uppercase tracking-wider text-foreground">
        {pl ? 'Ciasteczka' : 'Cookies'}
      </p>
      <p id={bodyId} className="mt-2 text-sm leading-6 text-muted-foreground">
        {pl
          ? 'Tagi reklam Google są wyłączone, dopóki ich nie zaakceptujesz. Wybór zostaje na tym urządzeniu. Później zmienisz go w stopce.'
          : 'Google ad tags stay off until you accept. Your choice is saved on this device. You can change it later in the footer.'}{' '}
        <Link href={localizedPath(locale, '/privacy')} className="underline decoration-primary/60 underline-offset-4 hover:text-primary">
          {pl ? 'Informacja o prywatności' : 'Privacy notice'}
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" className={choiceButton} onClick={() => choose('denied')}>
          {pl ? 'Odrzuć' : 'Reject'}
        </button>
        <button type="button" className={choiceButton} onClick={() => choose('granted')}>
          {pl ? 'Akceptuj' : 'Accept'}
        </button>
      </div>
    </div>
  )
}
