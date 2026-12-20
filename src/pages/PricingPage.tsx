import { ArrowRight, IndianRupee, MessageCircle } from 'lucide-react'
import { aiAgentPrice, brand, inr, leadEngine, monthlyPlans, partner, plan } from '@/brand'
import { pricingFaqs } from '@/content/pricing'
import { waLink } from '@/lib/whatsapp'
import { Spotlight } from '@/components/ui/spotlight'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { ExtrasPanel, MonthlyPlans, PackageCards, PricingNote } from '@/sections/Pricing'
import { Estimator } from '@/sections/Estimator'
import { Faq } from '@/sections/Faq'

// examples of what people usually pay, all one-time
const examples: [string, string, number][] = [
  ['Clinic or salon', `${plan.name} only`, plan.price],
  ['D2C brand or institute', `${plan.name} + AI agent`, plan.price + aiAgentPrice],
  ['Builder or real estate developer', leadEngine.name, leadEngine.price],
]

export function PricingPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-28 pb-12 sm:pt-36">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-white/45">
            <a href="/" className="hover:text-white">Home</a> <span aria-hidden="true">›</span> <span aria-current="page" className="text-white/70">Pricing</span>
          </nav>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3.5 py-1.5 text-xs font-medium text-brand">
            <IndianRupee className="size-3.5" aria-hidden="true" /> Pricing in India, no GST added
          </p>
          <h1 className="font-display mt-5 text-[2.2rem] leading-[1.06] font-extrabold text-balance text-white sm:text-5xl">WhatsApp Business API pricing: pay once, own it</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/65 sm:text-lg">
            The full WhatsApp Business API setup is {inr(plan.price)} one-time. Add an AI agent for {inr(aiAgentPrice)}, or get the complete {leadEngine.name} for {inr(leadEngine.price)}. Monthly plans are optional, from {inr(monthlyPlans[0].price)}/month.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ShimmerButton href={waLink(`Hi ${brand.name}! I'd like a quote.`)}>
              <MessageCircle className="size-4" /> Get a quote on WhatsApp
            </ShimmerButton>
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
          <h2 className="sr-only">Packages</h2>
          <PackageCards />
          <ExtrasPanel />
          <div className="pt-4">
            <MonthlyPlans />
          </div>
          <PricingNote />
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">What businesses usually pay</h2>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="bg-white/[0.04] text-white">
                <tr>
                  <th scope="col" className="p-3.5 font-semibold">Business</th>
                  <th scope="col" className="p-3.5 font-semibold">Usual choice</th>
                  <th scope="col" className="p-3.5 font-semibold">One-time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-white/70">
                {examples.map(([who, what, price]) => (
                  <tr key={who}>
                    <td className="p-3.5">{who}</td>
                    <td className="p-3.5">{what}</td>
                    <td className="p-3.5 font-semibold text-white tabular-nums">{inr(price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-white/55">
            Comparing with a subscription? See <a href="/compare/wati-alternative" className="text-brand hover:underline">Aireplo vs Wati</a>, <a href="/compare/aisensy-alternative" className="text-brand hover:underline">vs AiSensy</a> and <a href="/compare/interakt-alternative" className="text-brand hover:underline">vs Interakt</a>.
            Agencies can resell for {inr(partner.perClientSetup)} per client: <a href="/partners" className="text-brand hover:underline">partner program</a>.
          </p>
          <a href={leadEngine.path} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
            How the {leadEngine.name} works <ArrowRight className="size-4" />
          </a>
        </div>
      </section>

      <Estimator />
      <Faq items={pricingFaqs} title="Pricing questions" />
    </>
  )
}
