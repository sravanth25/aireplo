import { useState } from 'react'
import { Plus } from 'lucide-react'
import { brand } from '@/brand'
import { SectionHeading } from '@/components/ui/section'
import { cn } from '@/lib/utils'

export const faqs: [string, string][] = [
  ['Is this the official WhatsApp Business API?', 'Yes. Your number is connected through Meta’s official Cloud API, so you get the green-tick eligibility, high sending limits and no risk of bans from unofficial tools.'],
  ['What does “white-label” mean here?', `Your dashboard shows your logo, colors and domain. Your clients never see the ${brand.name} name. Agencies can resell it at their own price.`],
  ['How do Meta message charges work?', 'Meta bills you directly on your own WhatsApp Business account, at Meta’s own rates. We never add a markup, because the account is yours.'],
  ['Can I post to Facebook, Instagram and LinkedIn from Aireplo?', 'Yes, it’s included in the package. Connect your accounts once, then publish a post to all of them together or tailor it for each one, and post now or schedule it.'],
  ['How do the AI Meta ads and AI images work?', 'Give the AI a topic or your own content: it writes the ads, picks the audience, sets up the campaign and keeps optimising it, and you approve before anything goes live. Ad spend is paid to Meta directly from your own ad account. AI images and videos use AI credits, bought separately, or you can upload your own images and videos for free.'],
  ['Can I ask for a feature that isn’t listed?', 'Yes. Share your requirements and we’ll quote custom modules, integrations or flows built specifically for your business.'],
  ['How long does setup take?', 'Most brands are live within 5 working days. Meta’s business verification can sometimes take longer; we handle the follow-up with Meta for you.'],
  ['Is there a monthly fee?', 'No subscription is required. You pay a one-time project fee and own everything. If you want us to look after it, monthly plans are optional: Care ₹999, Growth ₹2,999 or Managed from ₹7,999 a month.'],
  ['Who owns the Meta app and the data?', 'You do. Your Meta app, WhatsApp number, contacts and chats are registered to your business. If you ever stop working with us, you keep all of it.'],
]

export function Faq({ items = faqs, title = 'Questions, answered' }: { items?: [string, string][]; title?: string }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow="FAQ" title={title} />
        <div className="mt-12 divide-y divide-line rounded-2xl border border-line bg-panel">
          {items.map(([q, a], i) => (
            <div key={q}>
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 p-5 text-left font-medium text-white">
                {q}
                <Plus className={cn('size-4 shrink-0 text-brand transition-transform', open === i && 'rotate-45')} />
              </button>
              <div className={cn('grid transition-all duration-300', open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                <p className="overflow-hidden px-5 text-sm leading-relaxed text-white/60"><span className="block pb-5">{a}</span></p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
