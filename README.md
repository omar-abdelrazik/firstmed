# 3MA Medical Supplies Group website

Bilingual website for 3MA Medical Supplies Group (مجموعة 3MA للمستلزمات الطبية), an Egyptian medical supplies group: manufacturing, supply, import and export.
Built with Next.js (App Router, TypeScript). Arabic pages live at the root (the site opens in Arabic) and English pages under `/en`. Each language is written for its own reader, not translated. The site opens in the light theme; a visitor's own switch to dark is remembered.

## Pages

| Address (Arabic; English adds `/en`) | What it is for |
|---|---|
| `/` | The group: what it does, its products, coverage of Egypt, clients, direction. |
| `/manufacturing` | The factory and every item it makes, by size, box and carton (as in the catalogue). |
| `/services/supply` | Who we supply, the supply request form (routed to the sales manager for the chosen region), the coverage map. |
| `/services/import` | Importing items outside our range, and the import request form. |
| `/services/export` | The export range with packing data, the export department lines, and the export enquiry form. |
| `/products` | The full range, with the to-scale size charts. |
| `/services/enterprises`, `/services/government`, `/services/partners`, `/services/oem` | Supply terms by buyer, and private label. |
| `/about`, `/faq`, `/contact`, `/services` | The group, answers, every contact route, and the four activities. |

Addresses of the old static site (`/products.html`, `/en/services/supply.html`, `/ar/…`) redirect permanently to these. Unknown addresses get a 404 page in the right language. Both are written into `out/` by `scripts/finish-export.mjs`.

## What's where

| Path | What it is |
|---|---|
| `lib/data.ts` | Activities, products, sizes and packing, regions and numbers, export lines, clients. Every visible string is a pair: `[English, Arabic]`. |
| `lib/pages.ts` | The list of pages, which menu item each lights up, and which pages have no contact band or phone dock. |
| `views/` | One file per page: its content in both languages, side by side as `t("English", "عربي")`, and its title and description. |
| `app/(ar)/…`, `app/(en)/en/…` | The routes. Each is a few lines that render a view in one language. Each language has its own root layout (`<html lang dir>`). |
| `components/` | Header, footer, contact band and dock (`Chrome.tsx`), product cards, the size charts, the activity tabs, the coverage map and sales managers, and the request forms (they compose a WhatsApp message and store nothing). |
| `app/styles/site.css` | Design system: colours from the logo, Alexandria + IBM Plex type, light/dark themes, RTL through logical properties. |
| `public/assets/img/` | Brand, hero, catalogue product photos and cut-outs. Client logos go in `public/assets/img/clients/`. |
| `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts` | Titles, canonical links, hreflang, link previews, structured data, the sitemap and robots.txt. |
| `scripts/make_map.py`, `lib/egypt-map.json`, `lib/map.ts` | The coverage map of Egypt (Natural Earth outline and the Nile). Region cities come from `lib/data.ts`. |
| `docs/brand-voice.md` | How we write in English and Arabic. |
| `docs/to-confirm.md` | Facts the owners still need to confirm before anything new is claimed. |

## Edit and preview

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # exports the whole site as files in out/ (also measures every image and makes its small copies)
npm run preview    # serves out/ the way Cloudflare does, at http://localhost:8787
```

- **Text on a page:** edit its file in `views/`. Both languages sit side by side.
- **A product, size or packing figure:** edit `PRODUCTS` in `lib/data.ts`. The cards, size charts, export table and request forms all follow.
- **A client logo:** put the file in `public/assets/img/clients/` and set `"logo": "img/clients/<file>"` on that client in `CLIENTS` (`lib/data.ts`). Only with the client's approval.
- **A region or a number:** edit `REGIONS` or `EXPORT` in `lib/data.ts`. The cards, the QR codes and the request forms all follow. A new region also needs its cities and a label position on the map (`LABELS` in `components/Coverage.tsx`).
- **A new image:** put it under `public/assets/img/`; its width and height are measured, and its small copies for phones made, at the next build.

## Check every screen size

After a layout change, build and run the site, then run the audit. It loads every page at phone, landscape-phone, tablet, laptop and monitor sizes (280 to 2560 px wide) and reports overflow, clipped or colliding text, tap targets under 24 px, small type, stretched or blurry images, headlines below the first screen, and whether the menus fit.

```
npm run build && npm start &
python3 scripts/responsive_audit.py            # add --quick for 8 sizes only
```

Layout ranges in `app/styles/site.css`: phones up to 599 px, tablets 600 to 1100 px, the menu button shows up to 1340 px (the full menu needs the width), phones held sideways are caught by `(orientation: landscape) and (max-height: 500px)`, and monitors from 1800 px get a wider page and slightly larger type.

## Publish

The live site is https://3mamedical.com, on Cloudflare (Worker `3ma-medical`, settings in `wrangler.jsonc`). It is plain files: no code runs on a server, so there is nothing to patch or restart.
Cloudflare builds it from this repository: pushing to `main` runs `npm run build` and then `npx wrangler deploy`; any other branch gets a preview address.

The domain is on Cloudflare too. The route `3mamedical.com/*` in `wrangler.jsonc` answers every address on it, so its DNS record (proxied) still names Vercel but nothing is asked there. Switching that record to "DNS only" would send visitors back to the copy on Vercel.
`www.3mamedical.com` goes to the same page without www. That is not in this repository: it is a Redirect Rule in the Cloudflare dashboard ("www to 3mamedical.com") and a proxied `www` record, AAAA `100::`, which only exists so the rule can answer.

The site moved from Vercel on 24 Dec 2026, because Vercel's free plan is for personal, non-commercial use. The Vercel project stays only for the two earlier addresses, 3ma-medical.vercel.app and firstmed.vercel.app: `vercel.json` sends every page there to the same page on 3mamedical.com, so links printed in catalogues keep working. Do not delete that project.
Canonical links, hreflang, the sitemap and the link-preview image use `SITE_URL` in `lib/data.ts`: `https://3mamedical.com`.

## Content rules (they apply to every edit)

1. Only publish what we can prove. Write goals as goals.
2. No certificate badges. The line is: we meet the requirements and hold the licences and certificates our work needs; copies on request.
3. Product names exactly as printed on each box. Nothing is described as sterile or non-sterile. No shelf-life claims. No prices.
4. Each language page is written entirely in its own language. Never put a translation next to a title.
5. Area sales managers are «مدير مبيعات» + region, never «مندوب». Export contacts carry no personal name.
6. Arabic sizes follow normal right-to-left order (write «10 × 18 سم»).
