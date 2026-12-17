import { Icon } from "./Icon";
import { RegionHover } from "./RegionHover";
import { EXPORT, REGIONS } from "@/lib/data";
import { i18n, type Lang } from "@/lib/i18n";
import { EGYPT, project } from "@/lib/map";
import { qrSvg } from "@/lib/qr";

/** Where each region's name sits on the map: x, y and the side the text grows to (in English). */
const LABELS: Record<string, [number, number, "start" | "middle" | "end"]> = {
  cairo: [690, 300, "start"], delta: [545, -28, "middle"], alex: [210, -28, "middle"], upper: [540, 640, "end"],
};

/** Egypt's outline, the Nile, and the cities each regional manager covers. */
function EgyptMap({ lang }: { lang: Lang }) {
  const { t, tt, ar } = i18n(lang);
  return (
    <svg className="egmap" viewBox={`0 -78 ${EGYPT.w} ${EGYPT.h + 78}`} role="img" aria-label={t("Map of Egypt showing our four sales regions", "خريطة مصر ومناطق المبيعات الأربع")} data-region-map="">
      <path className="egmap-land" d={EGYPT.outline} />
      <path className="egmap-nile" d={EGYPT.nile} />
      {REGIONS.map((r) => {
        const [x, y, anchor] = LABELS[r.id];
        const side = ar ? ({ start: "end", end: "start" } as const)[anchor as "start" | "end"] ?? anchor : anchor;
        return (
          <g key={r.id} className="egmap-region" data-region={r.id}>
            {r.cities.map((c) => {
              const [cx, cy] = project(c.lon, c.lat);
              return <circle key={c.name[0]} cx={cx} cy={cy} r="9"><title>{tt(c.name)}</title></circle>;
            })}
            <text x={x} y={y} textAnchor={side} direction={ar ? "rtl" : "ltr"}>{tt(r.map)}</text>
          </g>
        );
      })}
    </svg>
  );
}

const QrCode = ({ text, label }: { text: string; label: string }) => (
  <span className="mgr-qr" dangerouslySetInnerHTML={{ __html: qrSvg(text, label) }} />
);

/** One sales manager per region: call, WhatsApp, or scan the code from a desktop screen. */
function Regions({ lang }: { lang: Lang }) {
  const { t, tt, ar } = i18n(lang);
  return (
    <ul className="mgrs">
      {REGIONS.map((r) => (
        <li key={r.id} className="mgr" data-region={r.id}>
          <div className="mgr-text">
            <h3>{t("Sales manager, ", "مدير مبيعات ")}{tt(r.name)}</h3>
            <p className="mgr-num"><span className="ltr">{ar ? r.local : r.intl}</span></p>
            <p className="mgr-acts">
              <a className="btn btn--sm btn--light" href={`tel:${r.tel}`} aria-label={t("Call the sales manager, ", "اتصال بمدير مبيعات ") + tt(r.name)}>
                <Icon name="phone" /> <span className="btn-label">{t("Call", "اتصال")}</span>
              </a>{" "}
              <a className="btn btn--sm btn--ghost" href={`https://wa.me/${r.wa}`} target="_blank" rel="noopener" aria-label={t("WhatsApp the sales manager, ", "واتساب مدير مبيعات ") + tt(r.name)}>
                <Icon name="whatsapp" /> <span className="btn-label">{t("WhatsApp", "واتساب")}</span>
              </a>
            </p>
          </div>
          <QrCode text={`https://wa.me/${r.wa}`} label={t("QR code: WhatsApp the sales manager for ", "رمز QR: واتساب مدير مبيعات ") + tt(r.name)} />
        </li>
      ))}
    </ul>
  );
}

/** Coverage block: the map beside the four managers. */
export function Coverage({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  return (
    <RegionHover>
      <div className="coverage-copy">
        <h2 id="coverage-title">{t("We cover all of Egypt", "نغطي محافظات الجمهورية كاملة")}</h2>
        <p>
          {t("Every region has its own sales manager, who handles your quotation and delivery with you directly. Call or WhatsApp them", "لكل منطقة مدير مبيعات يتولى معك عرض السعر والتسليم مباشرة. اتصل به أو راسله على واتساب")}
          <span className="qr-hint">{t(", or scan the code with your phone", "، أو امسح الرمز بكاميرا هاتفك")}</span>.
        </p>
        <Regions lang={lang} />
      </div>
      <div className="coverage-map"><EgyptMap lang={lang} /></div>
    </RegionHover>
  );
}

/** Export department: Egypt, Saudi Arabia, the UK (WhatsApp only). */
export function ExportLines({ lang }: { lang: Lang }) {
  const { t, tt } = i18n(lang);
  return (
    <ul className="mgrs mgrs--export">
      {EXPORT.lines.map((x) => (
        <li key={x.id} className="mgr">
          <div className="mgr-text">
            <h3>{tt(x.country)}</h3>
            <p className="mgr-role">{t("Export department", "قسم التصدير")}{!x.call && t(", WhatsApp only", "، واتساب فقط")}</p>
            <p className="mgr-num"><span className="ltr">{x.display}</span></p>
            <p className="mgr-acts">
              {x.call && (
                <><a className="btn btn--sm btn--light" href={`tel:${x.tel}`} aria-label={t("Call the export department, ", "اتصال بقسم التصدير، ") + tt(x.country)}>
                  <Icon name="phone" /> <span className="btn-label">{t("Call", "اتصال")}</span>
                </a>{" "}</>
              )}
              <a className={`btn btn--sm ${x.call ? "btn--ghost" : "btn--light"}`} href={`https://wa.me/${x.wa}`} target="_blank" rel="noopener"
                 aria-label={t("WhatsApp the export department, ", "واتساب قسم التصدير، ") + tt(x.country)}>
                <Icon name="whatsapp" /> <span className="btn-label">{t("WhatsApp", "واتساب")}</span>
              </a>
            </p>
          </div>
          <QrCode text={`https://wa.me/${x.wa}`} label={t("QR code: WhatsApp the export department in ", "رمز QR: واتساب قسم التصدير في ") + tt(x.country)} />
        </li>
      ))}
    </ul>
  );
}
