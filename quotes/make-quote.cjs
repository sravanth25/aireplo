// Builds quotes/<client>/quotation.html and quotation.pdf from the data below.
// Run: node quotes/make-quote.cjs
const { chromium } = require('playwright')
const fs = require('fs')
const path = require('path')
const root = path.join(__dirname, '..')
const fontDir = path.join(root, 'ads/video-01-2am-sale/media/fonts/')
const font = (f) => 'data:font/woff2;base64,' + fs.readFileSync(fontDir + f).toString('base64')
const icon = fs.readFileSync(path.join(root, 'brand/icon.svg'), 'utf8').replace(/id="g"/, 'id="lg"').replace('url(#g)', 'url(#lg)')
const upiId = 'sanasravanth25-1@okaxis'
const inr = (n) => '₹' + n.toLocaleString('en-IN')

const q = {
  dir: 'ozone-wash',
  number: 'AIR-Q-2026-001 · Rev 1',
  fileSuffix: '-Rev1',
  date: '31 December 2026',
  validUntil: '31 January 2027',
  client: { name: 'Ozone Wash', line: 'Ozone-based water tank cleaning & car wash, Hyderabad', site: 'ozonewash.in', phone: '+91 81796 95959' },
  listPrice: 15000,
  price: 10000,
  scope: [
    ['Meta Business & developer account setup', 'Meta Business portfolio, business verification support, and your own Meta developer app for WhatsApp, registered to Ozone Wash.'],
    ['WhatsApp Business API setup', 'Official WhatsApp Cloud API on your business number, display name “Ozone Wash” submitted for approval, and business profile set up (logo, address, website, hours).'],
    ['Message templates: utility & marketing', 'Written, submitted and approved by Meta (5 templates): booking confirmation, crew-on-the-way, hygiene-certificate-ready and AMC visit due / renewal reminder (utility); next-clean reminder or offer broadcast (marketing). No OTP template: your app’s login uses Firebase.'],
    ['Integration of everything', 'Website “Book your clean” form and WhatsApp button connected. Plus a secure webhook for your booking app: when the app records a booking, crew dispatch or completed clean, the matching template goes out automatically. We give your developer the URL and docs.'],
    ['Lead-capture dashboard', 'Branded dashboard with every lead from the website and WhatsApp: name, number, service (tank / car wash), area and status (new, booked, done), plus a shared team inbox to reply from.'],
    ['Broadcasts, training & support', 'Send approved offers and reminders to your customer list with delivery and read reports. Team training, 30 days of support, and hosting of the dashboard, inbox and automations free for 12 months after go-live.'],
  ],
  deliverables: ['WhatsApp Business API live on your number', 'Your own Meta app & business portfolio (you own both)', '5 Meta-approved templates', 'Website form + WhatsApp leads in one dashboard', 'App webhook: booking, crew and certificate messages sent automatically', 'Team login to the dashboard and inbox'],
  timeline: [['Day 1–2', 'Kick-off on 8 January, documents and Meta partner access'], ['Day 3–5', 'Meta Business, developer app and number connection'], ['Day 5–8', 'Templates approved; dashboard and website form connected'], ['Day 8–10', 'Testing, team training and go-live']],
  needFromClient: ['Your Meta Business portfolio (company email) with Aireplo added as a partner, and our developer account added to your Meta app', 'Business document for Meta verification (GST, Udyam, trade licence or shop establishment)', 'The phone number to use. Your current number can stay on the WhatsApp Business app using Meta’s coexistence option, or use a new number', 'Logo, website admin access, and your app developer’s contact for the webhook'],
  addons: [['AI agent that replies 24/7 in Telugu, Hindi & English (prices, slots, FAQs)', '₹4,999 one-time'], ['Extra chatbot flow (e.g. tank-size price calculator)', '₹499 each'], ['5 more message templates', '₹499 per pack'], ['Care plan from month 13: hosting, Meta API updates & support', '₹999 / month']],
}

