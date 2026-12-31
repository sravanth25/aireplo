// Cloudflare Pages Function: /api/demo-send
// Sends real WhatsApp template messages for the live client demos (aireplo.si/demo/...).
//
// Secrets (Cloudflare Pages → Settings → Variables and secrets):
//   WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID   see _wa.ts
//   DEMO_PIN                  a PIN you type on the demo page, so strangers can't send messages
//   WHATSAPP_WABA_ID          optional: WhatsApp Business Account ID, to show template approval status
//
// POST { pin, to, template, params: string[] }      → sends one template
// POST { pin, event, customer, booking }            → sends the template for a booking event (same as /api/booking-webhook)
// GET  ?pin=…                                        → checks the setup and lists template approval status

import { json, isConfigured, normalisePhone, sendTemplate, sendBookingEvent, logTemplate, type Env, type BookingEvent } from './_wa'

type Ctx = { request: Request; env: Env }

// Only these templates can be sent from the demo pages
const ALLOWED = new Set([
  'hello_world',
  // Ozone Wash demo
  'booking_confirmation',
  'crew_on_the_way',
  'certificate_ready',
  'next_clean_reminder',
  // JaaGa demo
  'request_confirmation',
  'payment_received',
  'documents_ready',
  'title_check_offer',
])

function checkSetup(env: Env, pin: string | null) {
  if (!isConfigured(env) || !env.DEMO_PIN)
    return json({ ok: false, error: 'Live sending is not set up yet: add WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID and DEMO_PIN in Cloudflare, then redeploy.' }, 503)
  if (!pin || pin !== env.DEMO_PIN) return json({ ok: false, error: 'Wrong demo PIN.' }, 401)
  return null
}

export async function onRequestPost({ request, env }: Ctx) {
  let body: { pin?: string; to?: string; template?: string; lang?: string; params?: unknown[] } & Partial<BookingEvent>
  try {
    body = await request.json()
  } catch {
    return json({ ok: false, error: 'Bad request.' }, 400)
  }
  const denied = checkSetup(env, body.pin ?? null)
  if (denied) return denied

  // Booking event: exactly what a booking app sends to /api/booking-webhook
  if (body.event) {
    const r = await sendBookingEvent(env, body as BookingEvent)
    return json(r.body, r.status)
  }

  const to = normalisePhone(body.to)
  if (!to) return json({ ok: false, error: 'Enter a valid WhatsApp number, e.g. 98765 43210.' }, 400)
  const template = String(body.template ?? '')
  if (!ALLOWED.has(template)) return json({ ok: false, error: 'This template cannot be sent from the demo.' }, 400)
  const lang = /^[a-z]{2}(_[A-Z]{2})?$/.test(body.lang ?? '') ? body.lang : undefined
  const params = (Array.isArray(body.params) ? body.params : []).map((p) => String(p ?? ''))
  const r = await sendTemplate(env, to, template, params, lang)
  if (r.ok) await logTemplate(env, r.to, template, params, r.id)
  return json(r, r.ok ? 200 : 502)
}

export async function onRequestGet({ request, env }: Ctx) {
  const denied = checkSetup(env, new URL(request.url).searchParams.get('pin'))
  if (denied) return denied
  if (!env.WHATSAPP_WABA_ID) return json({ ok: true, templates: null })
  const res = await fetch(`https://graph.facebook.com/v23.0/${env.WHATSAPP_WABA_ID}/message_templates?fields=name,status,category,language&limit=100`, {
    headers: { Authorization: `Bearer ${env.WHATSAPP_TOKEN}` },
  })
  const data = (await res.json().catch(() => ({}))) as { data?: { name: string; status: string; category: string; language: string }[]; error?: { message?: string } }
  if (!res.ok) return json({ ok: false, error: data.error?.message ?? 'Could not read templates.' }, 502)
  return json({ ok: true, templates: (data.data ?? []).filter((t) => ALLOWED.has(t.name)) })
}
