import type { CSSProperties } from "react";
import { Part } from "./blocks";
import { Icon } from "./Icon";
import { Img } from "./Img";
import { Passing } from "./Passing";
import { CLIENTS, EXPORT, LICENCES, REGIONS } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";
import { EGYPT, project } from "@/lib/map";

/** Where each region's name sits on the map: x, y and the side the text grows to (in English). */
const LABELS: Record<string, [number, number, "start" | "middle" | "end"]> = { cairo: [690, 300, "start"], delta: [545, -28, "middle"], alex: [210, -28, "middle"], upper: [540, 640, "end"] };

/** Egypt's outline, the Nile, and cities in each sales region. */
function EgyptMap({ lang }: { lang: Lang }) {
  const { t, tt, ar } = i18n(lang);
  return (
    <svg className="map" viewBox={`0 -78 ${EGYPT.w} ${EGYPT.h + 78}`} role="img" aria-label={t("Map of Egypt showing our four sales regions", "خريطة مصر ومناطق المبيعات الأربع")}>
      <path className="map-land" d={EGYPT.outline} /><path className="map-nile" d={EGYPT.nile} />
      {REGIONS.map((r) => {
        const [x, y, a] = LABELS[r.id], side = ar && a !== "middle" ? (a === "start" ? "end" : "start") : a;
        return <g key={r.id}>{r.cities.map((c) => { const [cx, cy] = project(c.lon, c.lat); return <circle key={c.name[0]} cx={cx} cy={cy} r="9"><title>{tt(c.name)}</title></circle>; })}<text x={x} y={y} textAnchor={side} direction={ar ? "rtl" : "ltr"}>{tt(r.map)}</text></g>;
      })}
    </svg>
  );
}

/** One line to reach: its name, and a button to call and one to write. */
function Reach({ lang, name, num, tel, wa }: { lang: Lang; name: string; num?: string; tel?: string; wa: string }) {
  const { t } = i18n(lang);
  return (
    <li className="row">
      <span className="row-text"><span className="row-name">{name}</span>{num && <span className="row-sub"><span className="ltr">{num}</span></span>}</span>
      {tel && <a className="round call" href={`tel:${tel}`} aria-label={t("Call: ", "اتصال: ") + name}><Icon name="contact" size={22} /></a>}
      <a className="round" href={`https://wa.me/${wa}`} target="_blank" rel="noopener" aria-label={t("WhatsApp: ", "واتساب: ") + name}><WhatsApp size={44} /></a>
    </li>
  );
}

/** The contact page only: the four regions, each with its two buttons. The numbers themselves are in the footer of every page. On a laptop the map stands beside them. */
export function Regions({ lang }: { lang: Lang }) {
  const { tt } = i18n(lang);
  return (
    <div className="card managers">
      <ul className="rows">{REGIONS.map((r) => <Reach key={r.id} lang={lang} name={tt(r.name)} tel={r.tel} wa={r.wa} />)}</ul>
      <EgyptMap lang={lang} />
    </div>
  );
}
/** The export department: Egypt, Saudi Arabia, and the United Kingdom on WhatsApp only. */
export function ExportLines({ lang }: { lang: Lang }) {
  const { tt } = i18n(lang);
  return <ul className="rows">{EXPORT.lines.map((x) => <Reach key={x.id} lang={lang} name={tt(x.country)} num={x.display} tel={x.call ? x.tel : undefined} wa={x.wa} />)}</ul>;
}

/** Who already buys from us. */
export function Clients({ lang }: { lang: Lang }) {
  const { t, tt } = i18n(lang);
  return (
    <section className="sec wrap" id="clients" aria-label={t("Some of our clients", "من عملائنا")}>
      <div className="card clients">
        <h2>{t("Some of our clients", "من عملائنا")}</h2>
        <Passing>{CLIENTS.map((c) => <li key={c.name[0]}><Img src={c.logo} alt="" className={c.wordmark ? "wide-logo" : undefined} original /><span>{tt(c.name)}</span></li>)}</Passing>
      </div>
    </section>
  );
}

/** What the factory holds: always the last part of a page, before the footer. */
export function Licences({ lang }: { lang: Lang }) {
  const { t, tt } = i18n(lang);
  return (
    <Part id="licences" title={t("Licences and certificates", "التراخيص والشهادات")}>
      <div className="card papers"><Passing>{LICENCES.map((x) => <li key={x.id}><Img src={x.logo} alt="" original style={{ "--h": x.h } as CSSProperties} /><strong>{tt(x.text[0])}</strong><span>{tt(x.text[1])}</span></li>)}</Passing></div>
    </Part>
  );
}
/** WhatsApp's own round icon, as Omar sent it. */
export const WhatsApp = ({ size }: { size: number }) => <img src="/assets/img/brand/whatsapp.webp" width={size} height={size} alt="" />;