const html = `<!doctype html><html><head><meta charset="utf-8"><title>Quotation ${q.number} · ${q.client.name}</title><style>
@font-face{font-family:'Bricolage Grotesque';font-weight:800;src:url(${font('BricolageGrotesque-800.woff2')})}
@font-face{font-family:Inter;font-weight:500;src:url(${font('Inter-500.woff2')})}
@font-face{font-family:Inter;font-weight:600;src:url(${font('Inter-600.woff2')})}
@font-face{font-family:Inter;font-weight:700;src:url(${font('Inter-700.woff2')})}
@font-face{font-family:Inter;font-weight:800;src:url(${font('Inter-800.woff2')})}
@page{size:A4;margin:0}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:Inter,sans-serif;color:#1d2530;font-size:10.5pt;line-height:1.5;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:296.5mm;overflow:hidden;padding:13mm 15mm 16mm;position:relative;page-break-after:always}
.page:last-child{page-break-after:auto}
.top{display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:6mm;border-bottom:2px solid #22c55e}
.logo{display:flex;align-items:center;gap:8px;font-family:'Bricolage Grotesque';font-weight:800;font-size:22pt;letter-spacing:-.03em;color:#07090c}
.logo svg{width:34px;height:34px}
.from{font-size:9pt;color:#5b6573;margin-top:6px;line-height:1.55}
h1{font-family:'Bricolage Grotesque';font-weight:800;font-size:26pt;letter-spacing:-.03em;color:#07090c;text-align:right}
.meta{font-size:9pt;color:#5b6573;text-align:right;margin-top:4px;line-height:1.6}
.meta b{color:#1d2530}
.row{display:flex;gap:6mm;margin-top:5mm}
.box{flex:1;border:1px solid #e3e7ec;border-radius:10px;padding:4mm}
.lbl{font-size:8pt;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#16a34a;margin-bottom:2mm}
.box .n{font-weight:700;font-size:12pt;color:#07090c}
.box .s{font-size:9pt;color:#5b6573}
h2{font-family:'Bricolage Grotesque';font-weight:800;font-size:14pt;letter-spacing:-.02em;color:#07090c;margin:5mm 0 2mm}
table{width:100%;border-collapse:collapse}
th{background:#07090c;color:#fff;font-size:8.5pt;font-weight:700;text-align:left;padding:2.6mm 3mm;letter-spacing:.04em}
th:first-child{border-radius:8px 0 0 0;width:9mm}th:last-child{border-radius:0 8px 0 0}
td{padding:1.7mm 3mm;border-bottom:1px solid #e9edf1;vertical-align:top;font-size:9.5pt}
td .t{font-weight:700;color:#07090c}
td .d{color:#5b6573;font-size:8.4pt;margin-top:.3mm;line-height:1.42}
.num{color:#16a34a;font-weight:800}
.inc{color:#16a34a;font-weight:700;font-size:8.8pt;white-space:nowrap;text-align:right}
.tot{margin-top:3mm;margin-left:auto;width:88mm}
.tot div{display:flex;justify-content:space-between;padding:1.6mm 0;font-size:10pt;color:#5b6573}
.tot .strike span:last-child{text-decoration:line-through}
.tot .disc span:last-child{color:#16a34a;font-weight:700}
.tot .grand{border-top:2px solid #07090c;margin-top:1.5mm;padding-top:3mm;color:#07090c;font-weight:800;font-size:13pt}
.tot .grand span:last-child{font-family:'Bricolage Grotesque';font-size:20pt;letter-spacing:-.02em}
.note{font-size:8.5pt;color:#5b6573;text-align:right;margin-top:1mm}
ul{list-style:none}
li{position:relative;padding-left:5mm;margin:1.1mm 0;font-size:9.5pt}
li:before{content:'';position:absolute;left:0;top:2mm;width:2mm;height:2mm;border-radius:50%;background:#22c55e}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8mm}
.tl{display:grid;grid-template-columns:20mm 1fr;row-gap:2mm;font-size:9.5pt}
.tl b{color:#16a34a}
.pay{display:flex;gap:5mm;margin-top:2mm}
.pay .box{background:#f4fbf6;border-color:#bfe8cc}
.pay .amt{font-family:'Bricolage Grotesque';font-weight:800;font-size:16pt;color:#07090c}
.terms li{font-size:8.8pt;color:#3c4653}
.sign{display:flex;justify-content:space-between;margin-top:7mm;font-size:9pt;color:#5b6573}
.sign div{width:70mm;border-top:1px solid #9aa4b0;padding-top:2mm}
.foot{position:absolute;left:16mm;right:16mm;bottom:9mm;display:flex;justify-content:space-between;font-size:8pt;color:#8a94a1;border-top:1px solid #e9edf1;padding-top:2.5mm}
</style></head><body>

<div class="page">
  <div class="top">
    <div>
      <div class="logo">${icon}<span>aireplo</span></div>
      <div class="from">WhatsApp Business API & automation<br>Hyderabad, Telangana · aireplo.si<br>WhatsApp / phone: +91 76848 65330</div>
    </div>
    <div><h1>Quotation</h1><div class="meta">No. <b>${q.number}</b><br>Date: <b>${q.date}</b><br>Valid until: <b>${q.validUntil}</b></div></div>
  </div>

  <div class="row">
    <div class="box"><div class="lbl">Prepared for</div><div class="n">${q.client.name}</div><div class="s">${q.client.line}<br>${q.client.site} · ${q.client.phone}</div></div>
    <div class="box"><div class="lbl">Project</div><div class="n">WhatsApp Business API & lead dashboard</div><div class="s">Official API setup, templates, integration and lead capture. One-time fee; hosting included free for 12 months.</div></div>
  </div>

  <h2>Scope of work</h2>
  <table>
    <tr><th>#</th><th>Item</th><th style="text-align:right">Status</th></tr>
    ${q.scope.map(([t, d], i) => `<tr><td class="num">${i + 1}</td><td><div class="t">${t}</div><div class="d">${d}</div></td><td class="inc">Included</td></tr>`).join('')}
  </table>

  <div class="tot">
    <div class="strike"><span>Aireplo Package (regular price)</span><span>${inr(q.listPrice)}</span></div>
    <div class="disc"><span>Special launch discount</span><span>− ${inr(q.listPrice - q.price)}</span></div>
    <div class="grand"><span>Total (one-time)</span><span>${inr(q.price)}</span></div>
  </div>
  <div class="note">No GST charged. WhatsApp message charges are billed by Meta directly to you.</div>

  <div class="foot"><span>Aireplo · Quotation ${q.number}</span><span>Page 1 of 2</span></div>
</div>

<div class="page">
  <div class="two" style="margin-top:2mm">
    <div><h2 style="margin-top:0">What you get</h2><ul>${q.deliverables.map((d) => `<li>${d}</li>`).join('')}</ul></div>
    <div><h2 style="margin-top:0">Timeline: live in 7–10 working days</h2><div class="tl">${q.timeline.map(([a, b]) => `<b>${a}</b><span>${b}</span>`).join('')}</div>
    <p style="font-size:8.5pt;color:#5b6573;margin-top:2mm">Starts once we receive the items below. Meta’s reviews can occasionally take longer; we follow up with Meta for you.</p></div>
  </div>

  <h2>What we need from you</h2>
  <ul>${q.needFromClient.map((d) => `<li>${d}</li>`).join('')}</ul>

  <h2>Payment</h2>
  <div class="pay">
    <div class="box"><div class="lbl">50% to start</div><div class="amt">${inr(q.price / 2)}</div><div class="s">On confirming this quotation</div></div>
    <div class="box"><div class="lbl">50% before go-live</div><div class="amt">${inr(q.price / 2)}</div><div class="s">After testing, before launch</div></div>
    <div class="box"><div class="lbl">Pay by UPI</div><div class="n" style="font-size:10pt;word-break:break-all">${upiId}</div><div class="s">or aireplo.si/pay · bank transfer on request</div></div>
  </div>

  <h2>Optional add-ons <span style="font-family:Inter;font-weight:500;font-size:9pt;color:#5b6573">(not included in the total)</span></h2>
  <table>
    ${q.addons.map(([a, p]) => `<tr><td style="padding-left:0">${a}</td><td style="text-align:right;font-weight:700;white-space:nowrap">${p}</td></tr>`).join('')}
  </table>

  <h2>Terms</h2>
  <ul class="terms">
    <li>You own your Meta app, WhatsApp Business account, number, contacts and chats.</li>
    <li>Not included: Meta’s WhatsApp message charges, ad spend, and paid plans of other tools. These are paid by you directly.</li>
    <li>Meta decides template categories and approvals; we revise and resubmit at no extra cost.</li>
    <li>Hosting free for 12 months after go-live; then the optional Care plan keeps the dashboard, inbox and automations running. Without it they stop, but your Meta account, number, templates and data stay yours (export on request). Terms: aireplo.si/terms</li>
  </ul>

  <div class="sign"><div>For Aireplo</div><div>Accepted by ${q.client.name}: sign &amp; date</div></div>

  <div class="foot"><span>Aireplo · Quotation ${q.number}</span><span>Page 2 of 2</span></div>
</div>
</body></html>`

;(async () => {
  const dir = path.join(__dirname, q.dir)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, `quotation${q.fileSuffix || ''}.html`), html)
  const b = await chromium.launch()
  const p = await b.newPage()
  await p.setContent(html, { waitUntil: 'networkidle' })
  await p.evaluate(() => document.fonts.ready)
  await p.pdf({ path: path.join(dir, `Aireplo-Quotation-${q.client.name.replace(/\s+/g, '-')}${q.fileSuffix || ''}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true })
  await p.setViewportSize({ width: 794, height: 1123 })
  await p.screenshot({ path: '/tmp/claude-0/s/871841115122/scratchpad/quote.png', fullPage: true }).catch(() => {})
  await b.close()
  console.log('done')
})()
