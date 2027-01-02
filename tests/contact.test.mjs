import assert from 'node:assert/strict'
import { afterEach, beforeEach, test } from 'node:test'
import { onRequest, onRequestPost } from '../functions/api/contact.js'

const KEY = 'test-key-not-real'
const good = { name: 'Ana', email: 'ana@example.com', message: 'Hola, me gusta mucho el juego.', trap: '', elapsed: 9000 }
const realFetch = globalThis.fetch
const realError = console.error
let sent, logs, store

beforeEach(() => {
  sent = []
  logs = []
  store = new Map()
  console.error = (...a) => logs.push(a.join(' '))
  globalThis.caches = { default: { match: async (k) => store.get(k)?.clone(), put: async (k, r) => void store.set(k, r) } }
  brevo(() => Response.json({ messageId: '<1@brevo>' }, { status: 201 }))
})
afterEach(() => {
  globalThis.fetch = realFetch
  console.error = realError
  delete globalThis.caches
})

function brevo(answer) {
  globalThis.fetch = async (url, init) => {
    sent.push({ url, headers: init.headers, body: JSON.parse(init.body) })
    return answer()
  }
}
async function post(data, { headers = {}, env = { BREVO_API_KEY: KEY }, site = 'https://borabayvr.com' } = {}) {
  const request = new Request(`${site}/api/contact`, {
    method: 'POST',
    headers: { Origin: 'https://borabayvr.com', 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.7', ...headers },
    body: typeof data === 'string' ? data : JSON.stringify(data),
  })
  const response = await onRequestPost({ request, env })
  assert.match(response.headers.get('Content-Type'), /^application\/json/)
  const raw = await response.text()
  assert.ok(!raw.includes(KEY) && !logs.join().includes(KEY), 'the key never leaves')
  return { status: response.status, body: JSON.parse(raw), headers: response.headers }
}

test('sends a good message', async () => {
  const r = await post(good)
  assert.deepEqual([r.status, r.body], [200, { ok: true }])
  const [{ url, headers, body }] = sent
  assert.equal(url, 'https://api.brevo.com/v3/smtp/email')
  assert.equal(headers['api-key'], KEY)
  assert.deepEqual(body.to, [{ email: 'contact@borabayvr.com' }])
  assert.match(body.sender.email, /@borabayvr\.com$/)
  assert.deepEqual(body.replyTo, { email: good.email, name: 'Ana' })
  assert.ok(body.textContent.includes(good.message) && !body.htmlContent)
})

test('uses the configured sender', async () => {
  await post(good, { env: { BREVO_API_KEY: KEY, CONTACT_SENDER_EMAIL: 'web@borabayvr.com' } })
  assert.equal(sent[0].body.sender.email, 'web@borabayvr.com')
})

test('names each wrong field', async () => {
  const r = await post({ elapsed: 9000, name: ' ', email: 'ana@localhost', message: 'corto' })
  assert.equal(r.status, 422)
  assert.deepEqual(r.body.fields, { name: 'invalid', email: 'invalid', message: 'invalid' })
  assert.equal((await post({ ...good, name: { a: 1 }, email: ['x'] })).status, 422)
  assert.equal((await post({ ...good, message: 'x'.repeat(5001) })).status, 422)
  assert.equal((await post({ ...good, message: 'http://a.b '.repeat(4) })).body.fields.message, 'links')
  assert.equal(sent.length, 0)
})

test('keeps line breaks out of the reply name', async () => {
  await post({ ...good, name: 'Ana\r\nBcc: x@example.com' })
  assert.equal(sent[0].body.replyTo.name, 'Ana Bcc: x@example.com')
})

test('uses a subject without visitor data', async () => {
  await post(good)
  await post({ ...good, name: 'Otra persona' })
  assert.deepEqual(sent.map((s) => s.body.subject), ['New contact message - BoraVR', 'New contact message - BoraVR'])
})

test('sends only the name, email and message, and logs nothing', async () => {
  await post({ ...good, lang: 'es', extra: 'no' })
  assert.equal(sent[0].body.textContent, `Name: ${good.name}\nEmail: ${good.email}\n\n${good.message}\n`)
  assert.deepEqual(Object.keys(sent[0].body).sort(), ['replyTo', 'sender', 'subject', 'tags', 'textContent', 'to'])
  assert.deepEqual(logs, [])
})

test('turns away bots and other sites', async () => {
  assert.deepEqual((await post({ ...good, trap: 'x' })).body, { ok: true })
  assert.equal((await post({ ...good, elapsed: 500 })).status, 400)
  assert.equal((await post({ ...good, elapsed: undefined })).status, 400)
  assert.equal((await post(good, { headers: { Origin: 'https://evil.example' } })).status, 403)
  assert.equal((await post('a=b', { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } })).status, 415)
  assert.equal((await post('{')).status, 400)
  assert.equal((await post('null')).status, 400)
  assert.equal((await post({ ...good, message: 'x'.repeat(40000) })).status, 413)
  assert.equal(sent.length, 0)
})

