// Cloudflare Pages Function: /api/demo-inbox
// Lets a demo page (aireplo.si/demo/...) show the REAL WhatsApp conversation with the people
// you're demoing to, and reply to them. Protected by DEMO_PIN.
//
// Privacy: by default the demo page asks for recent chats (last 48 hours). With the page's
// "only numbers used in this demo" switch on, it asks only for the numbers typed into the demo.
//
// GET  ?health=1                                → counts and last inbound time (no PIN, no personal data)
// GET  ?pin=…&recent=1&phones=91…               → { ok, chats: [{ phone, name, canReply, botPaused, messages }] }
// POST { pin, action: 'send', phone, text }      → sends a WhatsApp reply (within the 24-hour window)
// POST { pin, action: 'bot', phone, paused }     → pause / resume the auto-reply for that chat

import { useEnv } from './_env'
import { json, normalisePhone, type Env } from './_wa'

type Ctx = { request: Request; env: Env }

async function setup(env: Env, pin: string | null) {
  const raw = env as unknown as Record<string, unknown>
  if (!env.DEMO_PIN || !env.WHATSAPP_TOKEN || !env.WHATSAPP_PHONE_NUMBER_ID)
    return { denied: json({ ok: false, error: 'Live sending is not set up yet.' }, 503) }
  if (!pin || pin !== env.DEMO_PIN) return { denied: json({ ok: false, error: 'Wrong demo PIN.' }, 401) }
  if (!raw.DB) return { denied: json({ ok: false, error: 'No database connected: add a D1 binding named DB in Cloudflare, then redeploy.' }, 503) }
  useEnv(raw)
  const mod = await import('../../server/store')
  return { store: mod.store, canReply: mod.canReply }
}

export async function onRequestGet({ request, env }: Ctx) {
  const url = new URL(request.url)
  // Health check without the PIN: counts and times only, no numbers or message text
  if (url.searchParams.get('health') === '1') {
    const raw = env as unknown as Record<string, unknown>
    if (!raw.DB) return json({ ok: true, db: false })
    useEnv(raw)
    const { store, recentDiag } = await import('../../server/store')
    const contacts = await store.contacts()
    const steps = await recentDiag()
    const lastIn = contacts.map((c) => c.lastInboundAt).filter(Boolean).sort().pop() ?? null
    // Was the latest bot reply a real AI answer or the fallback text? (no message text is returned)
    let lastBotReply: 'ai' | 'fallback' | null = null
    const latest = contacts.find((c) => c.lastInboundAt)
    if (latest) {
      const bot = (await store.messages(latest.phone)).filter((m) => m.sender === 'ai').pop()
      if (bot) lastBotReply = bot.body.startsWith('Thanks for your message! Our team will reply shortly') ? 'fallback' : 'ai'
    }
    // Ask Meta about the sending number (status fields only, never the token)
    let number: unknown = null
    if (env.WHATSAPP_TOKEN && env.WHATSAPP_PHONE_NUMBER_ID) {
      const fields = 'display_phone_number,verified_name,name_status,new_name_status,status,code_verification_status,quality_rating,messaging_limit_tier,platform_type,account_mode,is_official_business_account'
      const r = await fetch(`https://graph.facebook.com/v23.0/${env.WHATSAPP_PHONE_NUMBER_ID}?fields=${fields}`, { headers: { Authorization: `Bearer ${env.WHATSAPP_TOKEN}` } }).catch(() => null)
      const j = r ? await r.json().catch(() => null) : null
      number = j?.error ? { error: String(j.error.message ?? '').slice(0, 200) } : j
    }
    // Template approval status (names and status only)
    let templates: unknown = null
    if (env.WHATSAPP_TOKEN && env.WHATSAPP_WABA_ID) {
      const r = await fetch(`https://graph.facebook.com/v23.0/${env.WHATSAPP_WABA_ID}/message_templates?fields=name,status,category,language&limit=100`, { headers: { Authorization: `Bearer ${env.WHATSAPP_TOKEN}` } }).catch(() => null)
      const j = r ? await r.json().catch(() => null) : null
      templates = j?.error ? { error: String(j.error.message ?? '').slice(0, 200) } : (j?.data ?? []).map((t: Record<string, string>) => `${t.name} · ${t.language} · ${t.category} · ${t.status}`)
    }
    return json({ ok: true, db: true, aiKey: !!env.ANTHROPIC_API_KEY, persona: env.AI_PERSONA ?? 'aireplo', lastBotReply, number, templates, wabaId: env.WHATSAPP_WABA_ID ?? null, botPaused: latest?.botPaused ?? null, steps, contacts: contacts.length, withInbound: contacts.filter((c) => c.lastInboundAt).length, lastInboundAt: lastIn, now: new Date().toISOString() })
  }
  const s = await setup(env, url.searchParams.get('pin'))
  if ('denied' in s) return s.denied
  let phones = [...new Set((url.searchParams.get('phones') ?? '').split(',').map(normalisePhone).filter((p): p is string => !!p))].slice(0, 20)
  // recent=1: every chat with activity in the last 48 hours (default on the demo page)
  if (url.searchParams.get('recent') === '1') {
    const since = Date.now() - 48 * 3600 * 1000
    const recent = (await s.store.contacts()).filter((c) => c.lastMessageAt && new Date(c.lastMessageAt).getTime() > since).map((c) => c.phone)
    phones = [...new Set([...recent, ...phones])].slice(0, 30)
  }
  const chats = await Promise.all(
    phones.map(async (phone) => {
      const [contact, messages] = await Promise.all([s.store.contact(phone), s.store.messages(phone)])
      if (!contact) return null
      return {
        phone,
        name: contact.name,
        canReply: s.canReply(contact),
        botPaused: contact.botPaused,
        messages: messages.slice(-30).map((m) => ({ id: m.id, sender: m.sender, body: m.body, at: m.createdAt })),
      }
    }),
  )
  return json({ ok: true, chats: chats.filter(Boolean) })
}

