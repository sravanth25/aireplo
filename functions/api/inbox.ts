// Cloudflare Pages Function: /api/inbox → the password-protected team inbox.
import { useEnv, type Ctx } from './_env'

export async function onRequestGet(ctx: Ctx) {
  useEnv(ctx.env)
  const { GET } = await import('../../api/inbox')
  return GET(ctx.request)
}

export async function onRequestPost(ctx: Ctx) {
  useEnv(ctx.env)
  const { POST } = await import('../../api/inbox')
  return POST(ctx.request)
}
