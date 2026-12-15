// Cloudflare Pages Function: /api/whatsapp → Meta's WhatsApp webhook (verify + incoming messages).
import { useEnv, type Ctx } from './_env'

export async function onRequestGet(ctx: Ctx) {
  useEnv(ctx.env)
  const { GET } = await import('../../api/whatsapp')
  return GET(ctx.request)
}

export async function onRequestPost(ctx: Ctx) {
  useEnv(ctx.env)
  const { POST } = await import('../../api/whatsapp')
  return POST(ctx.request, { waitUntil: (p) => ctx.waitUntil(p) })
}
