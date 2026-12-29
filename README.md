# 3MA Medical Supplies Group website

Bilingual website for 3MA Medical Supplies Group (مجموعة 3MA للمستلزمات الطبية), an Egyptian medical supplies group: manufacturing, supply, import and export.
Built with Next.js (App Router, TypeScript). Arabic pages live at the root (the site opens in Arabic) and English pages under `/en`. Each language is written for its own reader, not translated.

The look is the same calm system as the group's ERP, in the colours of the logo: a pale page, white cards, thin lines and light weights, lighter still on a phone, where everything is close together. Green (`#009A4E` in the logo, deeper where text stands on it) carries the brand, and every button that moves an order on is the same deep green as the header's. Orange (`#F37023`) is kept for small marks: the size that was chosen, the product on show, how many items wait in the order. The home page opens on the logo's green, melting into the page, with the logo as a watermark; inner pages open on the same green at its palest. Nearly all visitors come on a phone, so every page is made for a phone first: four places and "More" in a bar at the bottom, details in sheets that rise from below, and an order form of two short steps. A laptop gets the same parts with more columns.

## Pages

| Address (Arabic; English adds `/en`) | What it is for |
|---|---|
| `/` | The group's name and promise with the products passing one at a time and the clients right under them, all on the first screen; then the products, the Right Pro sizes with the box, pouch and piece of each, and the way to everything else. |
| `/supply` | Supply, introduced: who we supply, a page for each. |
| `/hospitals`, `/clinics`, `/pharmacies`, `/tenders`, `/traders` | One page for each kind of buyer, short enough to print in an advert: what we offer them, clients, products and the way from a first request to the delivery (`STEPS` in `lib/data.ts`). The form opens on their kind; pharmacies and traders can ask for their price list. |
| `/manufacturing` | The factory, how each piece is packed and labelled, what it makes, visits and private label. |
| `/services/supply` | The order form, first thing on the page. An item always starts as a carton, here and on every product, with the box and the sample beside it. Only the button «اطلب عينات» on the pages for hospitals and tenders opens the form with samples first (`?samples=1`, `asks` in `lib/nav.ts`). Samples ask for the quantities needed, because the quotation is worked out on them. The governorate decides which sales manager follows the order. |
| `/services/import` | Importing items outside our range, and the import request form. |
| `/services/export` | The export enquiry form, the export department's lines, and packing data with each product on its own shade. The enquiry is an order of its own: what was chosen for Egypt never shows here, nor the other way round (`baskets` in `lib/basket.ts`). |
| `/products` | The full range, and the sizes and packing of every item in one table. |
| `/products/right-pro`, `/pads`, `/eye-pad`, `/swab`, `/fabric-roll` | One product: its sizes on one line, the box, pouch and piece of the size that is touched, what a carton holds, the button that adds it to the order, uses and benefits. |
| `/services/oem` | Private label. |
| `/about`, `/faq`, `/contact`, `/services` | The group, answers, the regions and the export department with a button to call and one to write, and the four services. |
| `/privacy` | What is kept when an order is sent, and how it is used. It says what the site really does: a tag for adverts or statistics changes it. |

What we do and who we supply stand together under «خدماتنا» in a laptop's header. A phone has no such group: "More" opens nine icons, as Omar chose them (29 Dec 2026). Both lists are in `lib/nav.ts`.

The footer says who the company is: one line, the commercial register with the office that keeps it, the group's pages on other sites (`SOCIAL` in `lib/data.ts`; a new one is a line there and its mark in `components/Social.tsx`), and the sales number of each region, which is nowhere else. No street address.

What the factory holds (`LICENCES` in `lib/data.ts`) is always the last part of a page, before the footer: on the home page, after the order steps on `/supply` and the buyers' pages, and on `/manufacturing` and `/services/export`. It is a strip of logos and never a paragraph. Its logos pass in the same slow line as the clients', so the two never stand next to each other. After an order the visitor gets two icons, WhatsApp and call, that lead to the region he chose.

Addresses of the old static site (`/products.html`, `/en/services/supply.html`, `/ar/…`) redirect permanently to these. The pages `/services/enterprises`, `/services/government` and `/services/partners` became `/supply`, `/tenders` and `/traders` and redirect to them (`MOVED` in `lib/pages.ts`). Links printed in earlier price lists still work: `/products#right-pro` opens that product's page, and `/services/supply?add=right-pro:10x18#request` opens the form with the item in it. Unknown addresses get a 404 page in the right language. Both are written into `out/` by `scripts/finish-export.mjs`.

