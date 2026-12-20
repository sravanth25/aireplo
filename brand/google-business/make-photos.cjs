// Designed photos for the Google Business Profile (1200×900, 4:3).
// Run: NODE_PATH=<playwright> node brand/google-business/make-photos.cjs
const { chromium } = require('playwright')
const fs = require('fs')
const path = require('path')
const out = __dirname
const fontDir = path.join(__dirname, '../../ads/video-01-2am-sale/media/fonts/')
const font = (f) => 'data:font/woff2;base64,' + fs.readFileSync(fontDir + f).toString('base64')
const icon = fs.readFileSync(path.join(__dirname, '../icon.svg'), 'utf8').replace(/id="g"/, 'id="lg"').replace('url(#g)', 'url(#lg)')

const css = `
@font-face{font-family:'Bricolage Grotesque';font-weight:800;src:url(${font('BricolageGrotesque-800.woff2')})}
@font-face{font-family:Inter;font-weight:500;src:url(${font('Inter-500.woff2')})}
@font-face{font-family:Inter;font-weight:600;src:url(${font('Inter-600.woff2')})}
@font-face{font-family:Inter;font-weight:700;src:url(${font('Inter-700.woff2')})}
@font-face{font-family:Inter;font-weight:800;src:url(${font('Inter-800.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:900px;overflow:hidden;background:#07090c;font-family:Inter,sans-serif;color:#fff;position:relative}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:50px 50px;mask-image:radial-gradient(ellipse at 60% 40%,#000 25%,transparent 75%)}
.glow{position:absolute;border-radius:50%;background:radial-gradient(closest-side,rgba(34,197,94,.30),transparent)}
.d{font-family:'Bricolage Grotesque';font-weight:800;letter-spacing:-.04em;line-height:1.02}
.g{background:linear-gradient(90deg,#4ade80,#22c55e 55%,#a3e635);-webkit-background-clip:text;background-clip:text;color:transparent}
.logo{position:absolute;left:80px;top:64px;display:flex;align-items:center;gap:12px;font-family:'Bricolage Grotesque';font-weight:800;font-size:34px;letter-spacing:-.03em}
.logo svg{width:46px;height:46px}
.foot{position:absolute;left:80px;right:80px;bottom:56px;display:flex;justify-content:space-between;font-size:20px;font-weight:600;color:rgba(255,255,255,.6)}
.foot b{color:#4ade80}
.bar{position:absolute;left:0;right:0;bottom:0;height:8px;background:linear-gradient(90deg,#22c55e,#16a34a 60%,#0d9488)}
.eyebrow{font-size:20px;font-weight:700;letter-spacing:.14em;color:#4ade80;text-transform:uppercase}
.chip{display:inline-flex;align-items:center;gap:8px;font-size:20px;font-weight:600;padding:10px 18px;white-space:nowrap;border-radius:999px;background:rgba(255,255,255,.06);border:2px solid rgba(255,255,255,.12)}
.phone{position:absolute;width:350px;height:640px;border-radius:50px;background:#0b141a;border:11px solid #1d232b;box-shadow:0 40px 90px rgba(0,0,0,.65),0 0 110px rgba(34,197,94,.2);overflow:hidden}
.head{background:#1f2c34;padding:32px 18px 14px;display:flex;align-items:center;gap:11px}
.head svg{width:42px;height:42px;flex-shrink:0}
.name{font-weight:700;font-size:19px}.sub{font-size:14px;color:#8ea2ad}
.body{padding:16px 12px;display:flex;flex-direction:column;gap:11px;background-image:radial-gradient(rgba(255,255,255,.035) 1.5px,transparent 1.5px);background-size:22px 22px;height:100%}
.b{max-width:88%;padding:9px 13px;border-radius:15px;font-size:16px;line-height:1.38}
.in{background:#1f2c34;align-self:flex-start;border-top-left-radius:5px}
.out{background:#005c4b;align-self:flex-end;border-top-right-radius:5px}
.t{display:block;text-align:right;font-size:11px;color:rgba(255,255,255,.5);margin-top:3px}
.ai{display:inline-block;font-size:10.5px;font-weight:800;color:#4ade80;background:rgba(34,197,94,.16);border-radius:5px;padding:2px 6px;margin-bottom:4px;letter-spacing:.05em}
.qb{margin-top:7px;text-align:center;background:rgba(255,255,255,.1);color:#53bdeb;border-radius:10px;padding:7px;font-weight:700;font-size:15px}
.badge{position:absolute;display:flex;align-items:center;gap:12px;padding:13px 18px;border-radius:18px;background:rgba(13,18,24,.95);border:2px solid rgba(255,255,255,.12);box-shadow:0 24px 50px rgba(0,0,0,.5);font-size:19px;font-weight:700}
.badge small{display:block;font-size:14px;font-weight:500;color:rgba(255,255,255,.55)}
.ic{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:rgba(34,197,94,.16);font-size:22px}
.card{border-radius:24px;background:#0f141a;border:2px solid rgba(255,255,255,.1);padding:26px}
.tick{display:flex;gap:10px;font-size:19px;color:rgba(255,255,255,.8);margin-top:10px}
.tick:before{content:'✓';color:#22c55e;font-weight:800}
`
const frame = (inner, glow = 'right:-200px;top:-140px') => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="grid"></div><div class="glow" style="width:900px;height:800px;${glow}"></div>
<div class="logo">${icon}<span>aireplo</span></div>
${inner}
<div class="foot"><span>aireplo.si</span><span>WhatsApp <b>+91 76848 65330</b></span></div>
<div class="bar"></div></body></html>`

const phone = (style, title, sub, msgs) => `<div class="phone" style="${style}">
  <div class="head">${icon}<div><div class="name">${title}</div><div class="sub">${sub}</div></div></div>
  <div class="body">${msgs}</div></div>`

const photos = {
  '1-whatsapp-business-api-hyderabad': frame(`
