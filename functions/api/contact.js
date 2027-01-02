/**
 * POST /api/contact: sends a message from the contact form to the studio's mailbox through Brevo.
 *
 * Cloudflare Pages > Settings > Variables and secrets:
 *   BREVO_API_KEY         required, secret
 *   CONTACT_SENDER_EMAIL  optional: the sender, an address of borabayvr.com that is verified in Brevo
 *
 * Every answer is JSON: { ok: true } or { ok: false, error, fields? }. Details of a failure go only to the log.
 */
const BREVO_URL = 'https://api.brevo.com/v3/smtp/email'
const RECIPIENT = 'contact@borabayvr.com'
const DEFAULT_SENDER = 'contact@borabayvr.com'
const SENDER_NAME = 'BoraBayVR website'
/** The same for every message: Brevo keeps subjects in its log, so they hold nothing about the visitor. */
const SUBJECT = 'New contact message - BoraVR'
/** The only addresses of the site that may send. Previews on *.pages.dev and local servers may not. */
const ALLOWED_ORIGINS = new Set(['https://borabayvr.com', 'https://www.borabayvr.com'])

const MAX_BODY_BYTES = 32 * 1024
const LIMITS = { name: 100, email: 254, message: { min: 10, max: 5000 } }
const MAX_LINKS = 3
const MIN_FILL_MS = 3000
const RATE = { max: 5, windowMs: 10 * 60 * 1000 }
const BREVO_TIMEOUT_MS = 10_000

const EMAIL = /^[^\s@<>()[\],;:"\\]+@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/i

function json(status, body, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...headers,
    },
  })
}
const fail = (status, error, extra = {}, headers) => json(status, { ok: false, error, ...extra }, headers)

const text = (value) => (typeof value === 'string' ? value.trim() : '')
/** For values that end up in a mail header: no line breaks or other control characters. */
const oneLine = (value) => text(value).replace(/[\p{Cc}\p{Zl}\p{Zp}\s]+/gu, ' ')

function validate(data) {
  const name = oneLine(data.name)
  const email = text(data.email)
  const message = text(data.message).replace(/\r\n?/g, '\n')
  const fields = {}
  if (!name || name.length > LIMITS.name) fields.name = 'invalid'
  if (email.length > LIMITS.email || !EMAIL.test(email)) fields.email = 'invalid'
  if (message.length < LIMITS.message.min || message.length > LIMITS.message.max) fields.message = 'invalid'
  else if ((message.match(/https?:\/\/|www\./gi) ?? []).length > MAX_LINKS) fields.message = 'links'
  return { name, email, message, fields }
}

/**
 * Counts messages for each IP address in Cloudflare's cache. Needs no setup, but each data center counts on its own and
 * it does nothing on *.pages.dev, so it is a brake and not a wall. Returns the seconds to wait, or 0.
 */
async function secondsToWait(request) {
  const ip = request.headers.get('CF-Connecting-IP')
  if (!ip || typeof caches === 'undefined') return 0
  try {
    const key = new URL(`/api/contact/rate/${encodeURIComponent(ip)}`, request.url).href
    const now = Date.now()
    const saved = await (await caches.default.match(key))?.json()
    const entry = saved && saved.until > now ? saved : { count: 0, until: now + RATE.windowMs }
    const seconds = Math.ceil((entry.until - now) / 1000)
    if (entry.count >= RATE.max) return seconds
    entry.count++
    await caches.default.put(key, new Response(JSON.stringify(entry), { headers: { 'Cache-Control': `max-age=${seconds}` } }))
  } catch {
    console.error('contact: the rate limit could not be read')
  }
  return 0
}

export async function onRequestPost({ request, env }) {
  // Browsers always send Origin with a POST, so this turns away forms on other sites and simple bots.
  // A script can invent its Origin, so the address that was called has to be an allowed one too.
  const { origin } = new URL(request.url)
  if (!ALLOWED_ORIGINS.has(origin) || request.headers.get('Origin') !== origin) return fail(403, 'forbidden')
  if (!/^application\/json\b/i.test(request.headers.get('Content-Type') ?? '')) return fail(415, 'unsupported_type')
  if (Number(request.headers.get('Content-Length')) > MAX_BODY_BYTES) return fail(413, 'too_large')

  let data
  try {
    const body = await request.arrayBuffer()
    if (body.byteLength > MAX_BODY_BYTES) return fail(413, 'too_large')
    data = JSON.parse(new TextDecoder().decode(body))
  } catch {
    return fail(400, 'bad_json')
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return fail(400, 'bad_json')

  // The trap field is invisible to people. A bot that fills it is told that all went well.
  if (data.trap) return json(200, { ok: true })
  if (!(typeof data.elapsed === 'number' && data.elapsed >= MIN_FILL_MS)) return fail(400, 'too_fast')

  const { name, email, message, fields } = validate(data)
  if (Object.keys(fields).length) return fail(422, 'invalid', { fields })

  if (!env.BREVO_API_KEY) {
    console.error('contact: BREVO_API_KEY is not set')
    return fail(503, 'unavailable')
  }

  const wait = await secondsToWait(request)
  if (wait) return fail(429, 'too_many', {}, { 'Retry-After': String(wait) })

  let response
  try {
    response = await fetch(BREVO_URL, {
      method: 'POST',
      headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        sender: { name: SENDER_NAME, email: env.CONTACT_SENDER_EMAIL || DEFAULT_SENDER },
        to: [{ email: RECIPIENT }],
        replyTo: { email, name },
        subject: SUBJECT,
        // Plain text only: nothing that a visitor writes can become HTML.
        textContent: `Name: ${name}\nEmail: ${email}\n\n${message}\n`,
        tags: ['contact-form'],
      }),
      signal: AbortSignal.timeout(BREVO_TIMEOUT_MS),
    })
  } catch (error) {
    const timeout = error?.name === 'TimeoutError'
    console.error(`contact: Brevo ${timeout ? 'did not answer in time' : 'could not be reached'}`)
    return timeout ? fail(504, 'not_sent') : fail(502, 'not_sent')
  }

  if (!response.ok) {
    // Only Brevo's code: its message can repeat the visitor's address. 401: the key, or Brevo's "Authorized IPs".
    const code = (await response.json().catch(() => null))?.code ?? 'unknown'
    console.error(`contact: Brevo refused the message, status ${response.status}, code ${code}`)
    return fail(502, 'not_sent')
  }
  return json(200, { ok: true })
}

/** Every other method. */
export const onRequest = () => fail(405, 'method_not_allowed', {}, { Allow: 'POST' })