The first screen of the home page holds the group's name, the products and the clients' logos on every phone and laptop from 390 × 660 up: the photo is as tall as the window leaves room for (`--tall` in `app/styles/site.css`). The products change every 2.8 seconds (`STAY` in `components/Hero.tsx`), and only the pause button stops them. The logo, «الرئيسية» and every other link of the header, the phone's bar and the footer go to the top of their page, also when it is the page already open (`components/Go.tsx`).

## What's where

| Path | What it is |
|---|---|
| `lib/data.ts` | Activities, products, sizes and packing, regions and numbers, export lines, clients. Every visible string is a pair: `[English, Arabic]`. |
| `lib/pages.ts`, `lib/nav.ts` | The list of pages, and what the header, the phone's bar and the footer lead to. |
| `lib/places.ts` | Governorates with the region that follows each one, and the countries of the export form. |
| `lib/basket.ts` | What a visitor has chosen so far, one order for Egypt and one for export, kept on their own device only. |
| `lib/send.ts`, `worker/index.ts` | Sending an order with what the visit says about it, and the small program on Cloudflare that takes it. |
| `views/` | One file per page: its content in both languages, side by side as `t("English", "عربي")`, and its title and description. |
| `app/(ar)/…`, `app/(en)/en/…` | The routes. Each is a few lines that render a view in one language. Each language has its own root layout (`<html lang dir>`). |
| `components/` | The frame around every page (`Frame.tsx`, `Header.tsx`), the blocks pages are made of (`blocks.tsx`), the top of the home page (`Hero.tsx`), sheets and fields (`Sheet.tsx`, `fields.tsx`), a product with its sizes and the button that orders it (`Buy.tsx`, `SizeChart.tsx`), the regions, the map and clients (`People.tsx`), and the forms (`OrderClient.tsx`, `ImportForm.tsx`, and what they share in `person.tsx`). |
| `app/styles/site.css` | The whole design system: colours, Manrope for digits and Latin letters with IBM Plex Sans Arabic, phones first, RTL through logical properties. |
| `public/assets/img/` | Brand, hero and catalogue product photos. `cut/` holds the same product photos lifted off their background, for the home page and the tiles (`cut` in `PRODUCTS`). Client logos go in `clients/`. |
| `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts` | Titles, canonical links, hreflang, link previews, structured data, the sitemap and robots.txt. |
| `scripts/make_map.py`, `lib/egypt-map.json`, `lib/map.ts` | The coverage map of Egypt (Natural Earth outline and the Nile). Region cities come from `lib/data.ts`. |
| `docs/brand-voice.md` | How we write in English and Arabic. |
| `docs/facts.md` | Where the facts on the site come from, and what it does not claim. |

