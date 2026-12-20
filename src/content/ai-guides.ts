// Blog posts based on what India is searching for (Google Trends, Dec 2026: "ai video", "ai photo",
// "ai prompt", "ai agent", "meta ai"), each written for business owners and tied back to Aireplo.
// See research/google-trends/README.md for how new trends become posts.
import { aiAgentPrice, inr, leadEngine, plan } from '../brand'
import type { ContentPage } from './types'

const DATE = '2026-12-13'

const META_ADS_GUIDE = { label: 'Meta Ads Guide: ad formats and specifications', url: 'https://www.facebook.com/business/ads-guide' }
const META_AD_STANDARDS = { label: 'Meta Advertising Standards', url: 'https://transparency.meta.com/policies/ad-standards/' }
const WA_POLICY = { label: 'WhatsApp Business Messaging Policy', url: 'https://business.whatsapp.com/policy' }

const studioCta = {
  title: 'Create, post and advertise from one dashboard',
  text: `Aireplo's AI studio, social media hub and AI-run Meta ads are included in the ${inr(plan.price)} one-time package. AI credits are bought separately; your own uploads are free.`,
  button: 'See the social media suite',
  href: '/#social',
}

export const aiGuidePages: ContentPage[] = [
  // ---------------------------------------------------------------- AI video
  {
    path: '/blog/ai-video-ads-for-business',
    kind: 'guide',
    name: 'AI video ads for business',
    title: 'AI Video Ads for Business: A Practical Guide (India)',
    description: 'How Indian businesses can make AI video ads for Instagram and Facebook: the workflow, prompts, voiceover, text, Meta specs and the mistakes to avoid.',
    eyebrow: 'AI marketing · Video',
    h1: 'AI video ads for business: a practical guide for Indian businesses',
    intro: '“AI video” is one of the most searched AI topics in India right now. For a shop, clinic or builder, the useful question isn’t which tool is coolest. It’s **how to turn AI video into an ad that brings enquiries**. We made our own Meta ads this way, so here is the exact workflow, including the mistakes we made.',
    published: DATE,
    updated: DATE,
    blocks: [
      { type: 'h2', text: 'Why AI video suits small business ads' },
      {
        type: 'p',
        text: 'A professional shoot needs actors, a location and an editor. With AI video tools you can create a believable 25-second ad from written descriptions in an afternoon, then **make three versions with different openings** and let your ads show you which one works. That testing is where most of the results come from.',
      },
      { type: 'h2', text: 'The 5-step workflow we use' },
      {
        type: 'ol',
        items: [
          '**Write the script first.** Decide the first 3 seconds (the hook), the problem, your solution, the offer and the call to action. A 20–30 second ad usually needs 5–6 shots of 3–6 seconds each.',
          '**Generate each shot separately** in an AI video tool (people in India are searching for tools such as Google’s Flow, Kling, Higgsfield, Hailuo and PixVerse). One prompt per shot works better than one long prompt for the whole ad.',
          '**Keep text out of the AI video.** Ask for phone and laptop screens with a plain glow. AI video tools still write words badly, so add every word yourself later.',
          '**Record the voiceover separately** with an AI voice tool. Choose an Indian English, Hindi or Hinglish voice that fits your customers, and keep it under the length of your video.',
          '**Add text, captions and your logo in an editor,** then export as a vertical 9:16 MP4 at 1080×1920.',
        ],
      },
      { type: 'h2', text: 'A prompt template that keeps shots consistent' },
      {
        type: 'p',
        text: 'The biggest problem with AI video ads is the same person looking different in every shot. Fix it by writing one **style line** and one **character description**, and pasting both into every shot’s prompt.',
      },
      {
        type: 'table',
        head: ['Part of the prompt', 'Example'],
        rows: [
          ['Style (same in every shot)', 'Cinematic vertical 9:16 video, 35mm lens, shallow depth of field, warm natural light, modern Indian setting, premium commercial look'],
          ['Character (same in every shot)', 'Priya, a 30-year-old Indian woman who owns a small boutique, shoulder-length wavy hair, mustard-yellow kurta'],
          ['Action (changes per shot)', 'She packs a folded blue kurta into a kraft-paper parcel at her shop counter and smiles'],
          ['Camera (changes per shot)', 'Slow slide from left to right, medium shot'],
          ['Things to avoid', 'Text, letters, numbers, logos, watermark, readable phone screen, extra fingers, warped faces'],
        ],
        caption: 'If the tool accepts a reference image, generate the first shot, then use a frame from it as the reference for the rest.',
      },
      { type: 'h2', text: 'Mistakes we made, and how to avoid them' },
      {
        type: 'ul',
        items: [
          '**A colour code became a sign on the wall.** We wrote our brand colour as a hex code in the prompt, and the tool painted “#22C55E” on a shop sign. Describe colours in words (“emerald green”) instead.',
          '**The tool’s watermark sat in a corner.** Plan a small logo badge or sticker that covers that spot for the whole video.',
          '**Phone screens came out as gibberish.** Ask for a glowing screen with no content, and add the chat or app screen as an overlay.',
          '**The voice was too quiet next to other Reels.** Raise it to a standard loudness for social media (around −14 LUFS) before exporting.',
          '**Faces changed between shots.** Re-use the exact character description, or a reference frame, in every prompt.',
        ],
      },
      { type: 'h2', text: 'Specs that matter for Instagram and Facebook ads' },
      {
        type: 'table',
        head: ['Setting', 'What to use'],
        rows: [
          ['Shape and size', 'Vertical 9:16, 1080×1920 pixels'],
          ['Length', '15–30 seconds works well for Reels and Stories ads'],
          ['Safe zones', 'Keep important text out of the top and bottom of the frame, where Instagram shows buttons and captions'],
          ['Sound', 'Many people watch with the sound off, so put the key message in on-screen text too'],
          ['File', 'MP4 (H.264 video, AAC audio)'],
        ],
        caption: 'Check Meta’s Ads Guide for the latest exact specifications for each placement.',
      },
      { type: 'h2', text: 'The first 3 seconds matter more than the visuals' },
      {
        type: 'p',
        text: 'People decide in the first moments whether to keep watching. Open with a problem your customer recognises, not your logo. Examples that work for Indian businesses:',
      },
      {
        type: 'ul',
        items: [
          '“This shop made a sale at 2 AM… while the owner slept.”',
          '“A buyer filled your form at 1 AM. Your team called at 11 AM.”',
          '“Raat 1 baje lead aaya… subah tak buyer gaya.” (A lead came in at 1 AM, and by morning the buyer was gone.)',
        ],
      },
      { type: 'h2', text: 'What it costs' },
      {
        type: 'p',
        text: 'AI video and voice tools usually charge per generation or through credits. Not every shot comes out right first time, so plan for a few attempts per shot. Even then, a full ad usually costs far less than a shoot, and you can make new versions whenever an ad gets tired.',
      },
      {
        type: 'callout',
        title: 'Make and run it in one place',
        text: `In Aireplo, the AI studio creates images and short videos from a prompt (using AI credits), or you upload your own for free. The AI then writes the ad, picks the audience and runs it as a Meta ad after you approve. It’s all included in the ${inr(plan.price)} package. [See how it works](/#social).`,
      },
    ],
    faqs: [
      ['Can I use AI-generated videos in Meta ads?', 'Yes, as long as the ad follows Meta’s Advertising Standards: no misleading claims, no fake results, and nothing that copies another brand. Show your real product and real offer.'],
      ['Do I have to say an ad was made with AI?', 'For ads about social issues, elections or politics, Meta requires you to disclose digitally created or altered media. For regular business ads, keep the ad honest about your product, offer and results.'],
      ['How long should an AI video ad be?', 'Usually 15–30 seconds for Reels and Stories, with the main message in the first 3 seconds and repeated as on-screen text.'],
      ['Are free AI video generators good enough for ads?', 'They’re fine for testing ideas. For ads, watch for watermarks, low resolution and usage limits in free plans, and check you’re allowed to use the video commercially.'],
    ],
    sources: [META_ADS_GUIDE, META_AD_STANDARDS],
    related: ['/blog/ai-product-photos-posters', '/blog/ai-prompts-for-social-media-posts', '/blog/whatsapp-ai-agent-for-business'],
    cta: studioCta,
  },

  // ---------------------------------------------------------------- AI photos
  {
    path: '/blog/ai-product-photos-posters',
    kind: 'guide',
    name: 'AI product photos & posters',
    title: 'AI Product Photos & Festive Posters for Small Business',
    description: 'Create product photos, festive posters and social media creatives for your shop with AI: prompts that work, what to avoid, and the right sizes to use.',
    eyebrow: 'AI marketing · Images',
    h1: 'AI product photos and festive posters for small businesses',
    intro: '“AI photo” and “AI photo editor” are among the most searched AI topics in India. For a business, AI images are most useful for three things: **product photos, festive and offer posters, and fresh creatives for social media and ads**. Here is how to get good results without misleading your customers.',
    published: DATE,
    updated: DATE,
    blocks: [
      { type: 'h2', text: 'Three ways businesses use AI images' },
      {
        type: 'ol',
        items: [
          '**Improve your real product photo.** Take a clear photo on a plain background, then let AI replace the background with a lifestyle scene (a marble counter, a festive table, a living room). The product stays real; only the setting changes.',
          '**Create posters and offer creatives from a prompt.** Diwali, Sankranti, Eid, Christmas, wedding season, clearance sales: describe the mood and colours and generate a few options.',
          '**Make variations for ads.** Ads get tired quickly. AI lets you make five versions of the same offer in different styles and test which one gets more enquiries.',
        ],
      },
      { type: 'h2', text: 'Prompts that work' },
      {
        type: 'table',
        head: ['What you need', 'Prompt to start from'],
        rows: [
          ['Festive poster', 'Festive poster background for a saree shop, gold and maroon, diyas and marigold flowers, elegant, empty space at the top for text, no text'],
          ['Product on a lifestyle scene', 'Place this handbag on a white marble table near a window with soft morning light, minimal, premium, realistic shadows'],
          ['Offer banner', 'Bright summer sale background for a shoe store, coral and yellow, playful shapes, large empty space in the centre, no text'],
          ['Restaurant special', 'Top-down photo of a Hyderabadi biryani in a copper handi on a dark wooden table, steam, warm light, appetising'],
          ['Clinic or salon post', 'Clean, calm treatment room with plants and soft daylight, welcoming, modern Indian clinic, no people, no text'],
        ],
        caption: 'Notice “no text” and “empty space”: add your words yourself so spellings and prices are always right.',
      },
      { type: 'h2', text: 'Four rules to follow' },
      {
        type: 'ul',
        items: [
          '**Never change the product itself.** If the photo shows a different colour, size or design from what you sell, customers will be disappointed and it can break ad rules on misleading content.',
          '**Add text yourself.** AI image tools often misspell words and invent numbers. Put your offer, price and phone number in with a design tool.',
          '**Keep your brand consistent.** Use the same 2–3 brand colours, one font and your logo in the same corner, so people recognise your posts.',
          '**Check usage rights.** Use tools whose terms allow commercial use, and don’t copy other brands’ logos, characters or celebrity faces.',
        ],
      },
      { type: 'h2', text: 'Image sizes for each platform' },
      {
        type: 'table',
        head: ['Where', 'Size (pixels)', 'Shape'],
        rows: [
          ['Instagram and Facebook feed post', '1080×1350', '4:5 portrait'],
          ['Square post or WhatsApp catalog image', '1080×1080', '1:1'],
          ['Stories, Reels cover and Status', '1080×1920', '9:16'],
          ['LinkedIn post', '1200×1200 or 1200×627', 'Square or landscape'],
        ],
        caption: 'Portrait 4:5 takes up more of the screen in the feed than square images.',
      },
      {
        type: 'callout',
        title: 'From poster to post to ad, in one place',
        text: `Aireplo’s AI studio creates images from a prompt (using AI credits) or takes your own uploads for free. Post them to Facebook, Instagram and LinkedIn together, or turn them into a Meta ad that the AI sets up after you approve. Included in the ${inr(plan.price)} package.`,
      },
    ],
    faqs: [
      ['Can I use AI photos in my product listings?', 'Use AI for backgrounds and scenes around your real product. The product itself should be a real photo, so customers receive exactly what they saw.'],
      ['Why does AI keep writing wrong spellings on posters?', 'Image models still struggle with letters. Ask for “no text” and “empty space”, then add your text with a design tool.'],
      ['Which size should I use for Instagram posts?', '1080×1350 (4:5) for feed posts and 1080×1920 (9:16) for Stories and Reels covers.'],
    ],
    sources: [META_ADS_GUIDE, META_AD_STANDARDS],
    related: ['/blog/ai-video-ads-for-business', '/blog/ai-prompts-for-social-media-posts', '/industries/ecommerce'],
    cta: studioCta,
  },
  // ---------------------------------------------------------------- WhatsApp AI agent
  {
    path: '/blog/whatsapp-ai-agent-for-business',
    kind: 'guide',
    name: 'WhatsApp AI agent for business',
    title: 'WhatsApp AI Agent for Business: How It Works (2026)',
    description: 'What a WhatsApp AI agent is, what it can and can’t do, how it answers customers 24/7 in Hindi, English and Telugu, hands over to your team, and what it costs.',
    eyebrow: 'Guide · AI agent',
    h1: 'WhatsApp AI agent for business: how it works and what it costs',
    intro: 'People across India are searching for “AI agent” and “AI chat”. For a business, the most useful AI agent is the one that **answers your customers on WhatsApp**, day and night, in their language. Here is what it does, where its limits are, and how to set one up properly.',
    published: DATE,
    updated: DATE,
    blocks: [
      { type: 'h2', text: 'AI agent vs chatbot' },
      {
        type: 'table',
        head: ['', 'Rule-based chatbot', 'AI agent'],
        rows: [
          ['How it works', 'Fixed menus and buttons you design', 'Understands free-text questions and replies in its own words'],
          ['Good at', 'Simple journeys: order status, booking slots, main menu', 'Open questions: “Is the 3BHK east facing?”, “Size 9 milega?”'],
          ['Languages', 'Only the ones you write', 'Replies in the customer’s language, including Hindi, Hinglish and Telugu'],
          ['Setup', 'Draw every path', 'Give it your facts: prices, catalogue, FAQs, policies'],
        ],
        caption: 'Most businesses use both: buttons for common journeys, and the AI agent for everything else.',
      },
      { type: 'h2', text: 'What a WhatsApp AI agent can do' },
      {
        type: 'ul',
        items: [
          '**Answer questions 24/7**: prices, stock, timings, location, delivery, fees.',
          '**Qualify leads**: ask budget, requirement and timeline, then tag the lead hot, warm or cold.',
          '**Send the right material**: brochure, price list, catalogue items or a payment link.',
          '**Book appointments and site visits**, and send reminders.',
          '**Hand over to a person** when the customer asks, or when the question is outside what it knows.',
        ],
      },
      { type: 'h2', text: 'A real example: the 1 AM property lead' },
      {
        type: 'p',
        text: 'A buyer fills a builder’s Meta lead form at 1:07 AM. Within seconds, the AI agent messages them on WhatsApp, shares the brochure, asks “2BHK or 3BHK?” and their budget, and offers site-visit slots. By morning the sales team sees a **qualified lead with a booked visit**, instead of a phone number to cold call 9 hours later. Read more in our [real estate page](/industries/real-estate).',
      },
      { type: 'h2', text: 'What it should not do' },
      {
        type: 'ul',
        items: [
          '**Make up prices or promises.** Give it your real facts and tell it to say “let me check with the team” when it doesn’t know.',
          '**Give legal, medical or financial advice.** Clinics and finance businesses should limit it to bookings and general information.',
          '**Trap customers with the bot.** Always offer a way to reach a person.',
        ],
      },
      { type: 'h2', text: 'How it works with WhatsApp’s rules' },
      {
        type: 'ul',
        items: [
          '**It runs on the official WhatsApp Business API**, connected to your own business number.',
          '**Free-form replies are allowed within 24 hours** of the customer’s last message. After that, follow-ups must use **message templates approved by Meta**.',
          '**WhatsApp’s business rules allow AI that serves your customers** (support, sales, bookings). They don’t allow a general-purpose AI assistant offered as the product itself.',
          '**Message only people who agreed** to hear from you, for example through a lead form consent line or by messaging you first.',
        ],
      },
      { type: 'h2', text: 'Meta AI vs your own WhatsApp AI agent' },
      {
        type: 'p',
        text: '“Meta AI” is a general assistant people can chat with inside WhatsApp and Instagram. **Your business AI agent is different**: it runs on your business number, knows your products and prices, follows your rules, and passes leads to your team.',
      },
      { type: 'h2', text: 'What it costs' },
      {
        type: 'ul',
        items: [
          `**Setup with Aireplo:** the ${inr(plan.price)} one-time package includes Meta setup, your own Meta app and a branded team inbox. The **AI agent is an add-on at ${inr(aiAgentPrice)}** one-time, and it’s included in the ${inr(leadEngine.price)} [${leadEngine.name}](${leadEngine.path}) for real estate.`,
          '**WhatsApp message charges** are billed by Meta to your own account at Meta’s rates. See our [WhatsApp pricing guide](/blog/whatsapp-business-api-pricing-india).',
          '**Monthly plans** after handover are optional: Care from ₹999 a month, or Growth at ₹2,999 with monthly AI tuning.',
        ],
      },
      {
        type: 'callout',
        title: 'Try it yourself',
        text: 'Chat with the Aireplo AI on our [home page](/#try). It answers in English, Hindi and Telugu the way your customers’ AI agent would.',
      },
    ],
    faqs: [
      ['Will customers know they are talking to AI?', 'It’s good practice to be open about it, for example “Hi, I’m Priya’s Boutique’s assistant”, and to offer a person whenever they ask.'],
      ['Which languages can it reply in?', 'English, Hindi, Hinglish, Telugu and other major Indian languages. It replies in the language the customer writes in.'],
      ['Can the AI agent send broadcasts?', 'Broadcasts are a separate feature in the same dashboard. They use approved templates and go only to customers who opted in.'],
      [`How much does a WhatsApp AI agent cost with Aireplo?`, `The AI agent is ${inr(aiAgentPrice)} one-time on top of the ${inr(plan.price)} package (included in the ${inr(leadEngine.price)} ${leadEngine.name}), plus Meta’s message charges billed to your own account.`],
    ],
    sources: [WA_POLICY],
    related: ['/blog/whatsapp-business-api-setup-india', '/blog/whatsapp-business-api-pricing-india', '/industries/real-estate'],
    cta: { title: 'Get your own WhatsApp AI agent', text: `${inr(plan.price)} one-time package, AI agent ${inr(aiAgentPrice)}. No monthly subscription.`, button: 'See pricing', href: '/pricing' },
  },

  // ---------------------------------------------------------------- AI prompts
  {
    path: '/blog/ai-prompts-for-social-media-posts',
    kind: 'guide',
    name: '40 AI prompts for social media',
    title: '40 AI Prompts for Social Media Posts (Indian Businesses)',
    description: 'Copy-paste AI prompts for Instagram captions, Reels hooks, Facebook and LinkedIn posts, festive offers, WhatsApp broadcasts and ad copy for Indian businesses.',
    eyebrow: 'AI marketing · Prompts',
    h1: '40 AI prompts for social media posts, written for Indian businesses',
    intro: '“AI prompt” is one of the AI searches growing in India. A good prompt is the difference between a generic caption and one that sounds like your shop. Copy these, fill in the [brackets], and paste them into any AI writing tool.',
    published: DATE,
    updated: DATE,
    blocks: [
      { type: 'h2', text: 'The formula behind a good prompt' },
      {
        type: 'p',
        text: '**Who you are + what you sell + who it’s for + the goal + the tone + the format + the language.** For example: “I run [a saree shop in Kukatpally, Hyderabad]. Write an Instagram caption for [our new Kanchipuram collection] for [women 25–45]. Goal: [get WhatsApp enquiries]. Tone: [warm and festive]. Under 60 words, 3 hashtags, in [English with a little Telugu].”',
      },
      { type: 'h2', text: 'Instagram captions' },
      {
        type: 'ol',
        items: [
          'Write 5 Instagram captions for [product] from [business, city]. Each under 50 words, end with “DM us or WhatsApp [number]”.',
          'Write a caption introducing our [new arrival] that tells a short story about [who it’s for]. Warm tone, 2 emojis.',
          'Turn this customer review into an Instagram caption without changing its meaning: [paste review].',
          'Write a “3 reasons to choose [business]” carousel: a cover line and one short line per slide.',
          'Write a caption for a behind-the-scenes photo of [making/packing/preparing] at [business].',
          'Write 10 relevant hashtags for [business type] in [city], mixing local and general tags.',
        ],
      },
      { type: 'h2', text: 'Reels hooks and scripts' },
      {
        type: 'ol',
        items: [
          'Give me 10 hooks under 8 words for a Reel about [problem my customers have].',
          'Write a 20-second Reel script for [product]: hook, problem, solution, offer, call to action. Include on-screen text for each part.',
          'Write a “before vs after” Reel script for [service].',
          'Write a Hinglish Reel hook for [business] that sounds natural, like a friend talking.',
          'Give me 5 trending-style Reel ideas for a [business type] that don’t need dancing or showing my face.',
          'Write a 15-second Reel script answering the question customers ask most: [question].',
        ],
      },
      { type: 'h2', text: 'Facebook posts' },
      {
        type: 'ol',
        items: [
          'Write a Facebook post announcing [offer] at [business, area]. Include timings, location and a WhatsApp number.',
          'Write a friendly post asking customers to share a photo of [using our product], with a small reward.',
          'Write a post explaining [common question] in simple words for [customer type].',
          'Write a “meet the team” post about [name, role] in under 80 words.',
          'Write a post for a local Facebook group about [business] that is helpful, not salesy.',
        ],
      },
      { type: 'h2', text: 'LinkedIn posts' },
      {
        type: 'ol',
        items: [
          'Write a LinkedIn post about a lesson we learned running [business] in [city]. Honest, under 150 words, no hashtags spam.',
          'Write a LinkedIn post announcing [milestone] that thanks customers and the team.',
          'Turn this client result into a short LinkedIn case study: [problem, what we did, result].',
          'Write a LinkedIn post with 3 practical tips for [audience] about [topic].',
          'Write a hiring post for [role] at [business], including what makes us a good place to work.',
        ],
      },
      { type: 'h2', text: 'Festive and offer posts' },
      {
        type: 'ol',
        items: [
          'Write a [Diwali/Sankranti/Eid/Christmas] greeting post for [business] that feels personal, not like an ad.',
          'Write an offer post for [festival] sale: [discount], valid till [date], at [business]. Create urgency without sounding pushy.',
          'Write 3 versions of a wedding-season offer for [business] for [Instagram, Facebook, WhatsApp].',
          'Write a “last day of sale” reminder post with a countdown feel.',
          'Write a post for [festival] that shares a useful tip related to [our product].',
          'Write a short Telugu and English festive greeting for [business] customers.',
        ],
      },
      { type: 'h2', text: 'WhatsApp broadcasts' },
      {
        type: 'ol',
        items: [
          'Write a WhatsApp broadcast for customers who opted in, announcing [new stock], under 60 words, with one clear button text.',
          'Write a friendly restock alert for [product] that customers asked about.',
          'Write a WhatsApp message asking a happy customer for a Google review, with the link at the end.',
          'Write an appointment reminder for [clinic/salon] for tomorrow at [time], with options to confirm or reschedule.',
          'Write a polite follow-up for a customer who asked about [product] but didn’t buy.',
          'Write a WhatsApp broadcast in Hinglish for [offer] that sounds like a local shop, not a company.',
        ],
      },
      { type: 'h2', text: 'Ad copy' },
      {
        type: 'ol',
        items: [
          'Write 5 Meta ad primary texts for [offer] aimed at [audience in city]. Under 125 characters each, different angles: problem, price, proof, urgency, curiosity.',
          'Write 5 ad headlines under 40 characters for [product].',
          'Write ad copy for a lead form offering [free demo/consultation] for [business type].',
          'Rewrite this ad to sound more local to [city] without changing the offer: [paste ad].',
          'Suggest 3 audiences and interests to test on Meta for [product] in [city].',
          'Write an ad in Hinglish for [offer] that opens with a relatable problem.',
        ],
      },
      { type: 'h2', text: 'Before you post' },
      {
        type: 'ul',
        items: [
          '**Check every fact**: prices, dates, phone numbers and offer terms. AI can make them up.',
          '**Make it sound like you**: change a few words so it matches how you actually talk to customers.',
          '**Follow platform rules**: no fake reviews, no misleading before-and-after claims, and broadcasts only to people who opted in.',
        ],
      },
      {
        type: 'callout',
        title: 'Write it, make the image, post it everywhere',
        text: `In Aireplo, you can create the image with the AI studio, post to Facebook, Instagram and LinkedIn together or one by one, and turn the best post into a Meta ad that the AI runs after you approve. Included in the ${inr(plan.price)} package.`,
      },
    ],
    faqs: [
      ['Which AI tool should I use for these prompts?', 'Any good AI writing assistant works. The prompt matters more than the tool: be specific about your business, customer, goal and language.'],
      ['Can AI write posts in Telugu or Hindi?', 'Yes. Ask for the language directly, or for a mix like “English with a little Telugu”, then have someone who speaks it check before posting.'],
      ['Will AI-written posts hurt my reach?', 'Platforms reward posts people engage with. Edit AI drafts so they sound like you, add your own photos, and they perform like any other post.'],
    ],
    sources: [META_AD_STANDARDS, WA_POLICY],
    related: ['/blog/ai-video-ads-for-business', '/blog/ai-product-photos-posters', '/blog/whatsapp-ai-agent-for-business'],
    cta: studioCta,
  },
]
