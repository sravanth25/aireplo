// Shared WhatsApp Cloud API helpers for the Pages Functions (files starting with _ are not routes).
//
// Cloudflare Pages → Settings → Variables and secrets:
//   WHATSAPP_TOKEN            access token with whatsapp_business_messaging permission
//   WHATSAPP_PHONE_NUMBER_ID  the sending number's Phone number ID (Meta → WhatsApp → API Setup)
//   WHATSAPP_TEMPLATE_LANG    optional, language code the templates were created in (default "en")

export type Env = Record<string, string | undefined>

const GRAPH = 'https://graph.facebook.com/v23.0'

export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

// Meta error codes we're most likely to hit, in plain words
const HINTS: Record<number, string> = {
  190: 'The access token has expired or is wrong. Make a new token and update WHATSAPP_TOKEN in Cloudflare.',
  131037: 'Meta has not approved this number’s display name yet, so it cannot send any message. Check WhatsApp Manager → Phone numbers → Display name, or use Meta’s test number for the demo.',
  131030: 'This phone number is not on the test number’s allowed list. Add it in Meta → WhatsApp → API Setup → “To”.',
  132001: 'This template does not exist in this language, or is not approved yet. Check WhatsApp Manager → Message templates.',
  132000: 'The number of variables does not match the template. Check the template’s {{1}}, {{2}}… fields.',
  132015: 'This template is paused by Meta because of low quality. Use another template.',
  131026: 'The message could not be delivered. The number may not be on WhatsApp.',
  131049: 'Meta held back this marketing message to protect the user’s experience (per-user marketing limit). Try a utility template or another number.',
  131047: 'More than 24 hours since the customer last messaged. Only templates can be sent.',
  131056: 'Too many messages to this number in a short time. Wait a minute.',
  133010: 'The sending number is not registered with the Cloud API yet. Finish registering it in Meta → WhatsApp → API Setup.',
  100: 'Meta rejected the request. Check the Phone number ID and template details.',
  10: 'The token does not have permission for this WhatsApp number.',
}

export function normalisePhone(raw: unknown) {
  let d = String(raw ?? '').replace(/\D/g, '')
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1)
  if (d.length === 10) d = '91' + d // Indian mobile without country code
  return /^\d{11,15}$/.test(d) ? d : null
}

export const isConfigured = (env: Env) => Boolean(env.WHATSAPP_TOKEN && env.WHATSAPP_PHONE_NUMBER_ID)

export type SendResult = { ok: true; id: string; to: string } | { ok: false; code: number; error: string; detail?: string }

/** Record a template send in the diagnostics (D1 only). Never throws. */
async function diagSend(env: Env, name: string, r: SendResult) {
  try {
    const raw = env as unknown as Record<string, unknown>
    if (!raw.DB) return
    const { useEnv } = await import('./_env')
    useEnv(raw)
    const { diag } = await import('../../server/store')
    await diag(r.ok ? `template_accepted` : 'template_error', r.ok ? name : `${name}: ${r.code ?? ''} ${r.detail ?? r.error ?? ''}`)
  } catch {
    /* never break sending */
  }
}

export async function sendTemplate(env: Env, to: string, name: string, params: string[], lang?: string): Promise<SendResult> {
  const r = await sendTemplateRaw(env, to, name, params, lang)
  await diagSend(env, name, r)
  return r
}

