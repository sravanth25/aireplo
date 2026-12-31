import { neon } from '@neondatabase/serverless'
import type { ChatTurn } from './agent.js'

// Conversation storage for the WhatsApp bot and the team inbox. Picks, on first use:
//   1. Cloudflare D1, when the Pages project has a D1 binding named DB (recommended on Cloudflare)
//   2. Neon Postgres, when DATABASE_URL is set
//   3. an in-memory store otherwise (local tests; data is lost on restart)

export type Contact = {
  phone: string
  name: string | null
  lastMessage: string | null
  lastMessageAt: string | null
  lastInboundAt: string | null
  unread: number
  botPaused: boolean
  needsHuman: boolean
}

export type Sender = 'customer' | 'ai' | 'agent'

export type Message = {
  id: number
  phone: string
  sender: Sender
  body: string
  createdAt: string
}

export interface Store {
  /** Save a customer's message. Returns false if this WhatsApp message id was already saved (Meta retry). */
  saveInbound(m: { phone: string; name?: string; waId: string; body: string }): Promise<boolean>
  saveOutbound(m: { phone: string; sender: 'ai' | 'agent'; body: string; waId?: string }): Promise<void>
  history(phone: string, limit?: number): Promise<ChatTurn[]>
  contact(phone: string): Promise<Contact | null>
  contacts(): Promise<Contact[]>
  messages(phone: string): Promise<Message[]>
  markRead(phone: string): Promise<void>
  setFlags(phone: string, flags: { botPaused?: boolean; needsHuman?: boolean }): Promise<void>
}

const toTurn = (sender: string, body: string): ChatTurn => ({ role: sender === 'customer' ? 'user' : 'assistant', content: body })

// ---------- Postgres (Neon) ----------
function pgStore(url: string): Store {
  const sql = neon(url)
  let ready: Promise<unknown> | null = null
  const schema = () =>
    (ready ??= (async () => {
      await sql`create table if not exists contacts (
        phone text primary key,
        name text,
        last_message text,
        last_message_at timestamptz,
        last_inbound_at timestamptz,
        unread integer not null default 0,
        bot_paused boolean not null default false,
        needs_human boolean not null default false,
        created_at timestamptz not null default now()
      )`
      await sql`create table if not exists messages (
        id bigserial primary key,
        phone text not null,
        sender text not null,
        body text not null,
        wa_id text unique,
        created_at timestamptz not null default now()
      )`
      await sql`create index if not exists messages_phone_id on messages (phone, id)`
    })().catch((e) => {
      ready = null // retry on next call
      throw e
    }))

  const contactRow = (r: Record<string, unknown>): Contact => ({
    phone: r.phone as string,
    name: (r.name as string) ?? null,
    lastMessage: (r.last_message as string) ?? null,
    lastMessageAt: r.last_message_at ? new Date(r.last_message_at as string).toISOString() : null,
    lastInboundAt: r.last_inbound_at ? new Date(r.last_inbound_at as string).toISOString() : null,
    unread: Number(r.unread ?? 0),
    botPaused: !!r.bot_paused,
    needsHuman: !!r.needs_human,
  })

  return {
    async saveInbound({ phone, name, waId, body }) {
      await schema()
      const inserted = await sql`insert into messages (phone, sender, body, wa_id) values (${phone}, 'customer', ${body}, ${waId})
        on conflict (wa_id) do nothing returning id`
      if (!inserted.length) return false
      await sql`insert into contacts (phone, name, last_message, last_message_at, last_inbound_at, unread)
        values (${phone}, ${name ?? null}, ${body}, now(), now(), 1)
        on conflict (phone) do update set
          name = coalesce(excluded.name, contacts.name),
          last_message = excluded.last_message,
          last_message_at = now(),
          last_inbound_at = now(),
          unread = contacts.unread + 1`
      return true
    },
    async saveOutbound({ phone, sender, body, waId }) {
      await schema()
      await sql`insert into messages (phone, sender, body, wa_id) values (${phone}, ${sender}, ${body}, ${waId ?? null}) on conflict (wa_id) do nothing`
      await sql`insert into contacts (phone, last_message, last_message_at) values (${phone}, ${body}, now())
        on conflict (phone) do update set last_message = excluded.last_message, last_message_at = now()`
    },
    async history(phone, limit = 20) {
      await schema()
      const rows = await sql`select sender, body from (select id, sender, body from messages where phone = ${phone} order by id desc limit ${limit}) t order by id`
      return rows.map((r) => toTurn(r.sender as string, r.body as string))
    },
    async contact(phone) {
      await schema()
      const rows = await sql`select * from contacts where phone = ${phone}`
      return rows[0] ? contactRow(rows[0]) : null
    },
    async contacts() {
      await schema()
      const rows = await sql`select * from contacts order by last_message_at desc nulls last limit 500`
      return rows.map(contactRow)
    },
    async messages(phone) {
      await schema()
      const rows = await sql`select * from (select id, phone, sender, body, created_at from messages where phone = ${phone} order by id desc limit 300) t order by id`
      return rows.map((r) => ({ id: Number(r.id), phone: r.phone as string, sender: r.sender as Sender, body: r.body as string, createdAt: new Date(r.created_at as string).toISOString() }))
    },
    async markRead(phone) {
      await schema()
      await sql`update contacts set unread = 0 where phone = ${phone}`
    },
    async setFlags(phone, { botPaused, needsHuman }) {
      await schema()
      await sql`insert into contacts (phone, bot_paused, needs_human) values (${phone}, ${botPaused ?? false}, ${needsHuman ?? false})
        on conflict (phone) do update set
          bot_paused = coalesce(${botPaused ?? null}::boolean, contacts.bot_paused),
          needs_human = coalesce(${needsHuman ?? null}::boolean, contacts.needs_human)`
    },
  }
}