<div style="position:absolute;left:80px;top:170px;width:620px">
  <div class="eyebrow">Hyderabad · All of India</div>
  <h1 class="d" style="font-size:72px;margin-top:18px">WhatsApp Business API, <span class="g">under your brand.</span></h1>
  <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:30px;width:560px">
    <span class="chip">🤖 AI replies 24/7</span><span class="chip">📥 Team inbox</span><span class="chip">📣 Broadcasts</span><span class="chip">✅ Official Meta API</span>
  </div>
  <div style="margin-top:30px;font-size:26px;font-weight:700">Setup <span class="d g" style="font-size:44px">₹15,000</span> one-time · no monthly fee</div>
</div>
${phone('right:90px;top:110px', 'Your Brand ✅', 'Business account · AI on', `
  <div class="b in">Hi, is the blue kurta in size M available?<span class="t">9:41 PM</span></div>
  <div class="b out"><span class="ai">AI REPLY</span><br>Yes! Size M is in stock, ₹1,299 👗 Want me to reserve it?<span class="t">9:41 PM</span></div>
  <div class="b in">Yes please 🙏<span class="t">9:42 PM</span></div>
  <div class="b out">Reserved ✅ Pay here or collect in store.<div class="qb">💳 Pay ₹1,299</div><span class="t">9:42 PM</span></div>`)}
`),

  '2-ai-agent-telugu-hindi-english': frame(`
<div style="position:absolute;left:80px;top:170px;width:600px">
  <div class="eyebrow">WhatsApp AI agent</div>
  <h1 class="d" style="font-size:70px;margin-top:18px">Replies in <span class="g">Telugu, Hindi &amp; English.</span></h1>
  <p style="font-size:25px;line-height:1.45;color:rgba(255,255,255,.72);margin-top:24px">Trained on your prices, offers and FAQs. Answers in seconds, day and night, and hands over to your team when needed.</p>
  <div style="display:flex;gap:10px;margin-top:28px"><span class="chip">⚡ 24/7</span><span class="chip">🧑‍💼 Human handover</span></div>
