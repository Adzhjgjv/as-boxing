'use client'

import { useEffect } from 'react'

import { appendGoogleNote, GCLID_KEY, isGclid } from '@/lib/google-public'
import { isWhatsAppHref, siteLang } from '@/lib/whatsapp-tap'

function rememberGclid() {
  const incoming = new URLSearchParams(window.location.search).get('gclid')
  if (!incoming || !isGclid(incoming)) return
  try {
    sessionStorage.setItem(GCLID_KEY, incoming)
  } catch {
    /* storage unavailable */
  }
}

function patchWhatsAppLinks() {
  let stored = ''
  try {
    stored = sessionStorage.getItem(GCLID_KEY) ?? ''
  } catch {
    return
  }
  if (!stored) return

  const locale = siteLang(document.documentElement.lang, window.location.pathname)
  document.querySelectorAll('a[href]').forEach((node) => {
    if (!(node instanceof HTMLAnchorElement) || !isWhatsAppHref(node.href)) return
    let url: URL
    try {
      url = new URL(node.href)
    } catch {
      return
    }
    const text = url.searchParams.get('text') ?? ''
    const next = appendGoogleNote(text, locale)
    if (next === text) return
    url.searchParams.set('text', next)
    node.href = url.toString()
  })
}

export function GoogleClickNote() {
  useEffect(() => {
    rememberGclid()
    patchWhatsAppLinks()

    let frame = 0
    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        patchWhatsAppLinks()
      })
    }

    const observer = new MutationObserver(schedule)
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] })
    return () => {
      observer.disconnect()
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return null
}
