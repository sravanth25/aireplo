// Cloudflare Pages Function: /api/booking-webhook
// A booking app's backend calls this when something happens to a booking; the matching
// WhatsApp utility template goes out to the customer automatically.
//
// Secrets (Cloudflare Pages → Settings → Variables and secrets):
//   WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID   see _wa.ts
//   BOOKING_WEBHOOK_KEY       long random key shared with the app's developer (server-to-server only)
//
// POST  Authorization: Bearer <BOOKING_WEBHOOK_KEY>
//   { "event": "booking.created", "customer": { "name", "phone" }, "booking": { "id", "service", "size", "slot", "area" } }
//   { "event": "crew.dispatched", "customer": { "name", "phone" }, "booking": { "id", "eta" } }
//   { "event": "clean.completed", "customer": { "name", "phone" }, "booking": { "id" } }
// Docs for the developer: quotes/ozone-wash/WEBHOOK-DOCS.md

import { json, isConfigured, sendBookingEvent, EVENTS, type Env, type BookingEvent } from './_wa'

type Ctx = { request: Request; env: Env }

async function sameKey(a: string, b: string) {
  // Compare hashes so the check takes the same time whatever the input
  const enc = new TextEncoder()
  const [x, y] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(a)), crypto.subtle.digest('SHA-256', enc.encode(b))])
  const u = new Uint8Array(x), v = new Uint8Array(y)
  let diff = 0
  for (let i = 0; i < u.length; i++) diff |= u[i] ^ v[i]
  return diff === 0
}

export async function onRequestPost({ request, env }: Ctx) {
  if (!isConfigured(env) || !env.BOOKING_WEBHOOK_KEY)
    return json({ ok: false, error: 'Webhook not set up yet: add WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID and BOOKING_WEBHOOK_KEY in Cloudflare.' }, 503)
  const auth = request.headers.get('Authorization') ?? ''
  const key = auth.startsWith('Bearer ') ? auth.slice(7).trim() : request.headers.get('X-Aireplo-Key') ?? ''
  if (!key || !(await sameKey(key, env.BOOKING_WEBHOOK_KEY))) return json({ ok: false, error: 'Unauthorized.' }, 401)

  let body: BookingEvent
  try {
    body = await request.json()
  } catch {
    return json({ ok: false, error: 'Body must be JSON.' }, 400)
  }
  const r = await sendBookingEvent(env, body)
  return json(r.body, r.status)
}

// GET: a quick check that the endpoint exists, and which events it accepts
export function onRequestGet() {
  return json({ ok: true, endpoint: 'POST /api/booking-webhook', auth: 'Authorization: Bearer <key>', events: Object.keys(EVENTS) })
}
