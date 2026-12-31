// Demo dashboard images for the JaaGa pitch (sample data, not real customers).
// Run: node quotes/jaaga/make-demo-images.cjs
const { chromium } = require('playwright')
const fs = require('fs')
const path = require('path')
const root = path.join(__dirname, '../..')
const fontDir = path.join(root, 'ads/video-01-2am-sale/media/fonts/')
const font = (f) => 'data:font/woff2;base64,' + fs.readFileSync(fontDir + f).toString('base64')
const icon = fs.readFileSync(path.join(root, 'brand/icon.svg'), 'utf8').replace(/id="g"/, 'id="lg"').replace('url(#g)', 'url(#lg)')
const out = path.join(__dirname, 'demo')

// simple line icons
const I = {
  inbox: '<path d="M4 13h4l2 3h4l2-3h4M5 5h14l1 8v6H4v-6z"/>',
  leads: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M17 11a3 3 0 100-6M21 20c0-2-1-4-4-5"/>',
  broadcast: '<path d="M4 10v4h3l6 4V6L7 10zM17 8a5 5 0 010 8"/>',
  template: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  chart: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  flow: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="12" r="2"/><circle cx="6" cy="18" r="2"/><path d="M8 6h4v12H8M12 12h4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M5.6 18.4l2-2M16.4 7.6l2-2"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4-4"/>',
  bell: '<path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 20h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  send: '<path d="M4 12l16-8-6 16-2-6z"/>',
  bot: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01"/>',
  check: '<path d="M5 12l4 4 10-10"/>',
  clip: '<path d="M16 8l-7 7a3 3 0 01-4-4l8-8a2 2 0 013 3l-8 8"/>',
  phone: '<path d="M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
}
const svg = (k, s = 20, c = 'currentColor') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`

const css = `
@font-face{font-family:Inter;font-weight:500;src:url(${font('Inter-500.woff2')})}
@font-face{font-family:Inter;font-weight:600;src:url(${font('Inter-600.woff2')})}
@font-face{font-family:Inter;font-weight:700;src:url(${font('Inter-700.woff2')})}
@font-face{font-family:Inter;font-weight:800;src:url(${font('Inter-800.woff2')})}
@font-face{font-family:Bricolage;font-weight:800;src:url(${font('BricolageGrotesque-800.woff2')})}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1600px;height:900px;overflow:hidden;font-family:Inter,sans-serif;font-size:14px;color:#1f2933;background:#f5f7f9;display:flex}
.rail{width:68px;background:#0b1117;display:flex;flex-direction:column;align-items:center;padding:14px 0;gap:6px;color:#8b97a3}
.rail .lg svg{width:38px;height:38px}
.rail .it{width:44px;height:44px;border-radius:12px;display:grid;place-items:center}
.rail .it.on{background:rgba(34,197,94,.16);color:#4ade80}
.rail .sp{flex:1}
.main{flex:1;display:flex;flex-direction:column;min-width:0}
.top{height:60px;background:#fff;border-bottom:1px solid #e6eaee;display:flex;align-items:center;padding:0 22px;gap:18px}
.brand{font-weight:800;font-size:17px;display:flex;align-items:center;gap:10px}
.brand small{font-weight:600;font-size:12px;color:#16a34a;background:#e9f9ef;border-radius:99px;padding:3px 9px}
.sb{flex:1;max-width:520px;margin:0 auto;height:38px;border:1px solid #e1e6eb;border-radius:10px;display:flex;align-items:center;gap:8px;padding:0 12px;color:#94a0ab}
.conn{font-size:11px;font-weight:700;color:#16a34a;text-align:right;line-height:1.3}
.conn b{display:block;font-size:14px;color:#1f2933}
.av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:700;color:#fff;font-size:13px;flex-shrink:0}
.body{flex:1;display:flex;min-height:0}
.pill{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;padding:3px 9px;border-radius:99px;white-space:nowrap}
.g{background:#e9f9ef;color:#15803d}.b{background:#e8f1fe;color:#1d4ed8}.o{background:#fff4e5;color:#b45309}.p{background:#f3e8ff;color:#7e22ce}.r{background:#fdecec;color:#b91c1c}.n{background:#eef1f4;color:#4b5563}
.h{font-weight:800;font-size:20px}
`
const colors = ['#16a34a', '#2563eb', '#db2777', '#ea580c', '#7c3aed', '#0891b2', '#ca8a04']
const initials = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('')
const shell = (active, title, inner) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="rail"><div class="lg">${icon}</div><div style="height:10px"></div>
${['inbox', 'leads', 'calendar', 'broadcast', 'template', 'flow', 'chart'].map((k) => `<div class="it ${k === active ? 'on' : ''}">${svg(k, 22)}</div>`).join('')}
<div class="sp"></div><div class="it">${svg('settings', 22)}</div></div>
<div class="main"><div class="top">
  <div class="brand">JaaGa <small>${title}</small></div>
  <div class="sb">${svg('search', 18)} Search chats, leads, phone numbers…</div>
  <div style="color:#6b7785">${svg('bell', 22)}</div>
  <div class="conn">CONNECTED<b>+91 85209 59966</b></div>
  <div class="av" style="background:#0b1117">JG</div>
</div><div class="body">${inner}</div></div></body></html>`

// ---------- 1. team inbox ----------
const chats = [
  ['Srinivas Rao', 'Payment received ✅ EC request started', '10:42 AM', 'Encumbrance cert', 'g', 'Website form', true, 0],
  ['Kavya Reddy', 'Survey no. 214/A, Shamshabad. Owner name?', '10:31 AM', 'Land records', 'b', 'WhatsApp', false, 2],
  ['Mahesh Goud', 'Need title check before paying advance', '10:05 AM', 'Title verification', 'p', 'Facebook ad', false, 1],
  ['Lakshmi Devi', 'Got the certified copy, thank you!', '9:48 AM', 'Delivered', 'n', 'WhatsApp', false, 0],
  ['Arif Hussain', 'Electricity bill name change for my flat', '9:20 AM', 'Bill name change', 'o', 'Website form', false, 1],
  ['Naveen Kumar', 'Your login code is 482913', 'Yesterday', 'App login', 'n', 'App', false, 0],
  ['Sri Sai Builders', 'Legal opinion for 3 plots in Kompally', 'Yesterday', 'Builder', 'p', 'Google', false, 0],
]
const bubble = (side, text, time, extra = '') => `<div style="display:flex;justify-content:${side === 'in' ? 'flex-start' : 'flex-end'}">
<div style="max-width:420px;background:${side === 'in' ? '#fff' : '#d9fdd3'};border-radius:12px;${side === 'in' ? 'border-top-left-radius:3px' : 'border-top-right-radius:3px'};padding:9px 12px 6px;box-shadow:0 1px 1px rgba(0,0,0,.06);font-size:14px;line-height:1.45">${extra}${text}<div style="text-align:right;font-size:11px;color:#7a8691;margin-top:2px">${time}${side === 'out' ? ' ✓✓' : ''}</div></div></div>`
const tlabel = (cat, name) => `<div style="font-size:11px;font-weight:700;color:#15803d;margin-bottom:4px">📋 TEMPLATE · ${cat} · ${name}</div>`
const botl = `<div style="font-size:11px;font-weight:700;color:#2563eb;margin-bottom:4px">🤖 AUTO-REPLY</div>`
const btn = (t) => `<div style="margin:8px -12px -2px;border-top:1px solid rgba(0,0,0,.08);padding:8px 0 2px;text-align:center;color:#0284c7;font-weight:700;font-size:14px">${t}</div>`

const inbox = shell('inbox', 'Team inbox', `
<div style="width:380px;background:#fff;border-right:1px solid #e6eaee;display:flex;flex-direction:column">
  <div style="padding:16px 18px 10px;display:flex;align-items:center;justify-content:space-between"><div><div class="h">Chats</div><div style="color:#6b7785;font-size:13px;margin-top:2px">186 chats · <b style="color:#1f2933">4 unread</b></div></div>
  <div style="width:36px;height:36px;border-radius:50%;background:#22c55e;color:#fff;display:grid;place-items:center">${svg('plus', 20)}</div></div>
  <div style="display:flex;gap:6px;padding:0 18px 12px">${['All', 'Unread', 'Unreplied', 'Bot', 'Assigned to me'].map((f, i) => `<span class="pill" style="border:1px solid ${i ? '#e1e6eb' : '#22c55e'};background:${i ? '#fff' : '#22c55e'};color:${i ? '#4b5563' : '#fff'};padding:5px 11px">${f}</span>`).join('')}</div>
  ${chats.map(([n, m, t, tag, c, src, on, un], i) => `<div style="display:flex;gap:12px;padding:13px 18px;border-top:1px solid #f0f2f4;${on ? 'background:#f0fbf4;box-shadow:inset 3px 0 #22c55e' : ''}">
    <div class="av" style="background:${colors[i]};width:42px;height:42px">${initials(n)}</div>
    <div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between"><b style="font-size:14.5px">${n}</b><span style="font-size:12px;color:${un ? '#16a34a' : '#8b97a3'};font-weight:${un ? 700 : 500}">${t}</span></div>
    <div style="color:#5b6773;font-size:13.5px;margin:3px 0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m}</div>
    <div style="display:flex;gap:6px;align-items:center"><span class="pill ${c}">${tag}</span><span style="font-size:12px;color:#8b97a3">${src}</span>${un ? `<span style="margin-left:auto;background:#22c55e;color:#fff;font-size:11px;font-weight:800;border-radius:99px;padding:2px 7px">${un}</span>` : ''}</div></div></div>`).join('')}
</div>
<div style="flex:1;display:flex;flex-direction:column;min-width:0">
  <div style="height:64px;background:#fff;border-bottom:1px solid #e6eaee;display:flex;align-items:center;gap:12px;padding:0 20px">
    <div class="av" style="background:${colors[0]};width:40px;height:40px">SR</div><div><b style="font-size:15px">Srinivas Rao</b><div style="font-size:12.5px;color:#16a34a;font-weight:600">● Bot handling · Lead from website form</div></div>
    <div style="margin-left:auto;display:flex;gap:8px"><span class="pill g" style="padding:6px 12px">Paid · In progress</span><span class="pill n" style="padding:6px 12px">Assign: Ramesh (Documents team)</span></div></div>
  <div style="flex:1;background:#efeae2;background-image:radial-gradient(rgba(0,0,0,.035) 1px,transparent 1px);background-size:18px 18px;padding:18px 26px;display:flex;flex-direction:column;gap:10px;overflow:hidden">
    <div style="align-self:center;background:#fff;border-radius:8px;padding:4px 12px;font-size:12px;color:#5b6773;box-shadow:0 1px 1px rgba(0,0,0,.05)">TODAY</div>
    <div style="align-self:center;background:#fff8d6;border-radius:8px;padding:6px 14px;font-size:12.5px;color:#7a5b00">🌐 New lead from jaaga.ai · Encumbrance Certificate · Survey no. 485/2 · Medchal</div>
    ${bubble('out', 'Hi Srinivas 👋 Thanks for contacting <b>JaaGa</b>! We got your request for an <b>Encumbrance Certificate (EC)</b> for Survey no. 485/2, Medchal. Please share the owner name and village.' + btn('📝 Share details'), '10:36 AM', botl)}
    ${bubble('in', 'Owner: K. Ramulu, village Gundla Pochampally', '10:38 AM')}
    ${bubble('out', '<b>Request received ✅</b><br>Service: Encumbrance Certificate<br>Survey no: 485/2<br>Village: Gundla Pochampally, Medchal<br>Request ID: JG-10482' + btn('💳 Pay now') + btn('📄 Track request'), '10:38 AM', tlabel('UTILITY', 'request_confirmation'))}
    ${bubble('in', 'Paid. How long will it take?', '10:41 AM')}
    ${bubble('out', 'Payment received ✅ Your certified EC is usually ready in 2–3 working days. We’ll send it here on WhatsApp as a PDF.', '10:42 AM', botl)}
  </div>
  <div style="background:#fff;border-top:1px solid #e6eaee;padding:12px 20px">
    <div style="display:flex;gap:8px;margin-bottom:10px">${['Send payment link', 'Ask for survey no.', 'Documents ready', 'Hand over to team'].map((q) => `<span class="pill n" style="padding:6px 11px;border:1px solid #e1e6eb;background:#fff">${q}</span>`).join('')}</div>
    <div style="display:flex;gap:10px;align-items:center"><div style="color:#8b97a3">${svg('clip', 22)}</div><div style="flex:1;height:44px;border:1px solid #e1e6eb;border-radius:12px;display:flex;align-items:center;padding:0 14px;color:#94a0ab">Type a reply or press / for templates…</div>
    <div style="height:44px;padding:0 16px;border-radius:12px;background:#e9f9ef;color:#15803d;font-weight:700;display:flex;align-items:center;gap:6px">${svg('template', 18)} Template</div>
    <div style="width:44px;height:44px;border-radius:12px;background:#22c55e;color:#fff;display:grid;place-items:center">${svg('send', 20)}</div></div>
  </div>
</div>
<div style="width:330px;background:#fff;border-left:1px solid #e6eaee;padding:20px;overflow:hidden">
  <div style="text-align:center"><div class="av" style="background:${colors[0]};width:64px;height:64px;font-size:22px;margin:0 auto">SR</div><div style="font-weight:800;font-size:17px;margin-top:10px">Srinivas Rao</div><div style="color:#6b7785;font-size:13px">+91 98•••• 4521</div></div>
  <div style="margin-top:18px;font-size:11px;font-weight:800;letter-spacing:.1em;color:#8b97a3">LEAD DETAILS</div>
  ${[['Status', '<span class="pill g">Paid · In progress</span>'], ['Service', 'Encumbrance Certificate'], ['Survey no.', '485/2'], ['Village', 'Gundla Pochampally'], ['District', 'Medchal'], ['Payment', 'Paid online'], ['Source', 'Website form'], ['Assigned', 'Ramesh (Documents)']].map(([k, v]) => `<div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid #f0f2f4;font-size:13.5px"><span style="color:#6b7785">${k}</span><span style="font-weight:600;text-align:right">${v}</span></div>`).join('')}
  <div style="margin-top:16px;font-size:11px;font-weight:800;letter-spacing:.1em;color:#8b97a3">TAGS</div>
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"><span class="pill g">EC</span><span class="pill b">Paid</span><span class="pill o">Medchal</span></div>
  <div style="margin-top:16px;font-size:11px;font-weight:800;letter-spacing:.1em;color:#8b97a3">TIMELINE</div>
  ${[['10:35', 'Lead captured from website'], ['10:36', 'Auto-reply sent'], ['10:38', 'Request confirmed (template)'], ['10:40', 'Payment received'], ['Due', 'EC ready in 2–3 days']].map(([t, e]) => `<div style="display:flex;gap:10px;margin-top:9px;font-size:13px"><span style="width:6px;height:6px;border-radius:50%;background:#22c55e;margin-top:6px"></span><span style="color:#8b97a3;width:58px">${t}</span><span>${e}</span></div>`).join('')}
</div>`)

// ---------- 2. leads board ----------
const cols = [
  ['New', '#2563eb', 14, [['Kavya Reddy', 'Land records · Survey 214/A', 'Shamshabad', 'WhatsApp', '2 min ago'], ['Arif Hussain', 'Bill name change', 'Tolichowki', 'Website form', '11 min ago'], ['Kiran Goud', 'Locate property by owner', 'Kompally', 'Facebook ad', '25 min ago'], ['Meera Iyer', 'Certified sale deed copy', 'Madhapur', 'Website form', '1 hr ago']]],
  ['Contacted', '#ea580c', 9, [['Mahesh Goud', 'Title verification', 'Bachupally', 'Facebook ad', 'Quote sent'], ['Vamshi Krishna', 'Ancestral land records', 'Nalgonda', 'WhatsApp', 'Follow-up today'], ['Sri Sai Builders', 'Legal opinion · 3 plots', 'Kompally', 'Google', 'Call Mon']]],
  ['Paid · In progress', '#16a34a', 11, [['Srinivas Rao', 'Encumbrance Certificate', 'Medchal', 'Website form', 'Ready in 2 days'], ['Arjun Mehta', 'Digital land survey', 'Shankarpally', 'WhatsApp', 'Survey Sat'], ['Sai Apartments', 'Title check · 6 flats', 'Manikonda', 'Referral', 'Legal review']]],
  ['Delivered', '#7c3aed', 42, [['Lakshmi Devi', 'Certified EC copy', 'Ghatkesar', 'WhatsApp', 'PDF sent'], ['Fatima Begum', 'Bill name change', 'Mehdipatnam', 'Website form', 'Review ⭐ 5'], ['Ravi Teja', 'Title verification', 'Gachibowli', 'Instagram ad', 'Upsell: EC']]],
]
const srcPill = (s) => `<span class="pill ${s === 'Website form' ? 'g' : s === 'WhatsApp' ? 'g' : s.includes('ad') ? 'b' : 'n'}">${s === 'WhatsApp' ? '💬 ' : s === 'Website form' ? '🌐 ' : s.includes('ad') ? '📣 ' : ''}${s}</span>`
const leads = shell('leads', 'Leads', `
<div style="flex:1;padding:22px 26px;display:flex;flex-direction:column;gap:18px;min-width:0">
  <div style="display:flex;align-items:center;gap:14px"><div class="h" style="font-size:24px">Leads</div><span style="color:#6b7785">Every enquiry from your website, WhatsApp and ads, in one place</span>
  <div style="margin-left:auto;display:flex;gap:8px">${['This week', 'All services', 'All districts'].map((f) => `<span class="pill" style="background:#fff;border:1px solid #e1e6eb;padding:8px 13px;color:#374151">${f} ▾</span>`).join('')}<span class="pill" style="background:#22c55e;color:#fff;padding:8px 14px">${svg('plus', 14)} Add lead</span></div></div>
  <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:14px">
    ${[['New leads this week', '76', '+18% vs last week', '#2563eb'], ['Replied in under 1 min', '98%', 'Auto-reply on WhatsApp', '#16a34a'], ['Paid requests', '31', '41% of leads', '#16a34a'], ['From website form', '44', '58% of leads', '#ea580c'], ['Documents delivered', '27', 'PDF via WhatsApp', '#7c3aed']].map(([l, v, s, c]) => `<div style="background:#fff;border:1px solid #e6eaee;border-radius:14px;padding:16px"><div style="color:#6b7785;font-size:13px">${l}</div><div style="font-family:Bricolage;font-size:32px;margin-top:4px;color:#0b1117">${v}</div><div style="font-size:12.5px;color:${c};font-weight:600">${s}</div></div>`).join('')}
  </div>
  <div style="flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:14px;min-height:0">
    ${cols.map(([name, c, count, items]) => `<div style="background:#eef1f4;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px;overflow:hidden">
      <div style="display:flex;align-items:center;gap:8px;font-weight:800"><span style="width:10px;height:10px;border-radius:50%;background:${c}"></span>${name}<span style="color:#6b7785;font-weight:600">${count}</span></div>
      ${items.map(([n, what, area, src, note], i) => `<div style="background:#fff;border-radius:12px;padding:12px;box-shadow:0 1px 2px rgba(0,0,0,.05)">
        <div style="display:flex;align-items:center;gap:9px"><div class="av" style="background:${colors[(i + name.length) % 7]};width:30px;height:30px;font-size:11px">${initials(n)}</div><b>${n}</b></div>
        <div style="margin-top:8px;font-size:13px;color:#374151">${what} · ${area}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">${srcPill(src)}<span style="font-size:12px;color:#6b7785;font-weight:600">${note}</span></div></div>`).join('')}
    </div>`).join('')}
  </div>
</div>`)

// ---------- 3. templates ----------
const tpls = [
  ['request_confirmation', 'Utility', 'g', 'Request received ✅ Service: {{1}} · Survey no: {{2}} · Village: {{3}} · Request ID: {{4}}', ['💳 Pay now', '📄 Track request'], '1,240'],
  ['payment_received', 'Utility', 'g', 'Payment of ₹{{1}} received for {{2}}. Request {{3}} is now in progress. We’ll update you here.', ['📄 Track request'], '1,108'],
  ['documents_ready', 'Utility', 'g', 'Your {{1}} is ready 📄 Download your certified copy below. Need anything else for this property?', ['📥 Download PDF', '⭐ Rate us'], '986'],
  ['title_check_offer', 'Marketing', 'b', 'Buying a plot or flat? Get title verification and a legal opinion before you pay the advance. 10% off this week.', ['🔍 Check a property'], '2,430'],
  ['login_otp', 'Authentication', 'o', '{{1}} is your JaaGa login code. For your security, do not share this code.', ['Copy code'], '3,612'],
]
const templates = shell('template', 'Templates', `
<div style="flex:1;padding:22px 26px;display:flex;flex-direction:column;gap:16px;min-width:0">
  <div style="display:flex;align-items:center;gap:14px"><div class="h" style="font-size:24px">Message templates</div><span style="color:#6b7785">Approved by Meta · ready to send from inbox, broadcasts and automations</span>
  <span class="pill" style="margin-left:auto;background:#22c55e;color:#fff;padding:8px 14px">${svg('plus', 14)} New template</span></div>
  <div style="display:flex;gap:8px">${[['All', 5], ['Utility', 3], ['Marketing', 1], ['Authentication', 1]].map(([f, n], i) => `<span class="pill" style="border:1px solid ${i ? '#e1e6eb' : '#22c55e'};background:${i ? '#fff' : '#22c55e'};color:${i ? '#4b5563' : '#fff'};padding:6px 12px">${f} · ${n}</span>`).join('')}</div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">
    ${tpls.map(([n, cat, c, body, btns, sent]) => `<div style="background:#fff;border:1px solid #e6eaee;border-radius:14px;padding:16px;display:flex;flex-direction:column">
      <div style="display:flex;align-items:center;gap:8px"><b style="font-family:ui-monospace,monospace;font-size:13.5px">${n}</b><span class="pill g" style="margin-left:auto">${svg('check', 13)} Approved</span></div>
      <div style="display:flex;gap:6px;margin-top:8px"><span class="pill ${c}">${cat}</span><span class="pill n">English</span><span class="pill n">Telugu</span></div>
      <div style="margin-top:12px;background:#efeae2;border-radius:12px;padding:12px"><div style="background:#fff;border-radius:10px;padding:10px 12px;font-size:13.5px;line-height:1.45">${body}${btns.map((b) => `<div style="margin:8px -12px -2px;border-top:1px solid #eee;padding-top:7px;text-align:center;color:#0284c7;font-weight:700;font-size:13px">${b}</div>`).join('')}</div></div>
      <div style="display:flex;justify-content:space-between;margin-top:12px;font-size:12.5px;color:#6b7785"><span>Sent: <b style="color:#1f2933">${sent}</b></span><span>Read rate: <b style="color:#16a34a">${[94, 91, 96, 78, 99][tpls.findIndex((t) => t[0] === n)]}%</b></span></div></div>`).join('')}
    <div style="border:2px dashed #cfd6dd;border-radius:14px;display:grid;place-items:center;color:#6b7785;text-align:center;padding:20px"><div>${svg('plus', 30)}<div style="font-weight:700;margin-top:6px">Add more templates</div><div style="font-size:13px">Offers, document reminders, feedback</div></div></div>
  </div>
</div>`)

// ---------- 4. broadcast ----------
const broadcast = shell('broadcast', 'Broadcasts', `
<div style="flex:1;padding:22px 26px;display:flex;gap:20px;min-width:0">
  <div style="flex:1;display:flex;flex-direction:column;gap:16px">
    <div style="display:flex;align-items:center"><div class="h" style="font-size:24px">Broadcasts</div><span class="pill" style="margin-left:auto;background:#22c55e;color:#fff;padding:8px 14px">${svg('plus', 14)} New broadcast</span></div>
    <div style="background:#fff;border:1px solid #e6eaee;border-radius:14px;padding:20px">
      <div style="display:flex;align-items:center;gap:10px"><b style="font-size:17px">Title check before you buy</b><span class="pill g">● Sent</span><span style="margin-left:auto;color:#6b7785;font-size:13px">Template: title_check_offer · Today 11:00 AM</span></div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:16px">
        ${[['Sent to', '1,850'], ['Delivered', '1,812 · 98%'], ['Read', '1,421 · 78%'], ['Requested a check', '96']].map(([l, v], i) => `<div style="background:${i === 3 ? '#e9f9ef' : '#f5f7f9'};border-radius:12px;padding:14px"><div style="color:#6b7785;font-size:13px">${l}</div><div style="font-family:Bricolage;font-size:26px;margin-top:4px;color:${i === 3 ? '#15803d' : '#0b1117'}">${v}</div></div>`).join('')}
      </div>
      <div style="margin-top:16px;height:10px;border-radius:99px;background:#eef1f4;overflow:hidden;display:flex"><div style="width:78%;background:#22c55e"></div><div style="width:20%;background:#86efac"></div></div>
      <div style="display:flex;gap:16px;margin-top:8px;font-size:12.5px;color:#6b7785"><span>🟩 Read</span><span>🟢 Delivered</span><span>⬜ Pending</span></div>
    </div>
    <div style="background:#fff;border:1px solid #e6eaee;border-radius:14px;overflow:hidden">
      <div style="display:grid;grid-template-columns:2fr 1.3fr 1fr 1fr 1fr;padding:12px 18px;background:#f5f7f9;font-size:12px;font-weight:800;color:#6b7785;letter-spacing:.06em"><span>CAMPAIGN</span><span>AUDIENCE</span><span>SENT</span><span>READ</span><span>STATUS</span></div>
      ${[['Title check before you buy', 'Leads · not converted', '1,850', '78%', ['g', 'Sent']], ['EC for property sellers', 'Past customers', '2,430', '74%', ['g', 'Sent']], ['Bulk legal opinion for builders', 'Builders & agents', '120', '—', ['o', 'Scheduled · Mon 10 AM']], ['Electricity bill name change', 'New flat owners', '640', '81%', ['g', 'Sent']]].map(([a, b, c, d, [k, s]]) => `<div style="display:grid;grid-template-columns:2fr 1.3fr 1fr 1fr 1fr;padding:14px 18px;border-top:1px solid #f0f2f4;align-items:center"><b>${a}</b><span style="color:#4b5563">${b}</span><span>${c}</span><span>${d}</span><span class="pill ${k}" style="justify-self:start">${s}</span></div>`).join('')}
    </div>
  </div>
  <div style="width:340px;display:flex;flex-direction:column;align-items:center">
    <div style="font-size:12px;font-weight:800;letter-spacing:.1em;color:#8b97a3;align-self:flex-start;margin-bottom:10px">CUSTOMER SEES</div>
    <div style="width:320px;height:640px;border-radius:44px;border:10px solid #1d232b;background:#efeae2;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.18)">
      <div style="background:#075e54;color:#fff;padding:30px 16px 12px;display:flex;align-items:center;gap:10px"><div class="av" style="background:#fff;color:#075e54;width:36px;height:36px">JG</div><div><b>JaaGa ✅</b><div style="font-size:12px;opacity:.8">Business account</div></div></div>
      <div style="padding:14px 12px">
        <div style="background:#fff;border-radius:12px;border-top-left-radius:3px;padding:10px 12px;font-size:13.5px;line-height:1.45;box-shadow:0 1px 1px rgba(0,0,0,.06)">
          <div style="height:120px;border-radius:8px;background:linear-gradient(135deg,#0ea5e9,#22c55e);display:grid;place-items:center;color:#fff;font-weight:800;font-size:18px;margin-bottom:8px;text-align:center">🏠 Check before<br>you buy</div>
          Hi Kavya, buying a plot or flat? Get <b>title verification and a legal opinion</b> before you pay the advance. <b>10% off</b> this week.
          <div style="text-align:right;font-size:11px;color:#7a8691">11:00 AM</div>
          <div style="margin:6px -12px -4px;border-top:1px solid #eee;padding:8px 0 4px;text-align:center;color:#0284c7;font-weight:700">🔍 Check a property</div>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:10px"><div style="background:#d9fdd3;border-radius:12px;border-top-right-radius:3px;padding:8px 12px;font-size:13.5px">Check a property<div style="text-align:right;font-size:11px;color:#7a8691">11:04 AM ✓✓</div></div></div>
        <div style="margin-top:10px;background:#fff;border-radius:12px;border-top-left-radius:3px;padding:8px 12px;font-size:13.5px;line-height:1.45">Great! Please share the survey number and village of the property 👇<div style="margin:6px -12px -2px;border-top:1px solid #eee;padding:7px 0 2px;text-align:center;color:#0284c7;font-weight:700">📝 Share details</div></div>
      </div>
    </div>
  </div>
</div>`)

;(async () => {
  fs.mkdirSync(out, { recursive: true })
  const b = await chromium.launch()
  const p = await b.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1.5 })
  for (const [name, html] of Object.entries({ '1-team-inbox': inbox, '2-leads-dashboard': leads, '3-message-templates': templates, '4-broadcasts': broadcast })) {
    await p.setContent(html, { waitUntil: 'networkidle' })
    await p.evaluate(() => document.fonts.ready)
    await p.screenshot({ path: path.join(out, `jaaga-${name}.png`) })
  }
  await b.close()
  console.log('done')
})()
