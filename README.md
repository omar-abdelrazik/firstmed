# 3MA Medical Supplies Group website

Bilingual static website for 3MA Medical Supplies Group (مجموعة 3MA للمستلزمات الطبية), an Egyptian medical supplies group: manufacturing, supply, import and export.
Arabic pages live at the root (the site opens in Arabic) and English pages under `/en/`. Old `/ar/…` links redirect to the root (see `vercel.json`). Each language is written for its own reader, not translated. The site opens in the light theme; a visitor's own switch to dark is remembered.

## Pages

| Page | What it is for |
|---|---|
| `index.html` | The group: what it does, its products, coverage of Egypt, clients, direction. |
| `manufacturing.html` | The factory and every item it makes, by size, box and carton (as in the catalogue). |
| `services/supply.html` | Who we supply, the supply request form (routed to the sales manager for the chosen region), the coverage map. |
| `services/import.html` | Importing items outside our range, and the import request form. |
| `services/export.html` | The export range with packing data, the export department lines, and the export enquiry form. |
| `products.html` | The full range, with the to-scale size charts. |
| `services/enterprises.html`, `government.html`, `partners.html`, `oem.html` | Supply terms by buyer, and private label. |
| `about.html`, `faq.html`, `contact.html` | The group, answers, and every contact route. |

## What's where

| Path | What it is |
|---|---|
| `index.html`, `services/…`, `en/…` | Generated pages. **Don't edit by hand**: change the templates and rebuild. |
| `tools/templates/` | Page templates. Both languages sit side by side: `t("English", "عربي")`. |
| `tools/site_data.py` | Activities, products, sizes and packing, regions and numbers, export lines, clients (English/Arabic pairs). |
| `tools/build.py` | The generator. Also writes `sitemap.xml` and `robots.txt`, and draws the QR codes. |
| `tools/make_map.py`, `tools/egypt_map.json` | The coverage map of Egypt (Natural Earth outline) and the region cities placed on it. |
| `assets/css/site.css` | Design system: colours from the logo, Alexandria + IBM Plex type, light/dark themes, RTL through logical properties. |
| `assets/js/site.js` | Theme, menu, activity tabs, size switcher, the coverage map highlight, and the request forms (they compose a WhatsApp message or an email and store nothing). |
| `assets/img/` | Brand, hero, catalogue product photos and cut-outs. Client logos go in `assets/img/clients/`. |
| `docs/brand-voice.md` | How we write in English and Arabic. |
| `docs/to-confirm.md` | Facts the owners still need to confirm before anything new is claimed. |

## Edit and rebuild

```bash
pip install jinja2 pillow segno
python3 tools/build.py
```

Commit the generated pages together with the template change.

- **A client logo:** put the file in `assets/img/clients/` and set `"logo": "img/clients/<file>"` on that client in `CLIENTS` (`tools/site_data.py`). Only with the client's approval.
- **A region or a number:** edit `REGIONS` or `EXPORT` in `tools/site_data.py`. The cards, the QR codes and the request forms all follow. If you add a region, add its cities too and re-run `tools/make_map.py`.

## Check every screen size

After a layout change, serve the site and run the audit. It loads every page at phone, landscape-phone, tablet, laptop and monitor sizes (280 to 2560 px wide) and reports overflow, clipped or colliding text, tap targets under 24 px, small type, stretched or blurry images, headlines below the first screen, and whether the menus fit.

```
python3 -m http.server 8765 --bind 127.0.0.1 &
python3 tools/responsive_audit.py            # add --quick for 8 sizes only
```

Layout ranges in `assets/css/site.css`: phones up to 599 px, tablets 600 to 1100 px, the menu button shows up to 1340 px (the full menu needs the width), phones held sideways are caught by `(orientation: landscape) and (max-height: 500px)`, and monitors from 1800 px get a wider page and slightly larger type.

## Publish

The live site is deployed from `main` (Vercel). Pushing to `main` updates it.
Canonical links, hreflang, the sitemap and the link-preview image use `SITE_URL` in `tools/site_data.py`, currently `https://3ma-medical.vercel.app` (the old firstmed.vercel.app still serves the site). Change it to `https://3ma-medical.com` once that domain is registered and serves the site, then rebuild.

## Content rules (they apply to every edit)

1. Only publish what we can prove. Write goals as goals.
2. No certificate badges. The line is: we meet the requirements and hold the licences and certificates our work needs; copies on request.
3. Product names exactly as printed on each box. Nothing is described as sterile or non-sterile. No shelf-life claims. No prices.
4. Each language page is written entirely in its own language. Never put a translation next to a title.
5. Area sales managers are «مدير مبيعات» + region, never «مندوب». Export contacts carry no personal name.
6. Arabic sizes follow normal right-to-left order (write «10 × 18 سم»).