async function sendTemplateRaw(env: Env, to: string, name: string, params: string[], lang?: string): Promise<SendResult> {
  const code = lang || (name === 'hello_world' ? 'en_US' : env.WHATSAPP_TEMPLATE_LANG || 'en')
  const clean = params.slice(0, 10).map((p) => String(p ?? '').replace(/\s+/g, ' ').trim().slice(0, 200) || '-')
  const res = await fetch(`${GRAPH}/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.WHATSAPP_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      type: 'template',
      template: {
        name,
        language: { code },
        ...(clean.length ? { components: [{ type: 'body', parameters: clean.map((text) => ({ type: 'text', text })) }] } : {}),
      },
    }),
  })
  const data = (await res.json().catch(() => ({}))) as {
    messages?: { id: string }[]
    error?: { code?: number; message?: string; error_data?: { details?: string } }
  }
  if (!res.ok || !data.messages?.[0]) {
    const c = data.error?.code ?? 0
    return { ok: false, code: c, error: HINTS[c] ?? data.error?.error_data?.details ?? data.error?.message ?? `Meta returned ${res.status}.`, detail: data.error?.message }
  }
  return { ok: true, id: data.messages[0].id, to: '+' + to }
}

// ---------- saving sent templates to the conversation store ----------
// Readable copies of the templates, so the team inbox (and the demo inbox) shows what the customer got.
const TEXT: Record<string, (p: string[]) => string> = {
  booking_confirmation: (p) => `Hi ${p[0]}, your Ozone Wash booking is confirmed ✅\nService: ${p[1]}\nSize: ${p[2]}\nDate and slot: ${p[3]}\nArea: ${p[4]}\nBooking ID: ${p[5]}`,
  crew_on_the_way: (p) => `Hi ${p[0]}, our Ozone Wash crew is on the way for booking ${p[1]} and will reach you by ${p[2]}.`,
  certificate_ready: (p) => `Your cleaning for booking ${p[0]} is complete 💧 Your QR-signed hygiene certificate is ready.`,
  next_clean_reminder: (p) => `Hi ${p[0]}, it has been 3 months since your last tank clean. Book this week and get a free anti-algae treatment.`,
}
/** Prefix that marks a saved template message (the demo page already shows these itself). */
export const TEMPLATE_MARK = '📋 '

/** Save a sent template in the conversation store (D1), if a database is connected. Never throws. */
export async function logTemplate(env: Env, to: string, name: string, params: string[], waId: string) {
  try {
    const raw = env as unknown as Record<string, unknown>
    if (!raw.DB && !env.DATABASE_URL) return
    const { useEnv } = await import('./_env')
    useEnv(raw)
    const { store } = await import('../../server/store')
    const text = TEXT[name]?.(params) ?? `${name}: ${params.join(' · ')}`
    await store.saveOutbound({ phone: to.replace(/\D/g, ''), sender: 'agent', body: `${TEMPLATE_MARK}${name}\n${text}`, waId })
  } catch (e) {
    console.error('could not save template message', e)
  }
}

// ---------- booking events → templates ----------
// The same mapping is used by the demo website (/api/demo-send) and by a real booking app (/api/booking-webhook).

export type BookingEvent = {
  event: string
  customer?: { name?: string; phone?: string }
  booking?: { id?: string; service?: string; size?: string; slot?: string; area?: string; eta?: string }
}

export const EVENTS: Record<string, { template: string; params: (e: BookingEvent) => string[]; needs: string[] }> = {
  'booking.created': {
    template: 'booking_confirmation',
    needs: ['customer.name', 'booking.id', 'booking.service', 'booking.slot'],
    params: (e) => [first(e.customer?.name), e.booking?.service, e.booking?.size || '-', e.booking?.slot, e.booking?.area || '-', e.booking?.id].map(String),
  },
  'crew.dispatched': {
    template: 'crew_on_the_way',
    needs: ['customer.name', 'booking.id', 'booking.eta'],
    params: (e) => [first(e.customer?.name), e.booking?.id, e.booking?.eta].map(String),
  },
  'clean.completed': {
    template: 'certificate_ready',
    needs: ['booking.id'],
    params: (e) => [String(e.booking?.id)],
  },
}

const first = (name?: string) => String(name ?? '').trim().split(/\s+/)[0] || 'there'

/** Validate a booking event and send its template. Returns an HTTP response body + status. */
export async function sendBookingEvent(env: Env, e: BookingEvent) {
  const def = EVENTS[e?.event]
  if (!def) return { status: 400, body: { ok: false, error: `Unknown event. Use one of: ${Object.keys(EVENTS).join(', ')}.` } }
  const to = normalisePhone(e.customer?.phone)
  if (!to) return { status: 400, body: { ok: false, error: 'customer.phone must be a valid WhatsApp number, e.g. 9876543210 or 919876543210.' } }
  const missing = def.needs.filter((path) => {
    const [a, b] = path.split('.') as ['customer' | 'booking', string]
    return !String((e[a] as Record<string, unknown> | undefined)?.[b] ?? '').trim()
  })
  if (missing.length) return { status: 400, body: { ok: false, error: `Missing: ${missing.join(', ')}.` } }
  const params = def.params(e)
  const r = await sendTemplate(env, to, def.template, params)
  if (r.ok) await logTemplate(env, r.to, def.template, params, r.id)
  return { status: r.ok ? 200 : 424, body: { ...r, event: e.event, template: def.template } }
}
