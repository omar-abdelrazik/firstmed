"use client";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { Icon } from "./Icon";
import { Img, SHOW } from "./Img";
import { fmt, i18n, type Lang } from "@/lib/i18n";

export interface OrderRowView {
  id: string; size: string; pcs: number | null; carton: number | null; unit: "box" | "pack" | "roll";
  pack: string; cartonLine?: string;
}
export interface OrderGroupView {
  id: string; name: string; line?: string; badge?: string; img: string; bg: string; white: boolean; rows: OrderRowView[];
}
export interface OrderTo { value: string; name: string; title: string; num: string; waOnly: boolean }

type Kind = "item" | "piece" | "carton" | "box" | "pack" | "roll";

/** Counting words: Arabic number agreement (1, 2, 3 to 10, 11 and up), English plurals. */
const WORDS: Record<Lang, Record<Kind, string[]>> = {
  ar: {
    item: ["صنف واحد", "صنفان", "أصناف", "صنفًا"],
    piece: ["قطعة واحدة", "قطعتان", "قطع", "قطعة"],
    carton: ["كرتونة واحدة", "كرتونتان", "كراتين", "كرتونة"],
    box: ["علبة واحدة", "علبتان", "علب", "علبة"],
    pack: ["عبوة واحدة", "عبوتان", "عبوات", "عبوة"],
    roll: ["ثوب واحد", "ثوبان", "أثواب", "ثوبًا"],
  },
  en: {
    item: ["item", "items"], piece: ["piece", "pieces"], carton: ["carton", "cartons"],
    box: ["box", "boxes"], pack: ["pack", "packs"], roll: ["bolt", "bolts"],
  },
};
export function count(lang: Lang, n: number, kind: Kind) {
  const w = WORDS[lang][kind];
  if (lang === "en") return `${fmt(n)} ${n === 1 ? w[0] : w[1]}`;
  if (n === 1) return w[0];
  if (n === 2) return w[1];
  return `${fmt(n)} ${n >= 3 && n <= 10 ? w[2] : w[3]}`;
}

interface Line { row: OrderRowView; group: OrderGroupView; qty: number; unit: Kind; pieces: number | null }