// ---------- Cloudflare D1 (SQLite) ----------
// The parts of Cloudflare's D1 binding that we use (kept local to avoid a types dependency)
type D1Stmt = {
  bind(...values: unknown[]): D1Stmt
  run(): Promise<unknown>
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>
  first<T = Record<string, unknown>>(): Promise<T | null>
}
export type D1Like = { prepare(sql: string): D1Stmt; batch(statements: D1Stmt[]): Promise<unknown> }

function d1Store(db: D1Like): Store {
  let ready: Promise<unknown> | null = null
  const schema = () =>
    (ready ??= db
      .batch([
        db.prepare(`create table if not exists contacts (
          phone text primary key,
          name text,
          last_message text,
          last_message_at text,
          last_inbound_at text,
          unread integer not null default 0,
          bot_paused integer not null default 0,
          needs_human integer not null default 0,
          created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
        )`),
        db.prepare(`create table if not exists messages (
          id integer primary key autoincrement,
          phone text not null,
          sender text not null,
          body text not null,
          wa_id text unique,
          created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
        )`),
        db.prepare('create index if not exists messages_phone_id on messages (phone, id)'),
      ])
      .catch((e) => {
        ready = null // retry on next call
        throw e
      }))
  const now = () => new Date().toISOString()
  const flag = (v: boolean | undefined) => (v === undefined ? null : v ? 1 : 0)
  const contactRow = (r: Record<string, unknown>): Contact => ({
    phone: r.phone as string,
    name: (r.name as string) ?? null,
    lastMessage: (r.last_message as string) ?? null,
    lastMessageAt: (r.last_message_at as string) ?? null,
    lastInboundAt: (r.last_inbound_at as string) ?? null,
    unread: Number(r.unread ?? 0),
    botPaused: !!r.bot_paused,
    needsHuman: !!r.needs_human,
  })

  return {
    async saveInbound({ phone, name, waId, body }) {
      await schema()
      const t = now()
      const inserted = await db
        .prepare("insert into messages (phone, sender, body, wa_id, created_at) values (?, 'customer', ?, ?, ?) on conflict (wa_id) do nothing returning id")
        .bind(phone, body, waId, t)
        .first()
      if (!inserted) return false
      await db
        .prepare(`insert into contacts (phone, name, last_message, last_message_at, last_inbound_at, unread) values (?, ?, ?, ?, ?, 1)
          on conflict (phone) do update set
            name = coalesce(excluded.name, contacts.name),
            last_message = excluded.last_message,
            last_message_at = excluded.last_message_at,
            last_inbound_at = excluded.last_inbound_at,
            unread = contacts.unread + 1`)
        .bind(phone, name ?? null, body, t, t)
        .run()
      return true
    },
    async saveOutbound({ phone, sender, body, waId }) {
      await schema()
      const t = now()
      await db.prepare('insert into messages (phone, sender, body, wa_id, created_at) values (?, ?, ?, ?, ?) on conflict (wa_id) do nothing').bind(phone, sender, body, waId ?? null, t).run()
      await db
        .prepare('insert into contacts (phone, last_message, last_message_at) values (?, ?, ?) on conflict (phone) do update set last_message = excluded.last_message, last_message_at = excluded.last_message_at')
        .bind(phone, body, t)
        .run()
    },
    async history(phone, limit = 20) {
      await schema()
      const { results } = await db.prepare('select sender, body from (select id, sender, body from messages where phone = ? order by id desc limit ?) order by id').bind(phone, limit).all()
      return results.map((r) => toTurn(r.sender as string, r.body as string))
    },
    async contact(phone) {
      await schema()
      const r = await db.prepare('select * from contacts where phone = ?').bind(phone).first()
      return r ? contactRow(r) : null
    },
    async contacts() {
      await schema()
      const { results } = await db.prepare('select * from contacts order by last_message_at is null, last_message_at desc limit 500').all()
      return results.map(contactRow)
    },
    async messages(phone) {
      await schema()
      const { results } = await db.prepare('select * from (select id, phone, sender, body, created_at from messages where phone = ? order by id desc limit 300) order by id').bind(phone).all()
      return results.map((r) => ({ id: Number(r.id), phone: r.phone as string, sender: r.sender as Sender, body: r.body as string, createdAt: r.created_at as string }))
    },
    async markRead(phone) {
      await schema()
      await db.prepare('update contacts set unread = 0 where phone = ?').bind(phone).run()
    },
    async setFlags(phone, { botPaused, needsHuman }) {
      await schema()
      await db
        .prepare(`insert into contacts (phone, bot_paused, needs_human) values (?, ?, ?)
          on conflict (phone) do update set
            bot_paused = coalesce(?, contacts.bot_paused),
            needs_human = coalesce(?, contacts.needs_human)`)
        .bind(phone, flag(botPaused) ?? 0, flag(needsHuman) ?? 0, flag(botPaused), flag(needsHuman))
        .run()
    },
  }
}