export async function onRequestPost({ request, env }: Ctx) {
  let body: { pin?: string; action?: string; phone?: string; text?: string; paused?: boolean }
  try {
    body = await request.json()
  } catch {
    return json({ ok: false, error: 'Bad request.' }, 400)
  }
  const s = await setup(env, body.pin ?? null)
  if ('denied' in s) return s.denied
  const phone = normalisePhone(body.phone)
  if (!phone) return json({ ok: false, error: 'Missing phone.' }, 400)

  if (body.action === 'bot') {
    await s.store.setFlags(phone, body.paused ? { botPaused: true } : { botPaused: false, needsHuman: false })
    return json({ ok: true })
  }

  if (body.action === 'send') {
    const text = String(body.text ?? '').trim().slice(0, 4096)
    if (!text) return json({ ok: false, error: 'Type a message first.' }, 400)
    const contact = await s.store.contact(phone)
    if (!s.canReply(contact))
      return json({ ok: false, code: 'window', error: 'WhatsApp only allows a free-form reply within 24 hours of the customer’s last message. Ask them to reply first, or send a template.' }, 409)
    const { sendText } = await import('../../server/whatsapp')
    const sent = await sendText(phone, text)
    if (!sent.ok) {
      const code = /"code":\s*(\d+)/.exec(String(sent.error ?? ''))?.[1]
      const why = code === '131037' ? 'Meta has not approved this number’s display name yet, so it cannot send messages.' : `WhatsApp did not accept the message${code ? ` (error ${code})` : ''}.`
      return json({ ok: false, code, error: why }, 424)
    }
    await s.store.saveOutbound({ phone, sender: 'agent', body: text, waId: sent.id })
    await s.store.setFlags(phone, { botPaused: true, needsHuman: false }) // a person is handling it now
    return json({ ok: true })
  }

  return json({ ok: false, error: 'Unknown action.' }, 400)
}
