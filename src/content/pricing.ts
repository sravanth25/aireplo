// Pricing FAQs: shown on /pricing and used for its FAQ structured data and markdown copy.
import { aiAgentPrice, enterprise, featurePrice, inr, leadEngine, monthlyPlans, partner, plan } from '../brand'

const care = monthlyPlans[0]
const growth = monthlyPlans[1]
const managed = monthlyPlans[2]

export const pricingFaqs: [string, string][] = [
  ['How much does the WhatsApp Business API cost in India?', `With Aireplo, the full setup is ${inr(plan.price)} one-time: your own Meta app, number connection, branded team inbox, broadcasts and templates. WhatsApp message charges are billed by Meta directly to your account at Meta’s rates, with no markup from us.`],
  ['Is there a monthly subscription?', `No subscription is required. You pay once for the setup and own everything. If you want us to look after it, monthly plans are optional: ${care.name} ${inr(care.price)}/month, ${growth.name} ${inr(growth.price)}/month and ${managed.name} from ${inr(managed.price)}/month. You can cancel before the next billing date.`],
  ['How much does the WhatsApp AI agent cost?', `The AI agent is ${inr(aiAgentPrice)} one-time. It replies 24/7 in Hindi, English and Telugu using your prices, FAQs and offers, and hands over to your team when needed. It is included in the ${leadEngine.name}.`],
  [`What is the ${leadEngine.name}?`, `A complete WhatsApp lead system for builders, developers and brokers at ${inr(leadEngine.price)} one-time. Every Meta or website lead gets a WhatsApp reply in 5 seconds, the AI qualifies budget, BHK and location, books site visits, sends reminders and follows up on day 1, 3 and 7. It includes the full ${plan.name} and 3 months of priority support.`],
  ['What do the other extra features cost?', `Each other extra feature, such as an extra chatbot flow, an integration with Shopify, Google Sheets or your CRM, catalog and in-chat payments, or ads tracking, is ${inr(featurePrice)} one-time.`],
  ['What is included in the monthly plans?', `${care.name} (${inr(care.price)}/month): ${care.features.join(', ').toLowerCase()}. ${growth.name} (${inr(growth.price)}/month): ${growth.features.join(', ').toLowerCase()}. ${managed.name} (from ${inr(managed.price)}/month): ${managed.features.join(', ').toLowerCase()}.`],
  ['Do you charge GST?', 'No GST is added to our prices. Meta may add tax to its own WhatsApp message charges, which it bills to you directly.'],
  ['Can agencies resell Aireplo?', `Yes. Agencies pay ${inr(partner.perClientSetup)} one-time per client with no monthly partner fee, set their own price and keep the profit. See the partner program.`],
  [`How is ${enterprise.name} priced?`, `${enterprise.name} projects (multiple brands, numbers and teams, your own cloud, custom integrations) are quoted one-time based on scope. Talk to us for a quote.`],
  ['How do I pay?', 'By UPI on our pay page (Google Pay, PhonePe, Paytm or any UPI app), or by bank transfer for larger amounts. We confirm the scope with you on WhatsApp before you pay.'],
]
