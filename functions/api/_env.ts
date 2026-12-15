// Cloudflare Pages passes settings (environment variables and secrets) as `env` on each request,
// while the shared server code reads process.env. Copy them across before the code is loaded.
export type Ctx = { request: Request; env: Record<string, unknown>; waitUntil: (p: Promise<unknown>) => void }

export function useEnv(env: Record<string, unknown>) {
  const g = globalThis as unknown as { process?: { env: Record<string, string | undefined> } }
  g.process ??= { env: {} }
  g.process.env ??= {}
  for (const [k, v] of Object.entries(env)) if (typeof v === 'string') g.process.env[k] = v
  g.process.env.NODE_ENV ??= 'production'
}
