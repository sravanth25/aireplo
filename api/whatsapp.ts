import { waitUntil as vercelWaitUntil } from '@vercel/functions'
import { cleanHistory, getReply } from '../server/agent.js'
import { extractMessages, isFromMeta, markReadAndTyping, messageText, sendText } from '../server/whatsapp.js'
import { diag, store, wantsHuman } from '../server/store.js'

// Webhook for Meta's WhatsApp Cloud API.
// In Meta Developer → WhatsApp → Configuration set:
//   Callback URL:  https://<your-domain>/api/whatsapp
//   Verify token:  the same value as the WHATSAPP_VERIFY_TOKEN env variable
// and subscribe to the "messages" field.

// Meta calls GET once to verify the webhook URL
export function GET(request: Request) {
  const url = new URL(request.url)
  const ok =
    url.searchParams.get('hub.mode') === 'subscribe' &&
    !!process.env.WHATSAPP_VERIFY_TOKEN &&
    url.searchParams.get('hub.verify_token') === process.env.WHATSAPP_VERIFY_TOKEN
  return ok ? new Response(url.searchParams.get('hub.challenge') ?? '', { status: 200 }) : new Response('Forbidden', { status: 403 })
}

/** Prefix for a bot reply WhatsApp refused to deliver (shown as "not delivered" in the inboxes). */
export const NOT_DELIVERED = '[NOT DELIVERED: '

// Quick in-instance guard against Meta delivering the same message twice at once
const seen = new Set<string>()

async function handle(from: string, messageId: string, text: string, name?: string, to?: string) {
  // 1. Save the customer's message (the database also ignores repeats)
  const fresh = await store.saveInbound({ phone: from, name, waId: messageId, body: text })
  if (!fresh) return
  await diag('received', `${text.length} chars · ${!to ? 'number unknown' : to === process.env.WHATSAPP_PHONE_NUMBER_ID ? 'to the configured number' : 'to a different number than WHATSAPP_PHONE_NUMBER_ID, replying from that number'}`)

  // 2. A person has taken over this chat: leave it for the team inbox
  const contact = await store.contact(from)
  if (contact?.botPaused) {
    await diag('bot_paused', 'a team member took over this chat, so the bot stays quiet')
    return
  }

  // 3. AI reply, using the saved conversation as memory
  await markReadAndTyping(messageId, to)
  const turns = await store.history(from)
  if (name && turns.length === 1) turns[0] = { role: 'user', content: `(Customer name on WhatsApp: ${name})\n${text}` }
  let reply: string
  let source = 'ai'
  try {
    reply = await getReply(cleanHistory(turns))
  } catch (err) {
    console.error('AI reply failed', err)
    await diag('ai_error', String((err as Error)?.message ?? err))
    reply = 'Thanks for your message! Our team will reply shortly.'
    source = 'fallback'
  }
  const sent = await sendText(from, reply, to)
  await diag(sent.ok ? `sent_${source}` : 'send_error', sent.ok ? '' : String(sent.error ?? ''))
  // Keep the reply in the chat either way, but mark it when WhatsApp refused it, so the inbox never shows it as delivered
  const code = !sent.ok ? /"code":\s*(\d+)/.exec(String(sent.error ?? ''))?.[1] : undefined
  const body = sent.ok ? reply : `${NOT_DELIVERED}${code === '131037' ? 'Meta has not approved this number’s display name yet' : `WhatsApp error ${code ?? ''}`.trim()}]\n${reply}`
  await store.saveOutbound({ phone: from, sender: 'ai', body, waId: sent.id })

  // 4. Customer asked for a person: flag the chat and pause the AI so the team can answer
  if (wantsHuman(text)) await store.setFlags(from, { needsHuman: true, botPaused: true })
}

// Meta calls POST for every incoming message. Answer 200 fast, then reply in the background.
// `waitUntil` keeps the background reply running after the response: Vercel's by default, Cloudflare's when passed in.
export async function POST(request: Request, opts: { waitUntil?: (p: Promise<unknown>) => void } = {}) {
  const waitUntil = opts.waitUntil ?? vercelWaitUntil
  const raw = await request.text()
  if (!(await isFromMeta(raw, request.headers.get('x-hub-signature-256')))) return new Response('Bad signature', { status: 401 })

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return new Response('ok')
  }
  // Delivery reports for messages we sent (sent / delivered / read / failed)
  for (const entry of (body as { entry?: { changes?: { value?: { statuses?: { status?: string; errors?: { code?: number; title?: string; message?: string; error_data?: { details?: string } }[] }[] } }[] }[] })?.entry ?? [])
    for (const change of entry.changes ?? [])
      for (const st of change.value?.statuses ?? []) {
        const e = st.errors?.[0]
        waitUntil(diag(`delivery_${st.status ?? 'unknown'}`, e ? `${e.code ?? ''} ${e.title ?? ''} ${e.error_data?.details ?? e.message ?? ''}`.trim() : ''))
      }
  for (const { msg, name, to } of extractMessages(body)) {
    if (seen.has(msg.id)) continue
    seen.add(msg.id)
    if (seen.size > 5000) seen.clear()
    const text = messageText(msg).trim()
    if (text) waitUntil(handle(msg.from, msg.id, text, name, to).catch((e) => console.error('webhook handle failed', e)))
  }
  return new Response('ok')
}