test('limits messages for each address', async () => {
  for (let i = 0; i < 5; i++) assert.equal((await post(good)).status, 200)
  const r = await post(good)
  assert.equal(r.status, 429)
  assert.ok(Number(r.headers.get('Retry-After')) > 0)
  assert.equal((await post(good, { headers: { 'CF-Connecting-IP': '203.0.113.8' } })).status, 200)
})

test('hides the reason of a failure', async () => {
  assert.equal((await post(good, { env: {} })).status, 503)
  brevo(() => Response.json({ code: 'unauthorized', message: `bad ${good.email}` }, { status: 401 }))
  const r = await post(good)
  assert.deepEqual([r.status, r.body], [502, { ok: false, error: 'not_sent' }])
  assert.match(logs.at(-1), /401, code unauthorized/)
  assert.ok(!logs.join().includes(good.email))
  brevo(() => { throw new TypeError('network') })
  assert.equal((await post(good)).status, 502)
  brevo(() => { throw new DOMException('late', 'TimeoutError') })
  assert.equal((await post(good)).status, 504)
})

test('sends from each allowed address', async () => {
  for (const site of ['https://borabayvr.com', 'https://www.borabayvr.com']) {
    const r = await post(good, { site, headers: { Origin: site } })
    assert.deepEqual([site, r.status, r.body], [site, 200, { ok: true }])
  }
  assert.equal(sent.length, 2)
})

test('turns away every other address, even when Origin matches it', async () => {
  for (const site of [
    'https://tiny-kingdom-website.pages.dev',
    'https://contact-form-brevo.tiny-kingdom-website.pages.dev',
    'http://borabayvr.com',
    'https://borabayvr.com:8443',
    'https://shop.borabayvr.com',
    'https://borabayvr.com.evil.example',
    'http://localhost:8788',
  ]) {
    const r = await post(good, { site, headers: { Origin: site } })
    assert.deepEqual([site, r.status, r.body], [site, 403, { ok: false, error: 'forbidden' }])
  }
  assert.equal(sent.length, 0)
})

test('turns away an invented Origin on *.pages.dev', async () => {
  const r = await post(good, { site: 'https://tiny-kingdom-website.pages.dev', headers: { Origin: 'https://borabayvr.com' } })
  assert.equal(r.status, 403)
  assert.equal(sent.length, 0)
})

test('turns away other origins on the real address', async () => {
  for (const Origin of ['https://tiny-kingdom-website.pages.dev', 'https://evil.example', 'http://borabayvr.com', 'https://borabayvr.com.evil.example', 'null', '']) {
    assert.deepEqual([Origin, (await post(good, { headers: { Origin } })).status], [Origin, 403])
  }
  assert.equal(sent.length, 0)
})

test('turns away a request without Origin', async () => {
  const request = new Request('https://borabayvr.com/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(good),
  })
  assert.equal(request.headers.has('Origin'), false)
  const response = await onRequestPost({ request, env: { BREVO_API_KEY: KEY } })
  assert.equal(response.status, 403)
  assert.equal(sent.length, 0)
})

test('accepts only POST', async () => {
  const r = onRequest()
  assert.deepEqual([r.status, r.headers.get('Allow')], [405, 'POST'])
})
