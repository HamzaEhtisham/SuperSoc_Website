import { test } from 'node:test'
import assert from 'node:assert/strict'
import { submitInquiry, validateInquiry } from '../src/utils/submitInquiry.js'
import { site } from '../src/data/siteContent.js'

const inquiry = {
  name: 'Test',
  email: 'preview@example.com',
  company: '',
  inquiryType: site.form.options[0],
  message: '',
}

test('requires a name and valid email', () => {
  assert.equal(validateInquiry({ ...inquiry, name: '  ' }), 'nameError')
  for (const email of ['invalid', 'a@b', '@example.com', 'a@b..com', 'a b@example.com']) {
    assert.equal(validateInquiry({ ...inquiry, email }), 'emailError')
  }
  assert.equal(validateInquiry(inquiry), null)
})

test('preview records the inquiry only in session storage', async (t) => {
  const spy = t.mock.method(globalThis, 'fetch', async () => {
    throw Error()
  })
  const original = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage')
  let recorded
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    value: {
      setItem(_, value) {
        recorded = JSON.parse(value)
      },
    },
  })
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'sessionStorage', original)
    else delete globalThis.sessionStorage
  })
  assert.equal(await submitInquiry(inquiry, ''), 'preview')
  assert.deepEqual(recorded, inquiry)
  globalThis.sessionStorage.setItem = () => {
    throw Error()
  }
  assert.equal(await submitInquiry(inquiry, ''), 'storageError')
  assert.equal(spy.mock.calls.length, 0)
})

test('inquiries default to Formspree and request a JSON response', async (t) => {
  const request = t.mock.method(globalThis, 'fetch', async () => Response.json({ ok: true }))
  assert.equal(await submitInquiry(inquiry), 'success')
  const [url, options] = request.mock.calls[0].arguments
  assert.equal(url, 'https://formspree.io/f/xdezjepl')
  assert.equal(options.headers.Accept, 'application/json')
  assert.deepEqual(JSON.parse(options.body), inquiry)
})

test('configured endpoint receives a JSON POST and returns success only on a successful response', async (t) => {
  const endpoint = 'https://example.invalid/contact'
  const request = t.mock.method(
    globalThis,
    'fetch',
    async () => new Response(null, { status: 204 }),
  )
  assert.equal(await submitInquiry(inquiry, endpoint), 'success')
  const [url, options] = request.mock.calls[0].arguments
  assert.equal(url, endpoint)
  assert.equal(options.method, 'POST')
  assert.equal(options.headers['Content-Type'], 'application/json')
  assert.deepEqual(JSON.parse(options.body), inquiry)
  request.mock.mockImplementation(async () => new Response(null, { status: 500 }))
  assert.equal(await submitInquiry(inquiry, endpoint), 'error')
  request.mock.mockImplementation(async () => {
    throw Error()
  })
  assert.equal(await submitInquiry(inquiry, endpoint), 'error')
})