</div>
${phone('right:90px;top:110px', 'Sri Sai Clinic ✅', 'AI on · replies instantly', `
  <div class="b in">Doctor appointment repu evening dorukutunda?<span class="t">11:08 PM</span></div>
  <div class="b out"><span class="ai">AI · TELUGU</span><br>Dorukutundi! Repu 6 PM leda 7:30 PM slots unnayi. Edi book cheyamantara?<span class="t">11:08 PM</span></div>
  <div class="b in">Kal subah ka slot hai kya?<span class="t">11:10 PM</span></div>
  <div class="b out"><span class="ai">AI · HINDI</span><br>Haan ji! Kal 10:30 AM free hai. Book kar doon? ✅<span class="t">11:10 PM</span></div>`)}
`),

  '3-social-media-and-meta-ads': frame(`
<div style="position:absolute;left:80px;top:160px;right:80px;text-align:center">
  <div class="eyebrow">Included in the package</div>
  <h1 class="d" style="font-size:66px;margin-top:16px">One dashboard for <span class="g">all your social media.</span></h1>
</div>
<div style="position:absolute;left:80px;right:80px;top:390px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px">
  <div class="card"><div style="font-size:34px">📲</div><div style="font-size:24px;font-weight:800;margin-top:12px">Post everywhere</div>
    <div style="display:flex;gap:8px;margin-top:14px"><span style="background:#1877f2;border-radius:9px;padding:5px 11px;font-weight:800">f</span><span style="background:linear-gradient(45deg,#f58529,#dd2a7b,#8134af);border-radius:9px;padding:5px 11px;font-weight:800">IG</span><span style="background:#0a66c2;border-radius:9px;padding:5px 11px;font-weight:800">in</span></div>
    <div class="tick">One post, all 3 accounts</div><div class="tick">Or tailor each one</div></div>
  <div class="card" style="border-color:rgba(34,197,94,.5);background:linear-gradient(#0f2117,#0f141a)"><div style="font-size:34px">🚀</div><div style="font-size:24px;font-weight:800;margin-top:12px">Meta ads, run by AI</div>
    <div class="tick">Ad text &amp; audience</div><div class="tick">Campaign set up</div><div class="tick">Optimised daily</div></div>
  <div class="card"><div style="font-size:34px">🎨</div><div style="font-size:24px;font-weight:800;margin-top:12px">AI images &amp; videos</div>
    <div class="tick">Posters &amp; product shots</div><div class="tick">Short ad videos</div><div class="tick">Or upload your own</div></div>
</div>
`, 'left:150px;top:-200px'),

  '4-pricing': frame(`
<div style="position:absolute;left:80px;top:150px;right:80px;text-align:center">
  <div class="eyebrow">Pay once · own it · no GST</div>
  <h1 class="d" style="font-size:64px;margin-top:14px">Simple pricing</h1>
</div>
<div style="position:absolute;left:80px;right:80px;top:310px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px">
  <div class="card"><div style="font-size:22px;font-weight:700">Aireplo Package</div><div class="d" style="font-size:56px;margin-top:12px">₹15,000</div><div style="color:#4ade80;font-weight:600;font-size:17px">one-time</div>
    <div class="tick">Own Meta app &amp; number</div><div class="tick">Inbox &amp; broadcasts</div><div class="tick">Social media hub</div></div>
  <div class="card" style="border-color:#22c55e;background:linear-gradient(#0f2b1a,#0f141a);position:relative"><span style="position:absolute;top:-16px;left:24px;background:#22c55e;color:#07090c;font-weight:800;font-size:14px;padding:5px 12px;border-radius:99px">FOR REAL ESTATE</span>
    <div style="font-size:22px;font-weight:700">Lead Engine</div><div class="d" style="font-size:56px;margin-top:12px">₹49,999</div><div style="color:#4ade80;font-weight:600;font-size:17px">one-time · AI included</div>
    <div class="tick">5-second lead replies</div><div class="tick">Site-visit booking</div><div class="tick">Auto follow-ups</div></div>
  <div class="card"><div style="font-size:22px;font-weight:700">Add-ons</div><div class="d" style="font-size:56px;margin-top:12px">₹4,999</div><div style="color:#4ade80;font-weight:600;font-size:17px">AI agent · one-time</div>
    <div class="tick">Other extras ₹499</div><div class="tick">Care plan ₹999/mo</div><div class="tick">Growth ₹2,999/mo</div></div>
