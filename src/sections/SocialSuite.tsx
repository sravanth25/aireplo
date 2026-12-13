import { CalendarClock, Check, Clapperboard, Rocket, Share2, Sparkles, Upload, WandSparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import { inr, plan } from '@/brand'
import { Reveal, SectionHeading } from '@/components/ui/section'
import { cn } from '@/lib/utils'

// Small platform badges (simple drawn marks, not official logos)
function Platform({ kind, className }: { kind: 'fb' | 'ig' | 'li'; className?: string }) {
  const base = 'grid size-7 shrink-0 place-items-center rounded-lg text-[13px] font-extrabold text-white'
  if (kind === 'fb') return <span className={cn(base, 'bg-[#1877F2]', className)} aria-label="Facebook">f</span>
  if (kind === 'li') return <span className={cn(base, 'bg-[#0A66C2] text-[11px]', className)} aria-label="LinkedIn">in</span>
  return (
    <span className={cn(base, 'bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af]', className)} aria-label="Instagram">
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="5" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    </span>
  )
}

function Panel({ icon: Icon, title, body, children }: { icon: typeof Share2; title: string; body: ReactNode; children: ReactNode }) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-brand/30">
      <div className="pointer-events-none absolute -top-24 -right-24 size-48 rounded-full bg-brand/0 blur-3xl transition-colors duration-500 group-hover:bg-brand/15" />
      <Icon className="size-5 text-brand" />
      <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-white/60">{body}</p>
      <div className="mt-6 flex-1 rounded-xl border border-white/[0.07] bg-ink/70 p-4">{children}</div>
    </div>
  )
}

const Done = ({ children }: { children: ReactNode }) => (
  <li className="flex items-start gap-2.5">
    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-brand text-ink">
      <Check className="size-3" strokeWidth={3} />
    </span>
    <span>{children}</span>
  </li>
)

export function SocialSuite() {
  return (
    <section id="social" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Social media suite · included"
          title="One stop for all your social media."
          sub={`Post to Facebook, Instagram and LinkedIn, run Meta ads with AI and create images and videos, all from the same dashboard as your WhatsApp. Included in the ${inr(plan.price)} package.`}
        />

        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* 1. publish everywhere */}
          <Reveal>
            <Panel icon={Share2} title="Post everywhere, or one by one" body="Write once and publish to Facebook, Instagram and LinkedIn together, or tailor the post for each account. Post now or schedule it.">
              <div className="flex items-center gap-2">
                <Platform kind="fb" />
                <Platform kind="ig" />
                <Platform kind="li" />
                <span className="ml-auto text-[11px] font-medium text-white/40">3 accounts</span>
              </div>
              <div className="mt-3 rounded-lg border border-white/[0.08] bg-white/[0.03] p-3">
                <p className="text-sm text-white/85">🎉 Weekend sale: 30% off all kurtas. Visit us or order on WhatsApp!</p>
                <div className="mt-2.5 h-20 rounded-md bg-gradient-to-br from-amber-400/40 via-rose-500/30 to-fuchsia-600/30" aria-hidden="true" />
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-brand px-3 py-1.5 font-semibold text-ink">Post to all 3</span>
                <span className="rounded-full border border-white/15 px-3 py-1.5 text-white/75">Customise each</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-white/75">
                  <CalendarClock className="size-3.5" /> Sat, 10:00 AM
                </span>
              </div>
            </Panel>
          </Reveal>

          {/* 2. AI-run Meta ads */}
          <Reveal delay={0.06}>
            <Panel icon={Rocket} title="Meta ads, run by AI" body="Give a topic or your own content. The AI writes the ads, picks the audience, sets up the campaign and keeps optimising it. You approve before anything goes live.">
              <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2.5 text-sm text-white/80">
                <span className="text-white/40">Topic: </span>Weekend kurta sale, Hyderabad
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-white/75">
                <Done>5 ad texts & headlines written</Done>
                <Done>Audience: women 22–45, Hyderabad</Done>
                <Done>Campaign set up · ₹500/day</Done>
                <Done>Optimising daily: weak ads paused, budget moved to winners</Done>
              </ul>
              <div className="mt-3 flex items-center justify-between rounded-lg bg-brand/10 px-3 py-2 text-xs text-brand">
                <span className="font-semibold">Waiting for your approval</span>
                <span className="rounded-full bg-brand px-2.5 py-1 font-bold text-ink">Approve</span>
              </div>
            </Panel>
          </Reveal>

          {/* 3. AI studio */}
          <Reveal delay={0.12}>
            <Panel icon={WandSparkles} title="AI image & video studio" body="Describe what you need and get posters, product shots and short videos for your posts and ads. Or upload your own images and videos.">
              <div className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2.5 text-sm text-white/80">
                <Sparkles className="size-4 shrink-0 text-brand" />
                <span className="min-w-0">Festive poster for a saree shop, gold and maroon</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2" aria-hidden="true">
                <div className="aspect-square rounded-md bg-gradient-to-br from-amber-300/60 to-rose-800/60" />
                <div className="aspect-square rounded-md bg-gradient-to-br from-rose-700/60 to-amber-500/50" />
                <div className="relative aspect-square rounded-md bg-gradient-to-br from-fuchsia-800/60 to-amber-400/50">
                  <span className="absolute right-1 bottom-1 inline-flex items-center gap-1 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                    <Clapperboard className="size-3" /> 0:15
                  </span>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-white/55">
                <span className="inline-flex items-center gap-1.5"><Sparkles className="size-3.5 text-brand" /> Uses AI credits (bought separately)</span>
                <span className="inline-flex items-center gap-1.5"><Upload className="size-3.5 text-brand" /> Upload your own: free</span>
              </div>
            </Panel>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
