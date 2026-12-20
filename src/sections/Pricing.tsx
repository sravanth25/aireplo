import { ArrowRight, Building2, Check, Home, Info, Plus, RefreshCw } from 'lucide-react'
import type { ReactNode } from 'react'
import { enterprise, extras, featurePrice, inr, leadEngine, monthlyPlans, plan, priceOf, pricingNote } from '@/brand'
import { waLink } from '@/lib/whatsapp'
import { Reveal, SectionHeading } from '@/components/ui/section'
import { BorderBeam } from '@/components/ui/border-beam'
import { cn } from '@/lib/utils'

function Card({ children, highlight, className }: { children: ReactNode; highlight?: boolean; className?: string }) {
  return (
    <div className={cn('relative flex h-full flex-col rounded-2xl border p-6', highlight ? 'border-brand/40 bg-gradient-to-b from-brand/[0.12] to-panel' : 'border-line bg-panel', className)}>
      {highlight && <BorderBeam />}
      {children}
    </div>
  )
}

const Feature = ({ children }: { children: ReactNode }) => (
  <li className="flex gap-2.5 text-white/75">
    <Check className="mt-0.5 size-4 shrink-0 text-brand" />
    <span>{children}</span>
  </li>
)

/** Package, Lead Engine and Enterprise cards */
export function PackageCards() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <Reveal>
        <Card>
          <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
          <p className="mt-1 text-sm text-white/55">{plan.for}</p>
          <p className="mt-6 font-display text-5xl font-extrabold text-white tabular-nums">{inr(plan.price)}</p>
          <p className="mt-1 text-xs font-medium text-brand">{pricingNote.short}</p>
          <ul className="mt-6 space-y-2.5 text-sm">
            {plan.features.map((f) => (
              <Feature key={f}>{f}</Feature>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <a href={waLink(`Hi! I'm interested in the ${plan.name} (${inr(plan.price)} one-time).`)} target="_blank" rel="noreferrer" className="block rounded-full border border-line py-3 text-center text-sm font-semibold text-white transition hover:bg-white/5">
              Get started
            </a>
            <a href={`/pay?plan=${plan.id}`} className="mt-2.5 block text-center text-xs text-white/45 hover:text-white">
              Already confirmed? <span className="underline underline-offset-2">Pay now by UPI</span>
            </a>
          </div>
        </Card>
      </Reveal>

      <Reveal delay={0.06}>
        <Card highlight>
          <span className="absolute -top-3 left-6 rounded-full bg-brand px-3 py-1 text-[11px] font-bold text-ink">FOR REAL ESTATE</span>
          <div className="flex items-center gap-2">
            <Home className="size-5 text-brand" />
            <h3 className="text-lg font-semibold text-white">{leadEngine.name}</h3>
          </div>
          <p className="mt-1 text-sm text-white/55">{leadEngine.for}</p>
          <p className="mt-6 font-display text-5xl font-extrabold text-white tabular-nums">{inr(leadEngine.price)}</p>
          <p className="mt-1 text-xs font-medium text-brand">{pricingNote.short} · AI agent included</p>
          <ul className="mt-6 space-y-2.5 text-sm">
            {leadEngine.features.map((f) => (
              <Feature key={f}>{f}</Feature>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <a href={leadEngine.path} className="flex items-center justify-center gap-2 rounded-full bg-brand py-3 text-center text-sm font-semibold text-ink transition hover:brightness-110">
              See how it works <ArrowRight className="size-4" />
            </a>
            <a href={`/pay?plan=${leadEngine.id}`} className="mt-2.5 block text-center text-xs text-white/45 hover:text-white">
              Already confirmed? <span className="underline underline-offset-2">Pay now by UPI</span>
            </a>
          </div>
        </Card>
      </Reveal>

      <Reveal delay={0.12}>
        <Card className="bg-[#0b0f14]">
          <div className="flex items-center gap-2">
            <Building2 className="size-5 text-brand" />
            <h3 className="text-lg font-semibold text-white">{enterprise.name}</h3>
          </div>
          <p className="mt-1 text-sm text-white/55">{enterprise.for}</p>
          <p className="mt-6 font-display text-5xl font-extrabold text-white">Custom</p>
          <p className="mt-1 text-xs font-medium text-brand">Priced for your project · One-time</p>
          <ul className="mt-6 space-y-2.5 text-sm">
            {enterprise.features.map((f) => (
              <Feature key={f}>{f}</Feature>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <a href="/#enterprise" className="block rounded-full border border-line py-3 text-center text-sm font-semibold text-white transition hover:bg-white/5">
              Talk to us
            </a>
          </div>
        </Card>
      </Reveal>
    </div>
  )
}

/** Add-ons with their one-time prices */
export function ExtrasPanel() {
  return (
    <div className="rounded-2xl border border-line bg-panel p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
          <Plus className="size-5 text-brand" /> Add-ons
        </h3>
        <p className="text-sm text-white/50">One-time · add only what you need</p>
      </div>
      <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2.5 text-sm sm:grid-cols-2">
        {extras.map((e) => (
          <li key={e.id} className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-2.5">
            <span className="text-white/80">{e.name}</span>
            <span className={cn('shrink-0 font-semibold tabular-nums', priceOf(e) === featurePrice ? 'text-white' : 'text-brand')}>
              {inr(priceOf(e))}
              {e.unit && <span className="font-normal text-white/40"> /{e.unit}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Monthly plans after handover */
export function MonthlyPlans() {
  return (
    <div>
      <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
        <RefreshCw className="size-5 text-brand" /> Monthly plans <span className="text-sm font-normal text-white/50">· optional, after handover</span>
      </h3>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        {monthlyPlans.map((m) => (
          <div key={m.id} className={cn('flex flex-col rounded-2xl border p-6', m.id === 'growth' ? 'border-brand/40 bg-brand/[0.06]' : 'border-line bg-panel')}>
            <p className="font-semibold text-white">{m.name}</p>
            <p className="mt-0.5 text-sm text-white/55">{m.for}</p>
            <p className="mt-4 font-display text-3xl font-extrabold text-white tabular-nums">
              {m.from && <span className="mr-1 text-base font-semibold text-white/60">from</span>}
              {inr(m.price)}
              <span className="ml-1 text-base font-semibold text-white/50">/month</span>
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {m.features.map((f) => (
                <Feature key={f}>{f}</Feature>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export function PricingNote() {
  return (
    <div className="flex gap-3 rounded-2xl border border-amber-300/25 bg-amber-300/[0.06] p-4 text-sm text-white/75">
      <Info className="mt-0.5 size-4 shrink-0 text-amber-300" aria-hidden="true" />
      <p>
        <b className="text-white">Pay once for the setup.</b> {pricingNote.full} {pricingNote.meta} {pricingNote.social}
      </p>
    </div>
  )
}

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Pricing"
          title="Pay once. Own it."
          sub={`Everything to start for ${inr(plan.price)}, or the complete ${leadEngine.name} for ${inr(leadEngine.price)}. No monthly subscription required.`}
        />
        <div className="mt-12">
          <PackageCards />
        </div>
        <div className="mt-6">
          <ExtrasPanel />
        </div>
        <div className="mt-10">
          <MonthlyPlans />
        </div>
        <div className="mt-6">
          <PricingNote />
        </div>
        <p className="mt-6 text-center">
          <a href="/pricing" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
            See full pricing and FAQs <ArrowRight className="size-4" />
          </a>
        </p>
      </div>
    </section>
  )
}