</div>
`, 'left:150px;top:-260px'),

  '5-real-estate-lead-engine': frame(`
<div style="position:absolute;left:80px;top:165px;width:610px">
  <div class="eyebrow">Real Estate Lead Engine</div>
  <h1 class="d" style="font-size:68px;margin-top:18px">Lead at 1 AM? <span class="g">Replied in 5 seconds.</span></h1>
  <div style="margin-top:26px">
    <div class="tick" style="font-size:23px">Qualifies budget, BHK &amp; location</div>
    <div class="tick" style="font-size:23px">Sends brochure &amp; floor plans</div>
    <div class="tick" style="font-size:23px">Books site visits &amp; follows up</div>
  </div>
  <div style="margin-top:26px;font-size:26px;font-weight:700"><span class="d g" style="font-size:44px">₹49,999</span> one-time</div>
</div>
${phone('right:110px;top:110px', 'Skyline Homes ✅', 'AI on · replies instantly', `
  <div class="b in">Interested in 3BHK. Budget around ₹90L<span class="t">1:07 AM</span></div>
  <div class="b out"><span class="ai">AI REPLY</span><br>Great choice! 3BHK in Tower B at ₹88L 🏠 Brochure attached 📄 Visit this Sunday?<span class="t">1:07 AM</span></div>
  <div class="b in">Sunday 11 AM<span class="t">1:09 AM</span></div>
  <div class="b out">Booked ✅ Reminder Saturday.<div class="qb">📍 Get directions</div><span class="t">1:09 AM</span></div>`)}
<div class="badge" style="right:40px;top:640px"><span class="ic">🔥</span><span>Hot lead<small>3BHK · ₹80L–1Cr</small></span></div>
`),

  '6-live-in-5-days': frame(`
<div style="position:absolute;left:80px;top:160px;right:80px;text-align:center">
  <div class="eyebrow">How it works</div>
  <h1 class="d" style="font-size:66px;margin-top:16px">Live on WhatsApp <span class="g">in 5 days.</span></h1>
</div>
<div style="position:absolute;left:80px;right:80px;top:380px;display:grid;grid-template-columns:repeat(4,1fr);gap:18px">
  ${[['1', 'Share your needs', 'On WhatsApp or a quick call'], ['2', 'We set up Meta', 'Business, app & number'], ['3', 'We build your bot', 'Inbox, AI agent & templates'], ['4', 'Go live', 'Team training & support']]
    .map(([n, t, s]) => `<div class="card" style="padding:24px"><div class="d g" style="font-size:54px">${n}</div><div style="font-size:22px;font-weight:800;margin-top:10px">${t}</div><div style="font-size:17px;color:rgba(255,255,255,.6);margin-top:8px;line-height:1.4">${s}</div></div>`).join('')}
</div>
<div style="position:absolute;left:0;right:0;top:690px;text-align:center;font-size:22px;font-weight:600;color:rgba(255,255,255,.75)">We visit you in Hyderabad for setup &amp; training</div>
`, 'left:150px;top:-220px'),
}

;(async () => {
  const b = await chromium.launch()
  const p = await b.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1.5 })
  for (const f of fs.readdirSync(out)) if (f.endsWith('.jpg')) fs.unlinkSync(path.join(out, f))
  for (const [name, html] of Object.entries(photos)) {
    await p.setContent(html, { waitUntil: 'networkidle' })
    await p.evaluate(() => document.fonts.ready)
    await p.screenshot({ path: path.join(out, name + '.jpg'), type: 'jpeg', quality: 90 })
  }
  await b.close()
  console.log(Object.keys(photos).length + ' photos made')
})()