// ---------- In-memory (no database configured) ----------
function memoryStore(): Store {
  const contacts = new Map<string, Contact>()
  const msgs: (Message & { waId?: string })[] = []
  let seq = 0
  const now = () => new Date().toISOString()
  const get = (phone: string): Contact => {
    let c = contacts.get(phone)
    if (!c) {
      c = { phone, name: null, lastMessage: null, lastMessageAt: null, lastInboundAt: null, unread: 0, botPaused: false, needsHuman: false }
      contacts.set(phone, c)
    }
    return c
  }
  return {
    async saveInbound({ phone, name, waId, body }) {
      if (msgs.some((m) => m.waId === waId)) return false
      msgs.push({ id: ++seq, phone, sender: 'customer', body, createdAt: now(), waId })
      const c = get(phone)
      c.name = name ?? c.name
      c.lastMessage = body
      c.lastMessageAt = c.lastInboundAt = now()
      c.unread++
      return true
    },
    async saveOutbound({ phone, sender, body, waId }) {
      msgs.push({ id: ++seq, phone, sender, body, createdAt: now(), waId })
      const c = get(phone)
      c.lastMessage = body
      c.lastMessageAt = now()
    },
    async history(phone, limit = 20) {
      return msgs.filter((m) => m.phone === phone).slice(-limit).map((m) => toTurn(m.sender, m.body))
    },
    async contact(phone) {
      return contacts.get(phone) ?? null
    },
    async contacts() {
      return [...contacts.values()].sort((a, b) => (b.lastMessageAt ?? '').localeCompare(a.lastMessageAt ?? ''))
    },
    async messages(phone) {
      return msgs.filter((m) => m.phone === phone).map(({ waId: _w, ...m }) => m)
    },
    async markRead(phone) {
      get(phone).unread = 0
    },
    async setFlags(phone, { botPaused, needsHuman }) {
      const c = get(phone)
      if (botPaused !== undefined) c.botPaused = botPaused
      if (needsHuman !== undefined) c.needsHuman = needsHuman
    },
  }
}

