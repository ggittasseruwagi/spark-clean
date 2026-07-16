# Spark Clean Website — Setup Guide

Two files make up the site (`index.html`, `blog.html`) plus one backend script
(`Code.gs`) that connects your quote form to your Google Sheet. No build step,
no dependencies — just static files.

---

## 1. Connect the quote form to your Google Sheet

1. Open your Sheet: https://docs.google.com/spreadsheets/d/1R9lIywbYVORG1bHJNf7g4SpXpHXbdowrR9eitQKb-RM/edit
2. Rename (or add) a tab called **Leads** — this is where new rows will land.
   *(If you keep the old columns from before, that's fine — the script creates
   its own "Leads" tab with the full header row automatically the first time
   it runs, so nothing existing gets overwritten.)*
3. Go to **Extensions → Apps Script**.
4. Delete the placeholder code and paste in everything from `Code.gs`.
5. Click **Deploy → New deployment**.
   - Click the gear icon next to "Select type" → choose **Web app**.
   - Description: `Spark Clean lead intake`
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy**.
6. The first time, Google will ask you to authorise the script — click through
   (it's your own script acting on your own Sheet, so this is expected).
7. Copy the **Web app URL** it gives you (ends in `/exec`).

## 2. Wire that URL into the site

Open `index.html`, find this near the top of the `<script>` block:

```js
const SPARK_CLEAN_CONFIG = {
  APPS_SCRIPT_URL: "PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE",
  ...
```

Replace the placeholder with the URL you copied. Save.

Until you do this, the form will show a friendly warning instead of silently
failing — so you'll know right away if it's not wired up yet.

## 3. Confirm the pricing numbers

Still in `index.html`, search for `PRICING DATA`. The three tables
(Kempton Park / Midrand / Sandton) are currently **placeholder numbers**
scaled off your original flat price list. Edit them to your real rates
before the site goes live — this is the one thing on the whole site that
directly affects your margin, so it's worth double-checking line by line.

## 4. Swap in real testimonials

In `index.html`, search for `TESTIMONIALS`. There are 3 sample reviews
written in the same style as the Trustindex card you shared. Replace the
name, quote, and area with real Google reviews as they come in.

## 5. Deploy to GitHub Pages

1. Push `index.html`, `blog.html` to your GitHub repo (root, or a `/docs`
   folder — your call).
2. Repo → Settings → Pages → set the source branch/folder.
3. GitHub gives you a live URL within a minute or two.
4. Optional: point your own domain at it via a `CNAME` file + DNS record.

## 6. Test end-to-end before sharing the link

1. Open the live site on your phone.
2. Fill in the quote form with test details and submit.
3. Check your Sheet — a new row should appear within a few seconds.
4. Check your inbox — you should get a notification email (this is on by
   default; turn it off by setting `SEND_EMAIL_NOTIFICATIONS = false` in
   `Code.gs` if you don't want it).
5. Confirm the WhatsApp button opens with your number pre-filled.

## What's already wired up

- ✅ Mobile-first, responsive down to small phones
- ✅ Area-based pricing (tap an area card or a pricing tab)
- ✅ Conditional form fields (bedrooms vs. office size, once-off vs. recurring)
- ✅ Water & electricity availability captured on every lead, matching the
  top ribbon's promise — flows straight into your Sheet
- ✅ "Before We Arrive" section explaining site requirements in plain language
- ✅ Illustrated scene gallery (kitchen / bathroom / office / living room) —
  brand-matched vector art, not stock photos (see note below)
- ✅ Spam honeypot on the form
- ✅ WhatsApp deep-links (header, sticky mobile bar, hero, form success)
- ✅ Blog with 3 launch posts, linked from the homepage
- ✅ Brand colours pulled directly from your logo (`#272C32` navy, `#52AE59` green)
- ✅ Accessible focus states, reduced-motion support, semantic HTML
- ✅ SEO: meta description, canonical tags, Open Graph + Twitter card previews,
  `LocalBusiness` structured data (JSON-LD), `robots.txt`, `sitemap.xml`

## On the gallery images

Rather than hotlink stock photography (licensing on "free" cleaning photos is
often murkier than it looks, and links break over time), I built custom
illustrated scenes in your brand's own line-art style. They'll never break,
never need attribution, and sit consistently next to your logo. If you send
through 3-4 real photos of your team or finished jobs later, those are worth
more than any stock photo for trust — swap them into the `#gallery` section
in `index.html` (each tile is clearly commented) whenever you have them.

## New files in this update

- `robots.txt` — tells search engines they're allowed to crawl the site
- `sitemap.xml` — lists your pages for Google Search Console
- `og-image.png` — the image shown when your site is shared on WhatsApp/
  Facebook/LinkedIn; keep it in the same folder as `index.html`

**Before deploying:** open `index.html` and `robots.txt`/`sitemap.xml` and
replace every `sparkclean.co.za` placeholder with your real domain (or your
`yourname.github.io/reponame` URL if you're not using a custom domain yet).
Also submit `sitemap.xml` to Google Search Console once live — that's what
actually gets you indexed quickly rather than waiting for Google to find you.

## Still needs your input before launch

- [ ] Real pricing numbers per area
- [ ] Real testimonials/reviews
- [ ] Apps Script URL pasted in
- [ ] Replace `sparkclean.co.za` placeholder domain throughout
- [ ] Confirm business hours in the JSON-LD block (currently Mon-Sat 07:00-17:00)
- [ ] Decide if you want Meta Pixel / Google Ads conversion tracking added
      (easy to add now that submissions happen via `fetch()` on your own page)
