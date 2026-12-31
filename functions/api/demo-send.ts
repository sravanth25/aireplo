// Cloudflare Pages Function: /api/demo-send
// Sends real WhatsApp template messages for the live client demo (aireplo.si/demo/...).
//
// Settings → Variables and secrets (Cloudflare Pages):
//   WHATSAPP_TOKEN            access token with whatsapp_business_messaging permission
//   WHATSAPP_PHONE_NUMBER_ID  the sending number's Phone number ID (Meta → WhatsApp → API Setup)
//   DEMO_PIN                  a PIN you type on the demo page, so strangers can't send messages
//   WHATSAPP_WABA_ID          optional: WhatsApp Business Account ID, to show template approval status
//
// POST { pin, to, template, lang, params: string[] }  → sends one template
// GET  ?pin=…                                          → lists the account's templates and their status

type Env = Record<string, string | undefined>
type Ctx = { request: Request; env: Env }

// Only these templates can be sent from the demo page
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

const GRAPH = 'https://graph.facebook.com/v23.0'
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

// Meta error codes the demo is most likely to hit, in plain words
const HINTS: Record<number, string> = {
  190: 'The access token has expired or is wrong. Make a new token and update WHATSAPP_TOKEN in Cloudflare.',
  131030: 'This phone number is not on the test number’s allowed list. Add it in Meta → WhatsApp → API Setup → “To”.',
  132001: 'This template does not exist in this language, or is not approved yet. Check WhatsApp Manager → Message templates.',
  132000: 'The number of variables does not match the template. Check the template’s {{1}}, {{2}}… fields.',
  132015: 'This template is paused by Meta because of low quality. Use another template.',
  131026: 'The message could not be delivered. The number may not be on WhatsApp.',
  131049: 'Meta held back this marketing message to protect the user’s experience (per-user marketing limit). Try a utility template or another number.',
  131047: 'More than 24 hours since the customer last messaged. Only templates can be sent (this is a template, so try again).',
  131056: 'Too many messages to this number in a short time. Wait a minute.',
  100: 'Meta rejected the request. Check the Phone number ID and template details.',
  10: 'The token does not have permission for this WhatsApp number.',
}

function checkSetup(env: Env, pin: string | null) {
  if (!env.WHATSAPP_TOKEN || !env.WHATSAPP_PHONE_NUMBER_ID || !env.DEMO_PIN)
    return json({ ok: false, error: 'Live sending is not set up yet: add WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID and DEMO_PIN in Cloudflare, then redeploy.' }, 503)
  if (!pin || pin !== env.DEMO_PIN) return json({ ok: false, error: 'Wrong demo PIN.' }, 401)
  return null
}

function normalisePhone(raw: string) {
  let d = String(raw || '').replace(/\D/g, '')
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1)
  if (d.length === 10) d = '91' + d // Indian mobile without country code
  return /^\d{11,15}$/.test(d) ? d : null
}

export async function onRequestPost({ request, env }: Ctx) {
  let body: { pin?: string; to?: string; template?: string; lang?: string; params?: unknown[] }
  try {
    body = await request.json()
  } catch {
    return json({ ok: false, error: 'Bad request.' }, 400)
  }
  const denied = checkSetup(env, body.pin ?? null)
  if (denied) return denied

  const to = normalisePhone(body.to ?? '')
  if (!to) return json({ ok: false, error: 'Enter a valid WhatsApp number, e.g. 98765 43210.' }, 400)
  const template = String(body.template ?? '')
  if (!ALLOWED.has(template)) return json({ ok: false, error: 'This template cannot be sent from the demo.' }, 400)
  const lang = /^[a-z]{2}(_[A-Z]{2})?$/.test(body.lang ?? '') ? body.lang! : template === 'hello_world' ? 'en_US' : 'en'
  const params = (Array.isArray(body.params) ? body.params : []).slice(0, 10).map((p) => String(p ?? '').trim().slice(0, 200) || '-')

  const payload = {
    messaging_product: 'whatsapp',
    to,
    type: 'template',
    template: {
      name: template,
      language: { code: lang },
      ...(params.length ? { components: [{ type: 'body', parameters: params.map((text) => ({ type: 'text', text })) }] } : {}),
    },
  }

  const res = await fetch(`${GRAPH}/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.WHATSAPP_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const data = (await res.json().catch(() => ({}))) as {
    messages?: { id: string; message_status?: string }[]
    error?: { code?: number; message?: string; error_data?: { details?: string } }
  }
  if (!res.ok || !data.messages?.[0]) {
    const code = data.error?.code ?? 0
    return json({
      ok: false,
      code,
      error: HINTS[code] ?? data.error?.error_data?.details ?? data.error?.message ?? `Meta returned ${res.status}.`,
      detail: data.error?.message,
    }, 502)
  }
  return json({ ok: true, id: data.messages[0].id, status: data.messages[0].message_status ?? 'accepted', to: '+' + to })
}

export async function onRequestGet({ request, env }: Ctx) {
  const denied = checkSetup(env, new URL(request.url).searchParams.get('pin'))
  if (denied) return denied
  if (!env.WHATSAPP_WABA_ID) return json({ ok: true, templates: null })
  const res = await fetch(`${GRAPH}/${env.WHATSAPP_WABA_ID}/message_templates?fields=name,status,category,language&limit=100`, {
    headers: { Authorization: `Bearer ${env.WHATSAPP_TOKEN}` },
  })
  const data = (await res.json().catch(() => ({}))) as { data?: { name: string; status: string; category: string; language: string }[]; error?: { message?: string } }
  if (!res.ok) return json({ ok: false, error: data.error?.message ?? 'Could not read templates.' }, 502)
  return json({ ok: true, templates: (data.data ?? []).filter((t) => ALLOWED.has(t.name)) })
}
