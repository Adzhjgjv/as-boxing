import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isWhatsAppHref, pagePath, siteLang, whatsAppTapLocationFrom } from './whatsapp-tap.ts'

test('isWhatsAppHref matches wa.me and api.whatsapp.com only', () => {
  assert.equal(isWhatsAppHref('https://wa.me/447946497738?text=Hi'), true)
  assert.equal(isWhatsAppHref('https://www.wa.me/447946497738'), true)
  assert.equal(isWhatsAppHref('https://api.whatsapp.com/send?phone=447946497738'), true)
  assert.equal(isWhatsAppHref('https://web.whatsapp.com/'), false)
  assert.equal(isWhatsAppHref('https://example.com/?next=https://wa.me/1'), false)
  assert.equal(isWhatsAppHref('https://evilwa.me/'), false)
  assert.equal(isWhatsAppHref('not a url'), false)
})

test('pagePath keeps the route and drops a trailing slash', () => {
  assert.equal(pagePath('/'), '/')
  assert.equal(pagePath('/pl'), '/pl')
  assert.equal(pagePath('/pl/'), '/pl')
  assert.equal(pagePath('/personal-trainer-erith'), '/personal-trainer-erith')
})

test('siteLang uses the html lang, then the /pl route', () => {
  assert.equal(siteLang('en-GB', '/'), 'en')
  assert.equal(siteLang('pl', '/pl'), 'pl')
  assert.equal(siteLang('pl-PL', '/about'), 'pl')
  assert.equal(siteLang('', '/pl/personal-trainer-erith'), 'pl')
  assert.equal(siteLang('en', '/personal-trainer-erith'), 'en')
})

test('location prefers an explicit mark, then FAQ, footer, and header', () => {
  assert.equal(
    whatsAppTapLocationFrom({ marked: 'hero', inFaq: false, inFooter: false, inNav: false }),
    'hero',
  )
  assert.equal(
    whatsAppTapLocationFrom({ marked: ' sticky bar ', inFaq: false, inFooter: false, inNav: false }),
    'sticky bar',
  )
  assert.equal(
    whatsAppTapLocationFrom({ marked: null, inFaq: true, inFooter: false, inNav: false }),
    'FAQ',
  )
  assert.equal(
    whatsAppTapLocationFrom({ marked: null, inFaq: false, inFooter: true, inNav: false }),
    'footer',
  )
  assert.equal(
    whatsAppTapLocationFrom({ marked: null, inFaq: false, inFooter: false, inNav: true }),
    'header',
  )
  assert.equal(
    whatsAppTapLocationFrom({ marked: '  ', inFaq: false, inFooter: false, inNav: false }),
    'inline',
  )
})