// Cloudflare passes the D1 binding per request; functions/api/_env.ts puts it here before the code runs.
const d1Binding = () => (globalThis as unknown as { __AIREPLO_D1__?: D1Like }).__AIREPLO_D1__

/** True when chats are saved in a real database (D1 or Neon), not just in memory. */
export const hasDatabase = () => !!d1Binding() || !!process.env.DATABASE_URL

let chosen: Store | null = null
const pick = () => {
  if (!chosen) {
    const d1 = d1Binding()
    chosen = d1 ? d1Store(d1) : process.env.DATABASE_URL ? pgStore(process.env.DATABASE_URL) : memoryStore()
  }
  return chosen
}

/** The store, chosen on first use (so Cloudflare's per-request settings are in place by then). */
export const store: Store = {
  saveInbound: (m) => pick().saveInbound(m),
  saveOutbound: (m) => pick().saveOutbound(m),
  history: (p, l) => pick().history(p, l),
  contact: (p) => pick().contact(p),
  contacts: () => pick().contacts(),
  messages: (p) => pick().messages(p),
  markRead: (p) => pick().markRead(p),
  setFlags: (p, f) => pick().setFlags(p, f),
}

/** Record what happened to an incoming message (D1 only; for the demo health check). Never throws.
 *  Long digit runs are removed so phone numbers are never stored here. */
export async function diag(step: string, detail = '') {
  const db = d1Binding()
  if (!db) return
  try {
    const clean = detail.replace(/\d{7,}/g, '…').slice(0, 300)
    await db.prepare("create table if not exists diag (id integer primary key autoincrement, step text, detail text, at text default (strftime('%Y-%m-%dT%H:%M:%fZ','now')))").run()
    await db.prepare('insert into diag (step, detail) values (?, ?)').bind(step, clean).run()
    await db.prepare('delete from diag where id <= (select max(id) - 30 from diag)').run()
  } catch {
    /* diagnostics must never break the bot */
  }
}

/** Latest diagnostics, newest first. */
export async function recentDiag(limit = 8) {
  const db = d1Binding()
  if (!db) return []
  try {
    const { results } = await db.prepare('select step, detail, at from diag order by id desc limit ?').bind(limit).all()
    return results
  } catch {
    return []
  }
}

/** Meta only allows free-form replies within 24 hours of the customer's last message. */
export function canReply(c: Contact | null) {
  return !!c?.lastInboundAt && Date.now() - new Date(c.lastInboundAt).getTime() < 24 * 60 * 60 * 1000
}

/** Customer is asking for a person. */
export function wantsHuman(text: string) {
  return /\b(talk|speak|chat|connect)\s+(to|with)\s+(a\s+|an\s+|your\s+|the\s+)?(human|person|someone|team|agent|executive|representative)\b|\breal\s+person\b|\bhuman\s+agent\b|\bcall\s+me\b|\bcustomer\s+care\b|insaan\s+se\s+baat|kisi\s+se\s+baat|banda\s+se\s+baat/i.test(text)
}
