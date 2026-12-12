import assert from 'node:assert/strict'
import { test } from 'node:test'

import { isAcceptablePhone, stripHtml, validateContact } from './contact-validation.ts'
import { appendGoogleNote } from './google-public.ts'
import { signFormToken, verifyFormToken } from './form-token.ts'
import { rateLimit, resetRateLimitForTests, RATE_LIMIT_MAX } from './rate-limit.ts'

const now = 1_700_000_000_000

function payload(overrides: Record<string, unknown> = {}) {
  return {
    name: 'Anna',
    phone: '07946 497738',
    message: 'I want to start.',
    company: '',
    startedAt: now - 10_000,
    ...overrides,
  }
}

test('stripHtml removes tags and leftover brackets', () => {
  assert.equal(stripHtml('<b>Ann</b>'), 'Ann')
  assert.equal(stripHtml('<script>alert(1)</script>'), 'alert(1)')
  assert.equal(stripHtml('<scr<script>ipt>alert(1)</script>').includes('<'), false)
})

test('phone accepts UK and international numbers', () => {
  assert.equal(isAcceptablePhone('07946 497738'), true)
  assert.equal(isAcceptablePhone('+44 7946 497738'), true)
  assert.equal(isAcceptablePhone('0044 7946 497738'), true)
  assert.equal(isAcceptablePhone('+1 202 555 0123'), true)
  assert.equal(isAcceptablePhone('447946497738'), true)
  assert.equal(isAcceptablePhone('123'), false)
  assert.equal(isAcceptablePhone('not a phone'), false)
  assert.equal(isAcceptablePhone(''), false)
})

test('short enquiry requires a phone and rejects a fast or honeypot submit', () => {
  const ok = validateContact(payload(), now)
  assert.equal(ok.ok, true)
  if (ok.ok) assert.equal(ok.phone.replace(/\s/g, ''), '07946497738')

  assert.equal(validateContact(payload({ phone: '' }), now).ok, false)
  assert.equal(validateContact(payload({ startedAt: now - 500 }), now).code, 'too_fast')
  assert.equal(validateContact(payload({ company: 'bot' }), now).code, 'invalid')
  assert.equal(validateContact(payload({ name: '<b>A</b>' }), now).code, 'invalid_name')
  assert.equal(validateContact(payload({ message: '<p>  </p>' }), now).code, 'invalid_message')
})

test('contact form can omit the phone when the email is valid', () => {
  const ok = validateContact(payload({ email: 'a@example.com', phone: '' }), now)
  assert.equal(ok.ok, true)
  const bad = validateContact(payload({ email: 'not-an-email', phone: '' }), now)
  assert.equal(bad.ok, false)
  if (!bad.ok) assert.equal(bad.code, 'invalid_email')
})

test('form token round-trips and rejects tampering and expiry', () => {
  const secret = 'test-secret'
  const token = signFormToken(secret, now)
  assert.ok(verifyFormToken(token, secret, now + 1000))
  assert.equal(verifyFormToken(`${token}x`, secret, now + 1000), null)
  assert.equal(verifyFormToken(token, 'other-secret', now + 1000), null)
  assert.equal(verifyFormToken(token, secret, now + 16 * 60 * 1000), null)
  assert.equal(verifyFormToken(token, '', now + 1000), null)
})

test('rate limit allows a burst and then blocks', () => {
  resetRateLimitForTests()
  for (let i = 0; i < RATE_LIMIT_MAX; i += 1) {
    assert.equal(rateLimit('203.0.113.5', now).ok, true)
  }
  const blocked = rateLimit('203.0.113.5', now)
  assert.equal(blocked.ok, false)
  assert.equal(rateLimit('203.0.113.9', now).ok, true)
})

test('google note is gender-neutral in Polish and is not repeated', () => {
  assert.equal(appendGoogleNote('Cześć Adam', 'pl'), 'Cześć Adam (z Google)')
  assert.equal(appendGoogleNote('Hi Adam', 'en'), 'Hi Adam (found you on Google)')
  assert.equal(appendGoogleNote('Hi Adam (found you on Google)', 'en'), 'Hi Adam (found you on Google)')
})