export function OrderFormClient({ lang, mode, groups, to }: { lang: Lang; mode: "supply" | "export"; groups: OrderGroupView[]; to: OrderTo[] }) {
  const { t, ar } = i18n(lang);
  const exp = mode === "export";
  const form = useRef<HTMLFormElement>(null);
  const [qty, setQty] = useState<Record<string, string>>({});
  const [units, setUnits] = useState<Record<string, "carton" | "box">>({});
  const [open, setOpen] = useState<boolean[]>(() => groups.map(() => true));
  const [fields, setFields] = useState<Record<string, string>>({});
  const [other, setOther] = useState("");
  const [dest, setDest] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const [nameInvalid, setNameInvalid] = useState(false);
  const [added, setAdded] = useState<string | null>(null);

  const rid = (id: string) => `q-${mode}-${id.replace(/:/g, "-")}`;
  const field = (name: string) => fields[name] ?? "";
  const setField = (name: string, value: string) => setFields((f) => ({ ...f, [name]: value }));

  /* On a phone the products start folded, except the first: a short list to open, not thirteen rows.
     Links from the products and the factory pages arrive as ?add=product:size, and open their rows. */
  useEffect(() => {
    const next = groups.map((_, i) => i === 0 || !window.matchMedia("(max-width: 640px)").matches);
    const ids = new URLSearchParams(window.location.search).getAll("add").join(",").split(",").filter(Boolean);
    const prefill: Record<string, string> = {};
    let first: string | null = null;
    ids.forEach((id) => {
      const gi = groups.findIndex((g) => g.rows.some((r) => r.id === id));
      if (gi < 0) return;
      prefill[id] = "1";
      next[gi] = true;
      first = first ?? id;
    });
    setOpen(next);
    if (first) {
      setQty((q) => ({ ...prefill, ...q }));
      setAdded(first);
      const row = first as string;
      window.setTimeout(() => document.getElementById(rid(row))?.closest(".og-row")?.scrollIntoView({ block: "center" }), 60);
    }
  }, []); // once, when the form first appears

  const lines: Line[] = [];
  groups.forEach((group) => group.rows.forEach((row) => {
    const q = parseInt(qty[row.id] ?? "", 10);
    if (!(q > 0)) return;
    const unit: Kind = row.carton ? (units[row.id] ?? "carton") : row.unit;
    const pcs = row.pcs ?? 0, carton = row.carton ?? 0;
    let pieces: number | null = null;
    if (unit === "carton" && pcs && carton) pieces = q * carton * pcs;
    else if ((unit === "box" || unit === "pack") && pcs) pieces = q * pcs;
    lines.push({ row, group, qty: q, unit, pieces });
  }));
  const total = lines.reduce((n, l) => n + (l.pieces ?? 0), 0);
  const empty = t("No items yet. Enter a quantity next to any item.", "لم تختر أصنافًا بعد. اكتب الكمية أمام أي صنف.");
  const summary = !lines.length ? empty
    : count(lang, lines.length, "item") + (total ? (ar ? "، بإجمالي " : ", ") + count(lang, total, "piece") + (ar ? "" : " in total") : "");

  /* the details in the order the form shows them, each with the label it carries in the message */
  const details: [string, string][] = [
    ["type", t("Buyer", "نوع الجهة")], ["name", t("From", "من")],
    ...(exp
      ? [["country", t("Destination", "جهة الشحن")], ["email", t("Email", "البريد الإلكتروني")]] as [string, string][]
      : [["city", t("Delivery to", "التسليم في")], ["phone", t("Phone", "الهاتف")]] as [string, string][]),
    ["when", t("Needed by", "الموعد المطلوب")], ["notes", t("Notes", "ملاحظات")],
  ];
  const target = to.find((x) => x.value === dest);

  function compose() {
    const out = [exp ? t("Export enquiry for 3MA Medical Supplies Group", "استفسار تصدير إلى مجموعة 3MA للمستلزمات الطبية")
                     : t("Supply request for 3MA Medical Supplies Group", "طلب توريد إلى مجموعة 3MA للمستلزمات الطبية")];
    if (target) out.push((ar ? "إلى: " : "To: ") + target.name);
    details.forEach(([name, label]) => { const v = field(name).trim(); if (v) out.push(`${label}: ${v}`); });
    if (lines.length) {
      out.push("", t("Items", "الأصناف") + ":");
      lines.forEach((l, i) => out.push(`${i + 1}. ${l.group.name}${ar ? "، " : ", "}${l.row.size}: ${count(lang, l.qty, l.unit)}` +
        (l.pieces ? ` (${count(lang, l.pieces, "piece")})` : "")));
    }
    if (other.trim()) out.push("", t("Other items", "أصناف أخرى") + ": " + other.trim());
    return out.join("\n");
  }

  function check() {
    setNameInvalid(false);
    if (!lines.length && !other.trim()) {
      setMsg(t("Enter a quantity for at least one item, or describe what you need.", "اكتب كمية صنف واحد على الأقل، أو صف ما تحتاجه."));
      setOpen((o) => o.map((v, i) => (i === 0 ? true : v)));
      window.setTimeout(() => document.getElementById(rid(groups[0].rows[0].id))?.focus(), 0);
      return false;
    }
    if (!field("name").trim()) {
      setNameInvalid(true);
      setMsg(t("Add your name or your organisation.", "اكتب اسمك أو اسم الجهة."));
      document.getElementById(`${mode}-name`)?.focus();
      return false;
    }
    if (!target) {
      setMsg(exp ? t("Choose who should receive the request.", "اختر الجهة التي يصلها الطلب.")
                 : t("Choose your region, so the request reaches its sales manager.", "اختر منطقتك ليصل الطلب إلى مدير مبيعاتها."));
      form.current?.querySelector<HTMLInputElement>('input[name="to"]')?.focus();
      return false;
    }
    setMsg("");
    return true;
  }

  function send(e: FormEvent) {
    e.preventDefault();
    if (!check()) return;
    window.open(`https://wa.me/${target!.value}?text=${encodeURIComponent(compose())}`, "_blank", "noopener");
  }

  function copy() {
    if (!lines.length && !other.trim()) { check(); return; }
    const text = compose();
    const done = () => setMsg(t("Request copied. Paste it into WhatsApp or an email.", "تم نسخ الطلب. الصقه في واتساب أو في بريد إلكتروني."));
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, () => {});
    else {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch {}
      document.body.removeChild(ta);
    }
  }

  const optional = <small>{t("optional", "اختياري")}</small>;
  const text = (name: string, label: ReactNode, props: InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="field">
      <label htmlFor={`${mode}-${name}`}>{label}</label>
      <input id={`${mode}-${name}`} name={name} value={field(name)} onChange={(e) => setField(name, e.target.value)} {...props} />
    </div>
  );

  return (
    <form ref={form} className="order" noValidate onSubmit={send}>
      <fieldset className="order-step">
        <legend className="visually-hidden">{t("Items and quantities", "الأصناف والكميات")}</legend>
        <p className="order-title" aria-hidden="true"><span className="order-n">1</span>{t("Items and quantities", "الأصناف والكميات")}</p>
        <p className="order-hint">{t("Enter a quantity next to each item you need, in boxes or cartons.", "اكتب الكمية أمام كل صنف تحتاجه، بالعلبة أو بالكرتونة.")}</p>
        <div className="order-items">
          {groups.map((g, gi) => {
            const n = lines.filter((l) => l.group === g).length;
            return (
              <details key={g.id} className="og" open={open[gi]}
                       onToggle={(e) => { const v = e.currentTarget.open; setOpen((o) => (o[gi] === v ? o : o.map((x, i) => (i === gi ? v : x)))); }}>
                <summary className="og-head">
                  <span className="og-photo" style={{ "--bg": g.bg } as CSSProperties}><Img src={g.img} alt="" show={SHOW.thumb} className={g.white ? "img-white" : undefined} /></span>
                  <span className="og-title">{g.line && <span className="line-tag">{g.line}</span>}<strong>{g.name}</strong>{g.badge && <span className="og-meta">{g.badge}</span>}</span>
                  <span className="og-count" hidden={!n}><Icon name="check" /><b>{n ? fmt(n) : ""}</b></span>
                  <Icon name="chevron" />
                </summary>
                <div className="og-rows">
                  {g.rows.map((r) => {
                    const id = rid(r.id);
                    const on = parseInt(qty[r.id] ?? "", 10) > 0;
                    return (
                      <div key={r.id} className={`og-row${on ? " is-on" : ""}${added === r.id ? " is-added" : ""}`} data-id={r.id}>
                        <label className="og-size" htmlFor={id}>{r.size}</label>
                        <span className="og-pack">{r.pack}{r.cartonLine && <><br /><span>{r.cartonLine}</span></>}</span>
                        <span className="og-qty">
                          <input id={id} type="number" min="0" step="1" inputMode="numeric" placeholder="0" aria-describedby={`${id}-unit`}
                                 value={qty[r.id] ?? ""} onChange={(e) => setQty((q) => ({ ...q, [r.id]: e.target.value }))} />
                          {r.carton ? (
                            <select id={`${id}-unit`} aria-label={t("Unit", "الوحدة")} value={units[r.id] ?? "carton"}
                                    onChange={(e) => setUnits((u) => ({ ...u, [r.id]: e.target.value as "carton" | "box" }))}>
                              <option value="carton">{t("cartons", "كرتونة")}</option>
                              <option value="box">{t("boxes", "علبة")}</option>
                            </select>
                          ) : (
                            <span className="og-unit" id={`${id}-unit`}>{r.unit === "pack" ? t("packs", "عبوة") : t("bolts", "ثوب")}</span>
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </details>
            );
          })}
          <div className="field">
            <label htmlFor={`${mode}-other`}>{t("Anything not in the list", "أصناف غير موجودة في القائمة")} <small>{t("name, specification and quantity", "الاسم والمواصفة والكمية")}</small></label>
            <textarea id={`${mode}-other`} name="other" value={other} onChange={(e) => setOther(e.target.value)} />
          </div>
          <div className="order-sum" aria-live="polite">
            <span className="order-sum-icon"><Icon name="boxes" /></span>
            <span>{summary}</span>
          </div>
        </div>
      </fieldset>

      <fieldset className="order-step">
        <legend className="visually-hidden">{t("Your details", "بيانات الجهة")}</legend>
        <p className="order-title" aria-hidden="true"><span className="order-n">2</span>{t("Your details", "بيانات الجهة")}</p>
        <div className="form-row">
          <div className="field">
            <label htmlFor={`${mode}-type`}>{t("You are", "نوع الجهة")}</label>
            <select id={`${mode}-type`} name="type" value={field("type")} onChange={(e) => setField("type", e.target.value)}>
              <option value="">{t("Choose one", "اختر")}</option>
              {(exp
                ? [t("A hospital or medical centre", "مستشفى أو مركز طبي"), t("A distributor or importer", "موزع أو مستورد"), t("A government body or programme", "جهة حكومية أو برنامج صحي")]
                : [t("A hospital", "مستشفى"), t("A clinic or medical centre", "عيادة أو مركز طبي"), t("A pharmacy", "صيدلية"), t("A trader or distributor", "تاجر أو موزع"), t("A government body or tender", "جهة حكومية أو مناقصة")]
              ).concat(t("Something else", "غير ذلك")).map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
          {text("name", t("Name or organisation", "الاسم أو اسم الجهة"), { autoComplete: "organization", "aria-invalid": nameInvalid || undefined })}
        </div>
        <div className="form-row">
          {exp ? (
            <>
              {text("country", t("Country and city or port", "الدولة والمدينة أو الميناء"), { autoComplete: "country-name" })}
              {text("email", <>{t("Email", "البريد الإلكتروني")} {optional}</>, { type: "email", autoComplete: "email" })}
            </>
          ) : (
            <>
              {text("city", t("Governorate or city", "المحافظة أو المدينة"), { autoComplete: "address-level2" })}
              {text("phone", <>{t("Phone", "رقم الهاتف")} {optional}</>, { type: "tel", autoComplete: "tel", inputMode: "tel" })}
            </>
          )}
        </div>
        <div className="form-row">
          {text("when", <>{t("Needed by", "الموعد المطلوب")} {optional}</>, { placeholder: t("e.g. first week of January", "مثال: الأسبوع الأول من يناير") })}
          {text("notes", <>{t("Notes", "ملاحظات")} <small>{exp ? t("documents, labelling, delivery", "مستندات، بيانات العبوة، التسليم") : t("documents, contract, delivery", "مستندات، عقد، تسليم")}</small></>)}
        </div>
      </fieldset>

      <fieldset className="order-step">
        <legend className="visually-hidden">{t("Send it to", "يصل الطلب إلى")}</legend>
        <p className="order-title" aria-hidden="true"><span className="order-n">3</span>{t("Send it to", "يصل الطلب إلى")}</p>
        <div className="to-list">
          {to.map((x) => (
            <label key={x.value} className="to">
              <input type="radio" name="to" value={x.value} checked={dest === x.value} onChange={() => setDest(x.value)} />{" "}
              <span><strong>{x.title}</strong><span className="ltr">{x.num}</span>{x.waOnly && <small>{t("WhatsApp only", "واتساب فقط")}</small>}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <p className="form-msg" role="alert">{msg}</p>
      <div className="actions">
        <button className="btn btn--primary" type="submit"><Icon name="whatsapp" /> <span>{t("Send on WhatsApp", "أرسل على واتساب")}</span></button>{" "}
        <button className="btn btn--line" type="button" onClick={copy}><Icon name="copy" /> {t("Copy request", "انسخ نص الطلب")}</button>
      </div>
      <p className="form-note">{t("WhatsApp opens with your request written out, addressed to the line you chose. This website stores nothing you type.", "يفتح واتساب برسالة مكتوب فيها طلبك، موجهة إلى الرقم الذي اخترته. ولا يحفظ هذا الموقع أي بيانات تكتبها.")}</p>
    </form>
  );
}
