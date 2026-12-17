# Dayline SEO

People-first public pages for a personal daily operating system. We do not keyword-stuff, invent reviews, or generate thin keyword pages.

## Commercial job

- Who: individuals who want a visual day (tasks, events, notes) without a heavy project tool
- Intent: “daily planner / today view / visual day OS” → try Dayline in the browser
- Action: open Today, capture work, place it on the day

## What is public

Indexable (see `INDEXABLE_RESTS` in `src/domains/marketing/seo-copy.ts`):

- `/[locale]` Today (home)
- `/[locale]/inbox`
- `/[locale]/calendar`
- `/[locale]/upcoming`
- `/[locale]/projects`
- `/[locale]/notes`
- `/[locale]/sometime`
- `/[locale]/brain-dump`
- `/[locale]/search`
- `/[locale]/more`

Private / app (noindex, not in sitemap):

- `/[locale]/bookmarks` (personal links; in the app under More)
- `/[locale]/calendars` and other non-listed rests
- unknown paths use 404 copy with `noindex, follow`

Local data stays in the browser (`dayline.local.v1`). Public marketing HTML must never render another person’s tasks or notes.

## Locales

From `src/i18n/config.ts` (`SUPPORTED_LOCALES`):

`en`, `ar`, `ur`, `ja`, `de`, `fr`, `hi`, `bn`, `tr`, `es`, `id`, `ko`, `zh`, `ru`.

- RTL: `ar`, `ur`
- Mandarin URL segment is `zh`; `html lang` and hreflang use `zh-Hans` via `htmlLang()`
- `localePrefix: "always"`, `localeDetection: false` so crawlers are not bounced by `Accept-Language`
- `x-default` points at the English (`en`) URL for the same rest

## Technical checks

| Item                                                   | Where                                                    |
| ------------------------------------------------------ | -------------------------------------------------------- |
| Titles, descriptions, canonical, hreflang, OG, Twitter | `buildMetadata` in `seo-metadata.ts`                     |
| robots.txt                                             | `src/app/robots.ts` → `/robots.txt`                      |
| sitemap                                                | `src/app/sitemap.ts` → `/sitemap.xml`                    |
| Organization + WebSite + FAQ                           | homepage JSON-LD in `jsonLd`                             |
| Breadcrumbs                                            | public rests + schema                                    |
| Locale URLs                                            | `localePrefix: "always"`, `localeDetection: false`       |
| 404                                                    | unknown routes use Next `not-found` / 404 SEO copy       |

Canonical origin: `NEXT_PUBLIC_SITE_URL`, then the Vercel project host, then `http://localhost:3000`. Do not hardcode `dayline.vercel.app` — that domain is a different app.

WebSite / SoftwareApplication JSON-LD `inLanguage` uses BCP 47 via `htmlLang` (so `zh-Hans`, not bare `zh`). Private or unknown rests stay `noindex`.

Do not claim ranking guarantees. SEO copy must match the product: see today, place the work, keep events fixed.

## After a production domain exists

1. Set `NEXT_PUBLIC_SITE_URL` to the real origin (no trailing slash).
2. Optional: `NEXT_PUBLIC_GSC_VERIFICATION` for Search Console HTML-tag verification.
3. Open `https://YOUR_DOMAIN/robots.txt` and `https://YOUR_DOMAIN/sitemap.xml` and confirm they match this doc.
4. Add the property in [Google Search Console](https://search.google.com/search-console) and submit the sitemap.
5. Add the site in [Bing Webmaster Tools](https://www.bing.com/webmasters) and submit the same sitemap.
6. If you add analytics, keep it product-light; do not send other users’ local day data to ad networks.

## Validation

```bash
npm run validate:seo
```

## QA matrix (manual)

Visit each locale home (`/en`, `/ar`, `/ur`, `/ja`, `/de`, `/fr`, `/hi`, `/bn`, `/tr`, `/es`, `/id`, `/ko`, `/zh`, `/ru`) plus `/en/inbox`, `/en/calendar`, `/en/more`.

Confirm `hreflang` includes every supported language (`zh-Hans` for Mandarin) plus `x-default` pointing at `/en…`. Sitemap URLs must include every locale for each indexable rest.

Check title, description, one H1, visible copy, `dir`, and that Bookmarks is not in the sitemap.
