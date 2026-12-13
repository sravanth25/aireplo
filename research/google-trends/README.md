# Google Trends → blog posts

How Aireplo turns what India is searching for into blog posts that bring visitors.

## 1. Export from Google Trends
1. Open trends.google.com, set **India** and the time range (past day, 7 days or 30 days).
2. Search a broad topic close to Aireplo: `AI`, `WhatsApp`, `Instagram`, `social media marketing`, `chatbot`, `digital marketing`.
3. Download the four CSVs under "Related topics" and "Related queries" (top and rising).
4. Save them here in a dated folder, e.g. `2026-12-13/top-queries.csv`.

## 2. Pick topics
Keep only searches a business owner might make and that connect to something Aireplo does:

| Trend | Connects to |
|---|---|
| ai video, ai video generator, flow ai | AI studio, AI-run Meta ads |
| ai photo, ai photo editor | AI studio, social posting |
| ai prompt | social media hub, AI ads |
| ai agent, ai chat, meta ai | WhatsApp AI agent |
| whatsapp, instagram, facebook ads | WhatsApp API, social hub, Meta ads |

Skip celebrity, entertainment and consumer-only searches (e.g. "character ai", "suno ai").

## 3. Write the post
Posts live in `src/content/ai-guides.ts` (AI and social topics) or `src/content/guides.ts` (WhatsApp API topics). Each post needs:
- `title` under 60 characters and `description` under 160, using the trending phrase naturally
- a practical, India-specific angle, ending with how Aireplo helps (a callout and the `cta`)
- 3–4 FAQs (they become FAQ results in Google), `related` links to other guides, and `sources` for any fact or price
- no made-up numbers, prices or tool features: check anything that can change

New posts appear automatically on /blog (newest first), in the sitemap, the RSS feed (/blog/rss.xml), llms.txt and as markdown copies. Run `node scripts/og-images.mjs` to make their share images.

After the deploy is live, run `npm run indexnow` so Bing (used by ChatGPT search and Copilot) picks the new posts up within hours, and use Search Console's URL inspection → Request indexing for Google (used by Gemini).

## Posts from this folder
- 2026-12-13: AI video ads for business · AI product photos & posters · WhatsApp AI agent for business · 40 AI prompts for social media posts
