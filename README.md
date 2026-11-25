# umbrellacg.com

The Umbrella Consulting Group website, built with [Astro](https://astro.build). It's a static site: fast, secure and cheap to host.

## Pages

| URL | File |
|---|---|
| `/` | `src/pages/index.astro` |
| `/about.html` | `src/pages/about.astro` |
| `/services.html` | `src/pages/services.astro` |
| `/us-cpa-firms.html` | `src/pages/us-cpa-firms.astro` |
| `/erp.html` | `src/pages/erp.astro` |
| `/esg.html`, `/digital.html`, `/industries.html` | `src/pages/*.astro` |
| `/insights.html` and `/insights/<slug>.html` | articles in `src/content/insights/*.md` |
| `/free-check.html` | `src/pages/free-check.astro` |
| `/contact.html` | `src/pages/contact.astro` |

The URLs end in `.html`, like the old site, so existing links keep working.

Contact details, offices and the menu live in `src/data/site.js`.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Go live on Netlify (about 15 minutes)

1. In Netlify, choose **Add new site → Import from Git**, then pick this repository. The build settings come from `netlify.toml`.
2. **Domain:** add `umbrellacg.com` and `www.umbrellacg.com` under **Domain management**. Then, at your domain registrar, either:
   - point the A record and `www` CNAME to Netlify, as Netlify shows you, or
   - switch the nameservers to Netlify DNS.

   ⚠️ **Do not change or delete the MX, SPF, DKIM or autodiscover records.** They run the info@umbrellacg.com mailbox. If you move to Netlify DNS, copy every existing record across first.
3. **HTTPS:** Netlify issues the certificate automatically after DNS updates.
4. **Editor for staff:** in Netlify, go to **Site configuration → Identity** and enable it. Set registration to **Invite only**, and under **Services** enable **Git Gateway**. Then invite the people who will edit. They log in at `umbrellacg.com/admin` to add Insights articles, with no code needed.

## Forms

The contact form and the free tax check post to an n8n webhook (`formEndpoint` in `src/data/site.js`). Each enquiry is added to the UCG leads Google Sheet. No form data is stored on the website.

## Analytics

Paste the Google Analytics 4 and LinkedIn Insight Tag snippets into `src/layouts/Base.astro`, where the comment marks the spot.

## Content rules

- US pages name **Ali Irfan & Co. Chartered Accountants, under the brand Umbrella Consulting Group**.
- Gulf pages name **Umbrella for Business Consultancy W.L.L.**
- Screens and videos of Umbrella ERP use **sample data only**, with no client names.

## Photos and motion

- City photos (Doha, Islamabad) are free under the [Unsplash License](https://unsplash.com/license) and load from Unsplash's image CDN. Links are in `src/data/site.js`. To self-host, download each one into `public/images/` and change the URL.
- Animations respect the visitor's "reduce motion" setting. The world map is `public/images/world-dots.svg`.

## Free tools and chat assistant

- `/tools.html` lists every calculator. `/pakistan-tax-calculator.html` covers salaried, business and rental income for tax year 2027 (Finance Act 2026 rates, in the `SAL27`, `BIZ` and `RENT` tables at the bottom of the page). Update those tables after each budget.
- `/gratuity-calculator.html` gives the Qatar and UAE end-of-service minimum.
- The chat assistant (`src/components/ChatBot.astro`) answers from a built-in list of topics and sends enquiries to the same n8n webhook as the contact form, with `tool_label` "Website chat". It uses no AI service, so it has no running cost.
