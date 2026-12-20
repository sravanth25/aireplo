import { aiAgentPrice, featurePrice, inr, leadEngine, monthlyPlans, plan } from '../brand'
import type { ContentPage, Hub } from './types'

const DATE = '2026-10-22'
// the package plus n extra features
const withExtras = (n: number) => inr(plan.price + n * featurePrice)
// the package plus the AI agent and n ₹499 extras
const withAi = (n: number) => inr(plan.price + aiAgentPrice + n * featurePrice)

export const industriesHub: Hub = {
  path: '/industries',
  kind: 'industry',
  name: 'Industries',
  title: 'WhatsApp Business API by Industry | Aireplo',
  description: 'How e-commerce brands, clinics, schools, coaching institutes and real estate teams use the WhatsApp Business API, with templates and the right Aireplo package.',
  eyebrow: 'Industries',
  h1: 'WhatsApp, set up for your industry',
  intro: 'Every business uses WhatsApp differently. These guides show what works in your industry, which message templates you need, and which one-time Aireplo package fits.',
}

export const industryPages: ContentPage[] = [
  {
    path: '/industries/ecommerce',
    kind: 'industry',
    name: 'E-commerce & D2C',
    title: 'WhatsApp Business API for E-commerce & D2C | Aireplo',
    description: 'Recover abandoned carts, confirm COD orders, send order updates and sell from a WhatsApp catalog. One-time setup with Shopify or WooCommerce integration.',
    eyebrow: 'E-commerce & D2C',
    h1: 'WhatsApp for e-commerce and D2C brands',
    intro: 'Your customers already shop and ask questions on WhatsApp. With the official WhatsApp Business API connected to your store, every order, cart and support question can be handled there, automatically.',
    published: DATE,
    updated: DATE,
    blocks: [
      { type: 'h2', text: 'What you can automate' },
      {
        type: 'ul',
        items: [
          '**Abandoned cart reminders** with a link straight back to checkout.',
          '**COD confirmation** before you ship, so fewer unconfirmed orders go out.',
          '**Order, shipping and delivery updates** sent the moment the status changes in your store.',
          '**Catalog and in-chat payments**, so customers can browse and pay without leaving WhatsApp.',
          '**An AI agent** that answers size, stock, delivery and return questions in Hindi or English, 24/7.',
          '**Broadcasts** for sales, new arrivals and festive offers to customers who opted in.',
        ],
      },
      { type: 'h2', text: 'Templates you will need' },
      {
        type: 'table',
        head: ['Template', 'Meta category', 'When it is sent'],
        rows: [
          ['Order confirmed', 'Utility', 'Right after checkout'],
          ['COD confirmation (Confirm / Cancel buttons)', 'Utility', 'Before dispatch'],
          ['Order shipped with tracking', 'Utility', 'When the courier picks it up'],
          ['Abandoned cart with discount code', 'Marketing', 'A few hours after the cart is left'],
          ['Festive sale or new arrivals', 'Marketing', 'Campaigns to opted-in customers'],
        ],
      },
      { type: 'p', text: 'You can copy ready-made versions from our free [WhatsApp message templates](/tools/whatsapp-message-templates) library.' },
      { type: 'h2', text: 'What it costs' },
      {
        type: 'ul',
        items: [
          `**Start with the ${plan.name} (${inr(plan.price)} one-time):** your own Meta app, team inbox and broadcasts.`,
          `**Most D2C brands add** an AI agent (${inr(aiAgentPrice)}), three chatbot flows and a Shopify or WooCommerce integration (${inr(featurePrice)} each): **${withAi(4)}** in total.`,
          `**Add catalog and in-chat payments or ads tracking** for ${inr(featurePrice)} each.`,
        ],
      },
    ],
    faqs: [
      ['Does Aireplo work with Shopify and WooCommerce?', `Yes. Each integration is an extra feature at ${inr(featurePrice)}. Order and cart events from your store then trigger WhatsApp messages automatically.`],
      ['Can customers pay inside WhatsApp?', `Yes, with the catalog and in-chat payments feature (${inr(featurePrice)} extra), using Razorpay.`],
      ['What does each WhatsApp message cost?', 'Meta charges per message. In India from 1 October 2026, a marketing message costs ₹0.8631 and a utility message such as an order update ₹0.115, plus GST, billed by Meta directly to you.'],
    ],
    related: ['/tools/whatsapp-message-templates', '/blog/whatsapp-business-api-pricing-india', '/compare/aisensy-alternative'],
    cta: { title: 'Sell more on WhatsApp', text: 'Tell us your store platform and order volume, and we will send a fixed one-time quote.', button: 'Get my e-commerce quote', href: '/#contact' },
  },
  {
    path: '/industries/healthcare',
    kind: 'industry',
    name: 'Clinics & healthcare',
    title: 'WhatsApp Business API for Clinics & Healthcare | Aireplo',
    description: 'Appointment booking and reminders, report-ready alerts and patient FAQs on WhatsApp for clinics, diagnostic centres and hospitals. One-time setup.',
    eyebrow: 'Clinics & healthcare',
    h1: 'WhatsApp for clinics, labs and hospitals',
    intro: 'Patients prefer a quick WhatsApp message to a phone call. The WhatsApp Business API lets your front desk handle bookings, reminders and common questions from one shared inbox, with an AI agent covering after-hours queries.',
    published: DATE,
    updated: DATE,
    blocks: [
      { type: 'h2', text: 'What you can automate' },
      {
        type: 'ul',
        items: [
          '**Appointment booking** through a simple chatbot flow: doctor, date and time slot.',
          '**Reminders** the day before, with Confirm and Reschedule buttons, so fewer patients miss visits.',
          '**Report-ready alerts** telling patients when to collect or download their reports.',
          '**Clinic FAQs** answered by an AI agent: timings, fees, location, parking, insurance accepted.',
          '**A shared inbox** so reception staff can see and answer every chat, and hand over to a doctor’s team.',
        ],
      },
      {
        type: 'callout',
        title: 'Handle health data carefully',
        text: 'Only message patients who have agreed to hear from you, keep medical details out of marketing messages, and send clinical information only with the patient’s consent. India’s DPDP Act, 2023 applies to patient data, and Aireplo processes it only on your instructions.',
      },
      { type: 'h2', text: 'Templates you will need' },
      {
        type: 'table',
        head: ['Template', 'Meta category', 'When it is sent'],
        rows: [
          ['Appointment confirmed', 'Utility', 'After booking'],
          ['Appointment reminder (Confirm / Reschedule)', 'Utility', 'The day before'],
          ['Report ready', 'Utility', 'When results are available'],
          ['Health camp or new service', 'Marketing', 'To patients who opted in'],
        ],
      },
      { type: 'h2', text: 'What it costs' },
      {
        type: 'ul',
        items: [
          `**The ${plan.name} (${inr(plan.price)} one-time)** for a single clinic that mainly needs a shared inbox and reminders.`,
          `**Add an AI agent (${inr(aiAgentPrice)}) and a booking flow (${inr(featurePrice)})** for after-hours questions: **${withAi(1)}** in total.`,
          '**Enterprise** for hospital groups with several branches, numbers and systems to connect.',
        ],
      },
    ],
    faqs: [
      ['Can the AI agent give medical advice?', 'No. Set it up to answer practical questions such as timings, fees and directions, and to hand anything medical to your staff.'],
      ['Can we connect our appointment software?', 'Usually yes, through an integration. Tell us which system you use and we will confirm in your quote.'],
    ],
    related: ['/blog/whatsapp-business-api-setup-india', '/tools/whatsapp-message-templates', '/compare/wati-alternative'],
    cta: { title: 'Fewer missed appointments', text: 'Share your clinic size and booking system, and we will send a one-time quote.', button: 'Get my clinic quote', href: '/#contact' },
  },
  {
    path: '/industries/education',
    kind: 'industry',
    name: 'Education & coaching',
    title: 'WhatsApp Business API for Schools & Coaching | Aireplo',
    description: 'Answer admission enquiries 24/7, send fee reminders, class updates and results to parents and students on WhatsApp. One-time setup for schools and institutes.',
    eyebrow: 'Education & coaching',
    h1: 'WhatsApp for schools, colleges and coaching institutes',
    intro: 'Admission enquiries arrive at all hours and parents expect quick answers. With the WhatsApp Business API, an AI agent answers course and fee questions instantly, and your team follows up from one shared inbox.',
    published: DATE,
    updated: DATE,
    blocks: [
      { type: 'h2', text: 'What you can automate' },
      {
        type: 'ul',
        items: [
          '**Admission enquiries** from ads and your website, answered 24/7 by an AI agent in Hindi or English.',
          '**Counsellor follow-up** with every lead visible in a shared inbox.',
          '**Fee reminders** with a payment link before the due date.',
          '**Class, exam and holiday updates** to parents and students who opted in.',
          '**Webinar and demo-class invites**, with reminders before they start.',
        ],
      },
      { type: 'h2', text: 'Templates you will need' },
      {
        type: 'table',
        head: ['Template', 'Meta category', 'When it is sent'],
        rows: [
          ['Admission enquiry follow-up', 'Utility', 'After a form or ad enquiry'],
          ['Fee payment reminder', 'Utility', 'Before the due date'],
          ['Demo class or webinar invite', 'Marketing', 'To interested leads'],
          ['Login OTP for the student portal', 'Authentication', 'When a student signs in'],
        ],
      },
      { type: 'h2', text: 'What it costs' },
      {
        type: 'ul',
        items: [
          `**Most institutes** take the ${plan.name} and add an AI agent for enquiries (${inr(aiAgentPrice)}), two chatbot flows and a Google Sheets or CRM integration (${inr(featurePrice)} each): **${withAi(3)}** in total.`,
          `**Running Click-to-WhatsApp ads for admissions?** Add ads tracking for ${inr(featurePrice)}.`,
        ],
      },
    ],
    faqs: [
      ['Can we track which ad brought each admission enquiry?', `Yes. Click-to-WhatsApp ads tracking is an extra feature at ${inr(featurePrice)}.`],
      ['Can parents and students both get messages?', 'Yes, as long as each person has agreed to receive WhatsApp messages from you.'],
    ],
    related: ['/blog/whatsapp-business-app-vs-api', '/tools/whatsapp-link-generator', '/compare/interakt-alternative'],
    cta: { title: 'Answer every enquiry', text: 'Tell us your courses and enquiry volume, and we will send a one-time quote.', button: 'Get my institute quote', href: '/#contact' },
  },
  {
    path: '/industries/real-estate',
    kind: 'industry',
    name: 'Real estate',
    title: 'WhatsApp Business API for Real Estate | Aireplo',
    description: 'Capture property leads from Click-to-WhatsApp ads, qualify them with an AI agent, share brochures and book site visits on WhatsApp. One-time setup.',
    eyebrow: 'Real estate',
    h1: 'WhatsApp for builders, brokers and real estate teams',
    intro: 'Property buyers want brochures, prices and site-visit slots fast. The WhatsApp Business API turns ad clicks into conversations, qualifies leads automatically and routes serious buyers to your sales team.',
    published: DATE,
    updated: DATE,
    blocks: [
      { type: 'h2', text: 'What you can automate' },
      {
        type: 'ul',
        items: [
          '**Click-to-WhatsApp ads** that open a chat instead of a form, with every lead tracked to its ad.',
          '**Lead qualification** by an AI agent: budget, location, configuration and timeline.',
          '**Brochures, floor plans and price sheets** sent instantly in the chat.',
          '**Site-visit booking and reminders**, with directions on the day.',
          '**A shared inbox** with chats assigned to sales executives, plus a CRM integration.',
        ],
      },
      { type: 'h2', text: 'Templates you will need' },
      {
        type: 'table',
        head: ['Template', 'Meta category', 'When it is sent'],
        rows: [
          ['Site visit confirmed', 'Utility', 'After booking'],
          ['Site visit reminder with location', 'Utility', 'The day before'],
          ['New project launch', 'Marketing', 'To leads who opted in'],
          ['Price or offer update', 'Marketing', 'Campaigns'],
        ],
      },
      { type: 'h2', text: 'What it costs' },
      {
        type: 'ul',
        items: [
          `**Most real estate teams choose the [${leadEngine.name}](${leadEngine.path}) (${inr(leadEngine.price)} one-time):** AI lead qualification, lead forms connected to WhatsApp, site-visit booking and automatic follow-ups, ready to go.`,
          `**Smaller brokers** can start with the ${plan.name} (${inr(plan.price)}) and add ads tracking, integrations and flows at ${inr(featurePrice)} each, for example **${withExtras(5)}** with five extras.`,
          '**Enterprise** for developers with several projects, sales teams and an existing CRM to connect.',
        ],
      },
    ],
    faqs: [
      ['Can leads go straight into our CRM?', `Yes. Each integration (for example your CRM, Google Sheets or website forms) is ${inr(featurePrice)}.`],
      ['Can each sales executive have their own login?', 'Yes. Every package includes unlimited team members, and chats can be assigned to each executive.'],
    ],
    related: ['/blog/whatsapp-business-api-setup-india', '/tools/whatsapp-link-generator', '/compare/wati-alternative'],
    cta: { title: 'Turn ad clicks into site visits', text: 'Share your projects and lead volume, and we will send a one-time quote.', button: 'Get my real estate quote', href: '/#contact' },
  },
  {
    path: leadEngine.path,
    kind: 'industry',
    name: 'Real Estate Lead Engine',
    title: 'WhatsApp Automation for Real Estate: Lead Engine | Aireplo',
    description: `Reply to every real estate lead in 5 seconds on WhatsApp, 24/7. AI qualifies budget & BHK, books site visits and follows up. ${inr(leadEngine.price)} one-time.`,
    eyebrow: 'Real estate · Lead Engine',
    h1: 'The WhatsApp Lead Engine for real estate builders and brokers',
    intro: `Your Meta and Google ads bring leads at all hours, and most go cold before anyone calls. The **${leadEngine.name}** replies to every lead on WhatsApp within seconds, qualifies them, books site visits and follows up, so your sales team only talks to serious buyers. **${inr(leadEngine.price)} one-time, no monthly subscription.**`,
    published: '2026-12-20',
    updated: '2026-12-20',
    blocks: [
      { type: 'h2', text: 'The problem: leads go cold before you call' },
      {
        type: 'ul',
        items: [
          '**Leads arrive at night and on weekends.** A buyer who fills your form at 1 AM has usually enquired with other projects by the time your team calls the next morning.',
          '**Sales teams can’t track every lead.** Leads sit in spreadsheets, on personal phones and in Meta’s lead centre, and follow-ups get missed.',
          '**Junk leads waste the day.** Wrong numbers, no budget and “just checking” enquiries take as much calling time as real buyers.',
          '**Leads leave with your staff.** When chats live on an agent’s personal WhatsApp, they go with the agent.',
        ],
      },
      { type: 'h2', text: 'How the Lead Engine works' },
      {
        type: 'ol',
        items: [
          '**A buyer fills your Meta or Google lead form**, or messages your WhatsApp number from an ad.',
          '**Within seconds, the AI agent replies on WhatsApp** from your official business number and sends the brochure, floor plans and location.',
          '**It qualifies the lead** with quick-reply buttons: 2BHK or 3BHK, budget, preferred location and when they plan to buy.',
          '**It offers site-visit slots** and books one, then sends reminders the day before and on the morning of the visit.',
          '**Your team sees a tagged lead** in the shared inbox (hot, warm or cold) with every answer, assigned to the right executive.',
          '**Automatic follow-ups go out on day 1, 3 and 7** using Meta-approved templates, so no lead is forgotten.',
        ],
      },
      { type: 'h2', text: 'What’s included' },
      { type: 'ul', items: leadEngine.features.map((f) => f) },
      {
        type: 'table',
        head: ['', 'Calling leads manually', 'With the Lead Engine'],
        rows: [
          ['First response', 'Next working day', 'Within seconds, 24/7'],
          ['Qualification', 'A call per lead', 'Automatic: budget, BHK, location, timeline'],
          ['Site visits', 'Booked over calls', 'Booked on WhatsApp with reminders'],
          ['Follow-ups', 'When someone remembers', 'Day 1, 3 and 7, automatically'],
          ['Lead ownership', 'On agents’ personal phones', 'On your company number and inbox'],
        ],
      },
      { type: 'h2', text: 'Pricing' },
      {
        type: 'p',
        text: `**${inr(leadEngine.price)} one-time** for the complete setup, including your own Meta app, official WhatsApp number, AI agent and 3 months of priority support. After that, a monthly plan from ${inr(monthlyPlans[0].price)}/month keeps it running and up to date. WhatsApp message charges are billed by Meta directly to your own account. See [all pricing](/pricing).`,
      },
      {
        type: 'callout',
        title: 'Smaller teams',
        text: `Individual brokers can start with the ${plan.name} at ${inr(plan.price)} and add the AI agent for ${inr(aiAgentPrice)}. The Lead Engine adds lead-form connection, site-visit booking and automatic follow-ups built for real estate.`,
      },
    ],
    faqs: [
      ['Does it work with my Meta lead ads?', 'Yes. Leads from your Meta (Facebook and Instagram) lead forms are sent to WhatsApp automatically, so every lead gets a reply within seconds. Add a consent line to your form so buyers agree to be contacted on WhatsApp.'],
      ['Can it reply in Telugu and Hindi?', 'Yes. The AI agent replies in the language the buyer uses, including English, Hindi, Telugu and Hinglish.'],
      ['Will it share wrong prices?', 'It only uses the project details, prices and offers you give it. When it doesn’t know something, it says your team will confirm and passes the lead on.'],
      ['How long does setup take?', 'Most setups are live within 5 to 7 working days, depending on Meta’s business verification.'],
      ['Is there a monthly fee?', `No subscription is required. The setup is ${inr(leadEngine.price)} one-time. Monthly plans from ${inr(monthlyPlans[0].price)} are optional for hosting, updates and support.`],
    ],
    sources: [],
    related: ['/industries/real-estate', '/blog/whatsapp-ai-agent-for-business', '/pricing'],
    cta: { title: 'See the Lead Engine on your own project', text: 'Get a free 15-minute demo: we’ll show a lead being qualified and a site visit booked on WhatsApp.', button: 'Book a free demo', href: '/#contact' },
  },
]
