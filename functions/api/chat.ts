// Cloudflare Pages Function: /api/chat → the website's AI chat (same code as on Vercel).
import { useEnv, type Ctx } from './_env'

export async function onRequestPost(ctx: Ctx) {
  useEnv(ctx.env)
  const { POST } = await import('../../api/chat')
  return POST(ctx.request)
}