## Edit and preview

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # exports the whole site as files in out/ (also measures every image and makes its small copies)
npm run preview    # serves out/ the way Cloudflare does, at http://localhost:8787
```

- **Text on a page:** edit its file in `views/`. Both languages sit side by side.
- **A product, size or packing figure:** edit `PRODUCTS` in `lib/data.ts`. The cards, pages, size charts, tables and forms all follow. A new product also needs its page in `lib/pages.ts` and its code in the ERP (`shared/orders.ts` there), or its orders arrive without it.
- **A client logo:** put the file in `public/assets/img/clients/` and set `"logo": "img/clients/<file>"` on that client in `CLIENTS` (`lib/data.ts`). Only with the client's approval.
- **Words on the buttons and in the steps:** «اطلب عرض سعر» and «اطلب عينات» (`lib/nav.ts`), and four steps for each kind of buyer. They follow what Arabic suppliers with the same process write: choose, send, receive the quotation, receive the goods. The order's number is a result, not a step. Tenders are entered by 3MA, so no page asks for one to be sent.
- **A region or a number:** edit `REGIONS` or `EXPORT` in `lib/data.ts`. The footer, the contact page and the forms all follow. A new region also needs its cities, a label position on the map (`LABELS` in `components/People.tsx`) and its governorates in `lib/places.ts`.
- **A new image:** put it under `public/assets/img/`; its width and height are measured, and its small copies for phones made, at the next build.

## Check every screen size

After a layout change, build and run the site, then run the audit. It opens the sheets and fills the order form too. It loads every page at phone, landscape-phone, tablet, laptop and monitor sizes (280 to 2560 px wide) and reports overflow, clipped or colliding text, tap targets under 24 px, small type, stretched or blurry images, headlines below the first screen, and whether the header's menu fits.

```
npm run build && npm run preview &
python3 scripts/responsive_audit.py            # add --quick for ten sizes only
```

Layout ranges in `app/styles/site.css`: phones up to 639 px, tablets from 640 px (two columns, sheets become windows), laptops from 1000 px (the header's menu, the order beside its summary). A phone held sideways is caught by its height.

## Orders

An order from any form is recorded first, and only then does the visitor see its number and a button for WhatsApp:

1. The form sends it to `/api/order` on this site. `worker/index.ts` checks it against the site's own lists and refuses anything that did not come from our pages.
2. It is handed to the group's ERP (Worker `3ma-erp`) over a service binding. That is a private wire between two Workers of the same Cloudflare account: the ERP has no address for it on the internet, and this repository holds nothing of the ERP.
3. The ERP keeps it, gives it a number, and tells the administration at once. The follow-up happens there, on «طلبات الموقع».

If any of this fails, nothing the visitor wrote is lost: the form offers to send the same order on WhatsApp.

Every order also says where it came from («جاء من» in the ERP): the advert's `utm_…` tags, or the site the visitor came from, and the page the visit opened on. So an advert for pharmacies links to `https://3mamedical.com/pharmacies?utm_source=facebook&utm_campaign=january`, and its orders arrive as `facebook / january / pharmacies`. An advert without tags is still known by the platform's own mark (`fbclid`, `gclid`, `ttclid`).

What a visitor chooses stays on their own device until it is sent. Names and phone numbers are never kept on the device, and the site has no database of its own.

To try it on a computer, run the ERP's copy (`npm run dev` there) beside `npm run preview` here; the two find each other. Without the ERP's copy the form falls back to WhatsApp.

## Publish

The live site is https://3mamedical.com, on Cloudflare (Worker `3ma-medical`, settings in `wrangler.jsonc`). It is plain files, and one small program that takes orders (`worker/`).
Cloudflare builds it from this repository: pushing to `main` runs `npm run build` and then `npx wrangler deploy`; any other branch gets a preview address.
The binding to the ERP needs the ERP's own update to be live first: when both change, publish `3ma-erp` before this.
For the few seconds a new version needs to reach all of Cloudflare, a browser may be told that one of its scripts does not exist, and remember that. `scripts/again.mjs`, the last step of the build, makes every page notice it, fetch the script again and reopen itself.

The domain is on Cloudflare too. The route `3mamedical.com/*` in `wrangler.jsonc` answers every address on it, so its DNS record (proxied) still names Vercel but nothing is asked there. Switching that record to "DNS only" would send visitors back to the copy on Vercel.
`www.3mamedical.com` goes to the same page without www. That is not in this repository: it is a Redirect Rule in the Cloudflare dashboard ("www to 3mamedical.com") and a proxied `www` record, AAAA `100::`, which only exists so the rule can answer.

The site moved from Vercel on 24 Dec 2026, because Vercel's free plan is for personal, non-commercial use. The Vercel project stays only for the two earlier addresses, 3ma-medical.vercel.app and firstmed.vercel.app: `vercel.json` sends every page there to the same page on 3mamedical.com, so links printed in catalogues keep working. Do not delete that project.
Canonical links, hreflang, the sitemap and the link-preview image use `SITE_URL` in `lib/data.ts`: `https://3mamedical.com`.

## Content rules (they apply to every edit)

1. Only publish what we can prove. Write goals as goals.
2. A licence or certificate is named only when the owners hold it, with the logo of the body behind it. For any other the line is: copies on request.
3. Product names exactly as printed on each box. Nothing is described as sterile or non-sterile. No shelf-life claims, also not in a photo of a printed pouch. No prices.
4. Each language page is written entirely in its own language. Never put a translation next to a title.
5. Area sales managers are «مدير مبيعات» + region, never «مندوب». Export contacts carry no personal name.
6. Arabic sizes follow normal right-to-left order (write «10 × 18 سم»).
7. 3MA's address is 6th of October City, Giza, as in its commercial register (no. 42989).
8. Short: a page says what a buyer needs and stops. No heading that only introduces the next one, no paragraph where a row will do.
