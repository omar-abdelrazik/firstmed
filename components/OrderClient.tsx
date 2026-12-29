"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { Field, Stepper, Units } from "./fields";
import { Icon } from "./Icon";
import { Img, SHOW } from "./Img";
import { Done, Failed, PersonFields, SendButton, usePerson } from "./person";
import { Sheet } from "./Sheet";
import { baskets } from "@/lib/basket";
import { i18n, type Lang } from "@/lib/i18n";
import type { AnswerView, GroupView, ItemView, PlaceView } from "@/lib/items";
import { triesFirst } from "@/lib/send";
import { count, type Unit, whole } from "@/lib/words";

interface Line { g: GroupView; row: ItemView; n: number; u: Unit }
/** What follows "#" while a phone shows the second step, so that its back button returns to the first. */
const SECOND = "#details";

export function OrderClient({ lang, mode, groups, places, people }: { lang: Lang; mode: "supply" | "export"; groups: GroupView[]; places: PlaceView[]; people: AnswerView[] }) {
  const { t, ar, link } = i18n(lang), abroad = mode === "export", basket = baskets[mode], b = basket.useAll(), p = usePerson({ lang, abroad, places, people });
  /* everything starts by the carton, except for whoever pressed "Request samples" */
  const [tries, setTries] = useState(false), starts = (r: ItemView): Unit => (tries ? "sample" : r.unit);
  const [step, setStep] = useState<1 | 2>(1), [open, setOpen] = useState<string | null>(null), [note, setNote] = useState<string | null>(null), [bought, setBought] = useState<Line[]>([]);
  const lines: Line[] = groups.flatMap((g) => g.rows.flatMap((row) => (b.items[row.id] ? [{ g, row, n: b.items[row.id].n, u: b.items[row.id].u }] : [])));
  const text = b.other.trim(), something = lines.length > 0 || !!text || b.prices, nothing = something ? undefined : t("Choose at least one item", "اختر صنفًا واحدًا على الأقل");

  /* links from products and price lists arrive as ?add=right-pro:10x18, from buyers who want the price list as ?prices=1, and from hospitals as ?samples=1; the phone's back button moves between the two steps */
  useEffect(() => {
    const q = new URLSearchParams(location.search), ids = q.getAll("add").join(",").split(",").filter(Boolean), rows = groups.flatMap((g) => g.rows), first = q.has("samples") && !abroad;
    setTries(first);
    if (q.has("prices") && !abroad) basket.prices(true);
    basket.add(rows.filter((r) => ids.includes(r.id)).map((r) => ({ id: r.id, u: first ? "sample" : r.unit })));
    const back = () => setStep(location.hash === SECOND ? 2 : 1);
    back(); addEventListener("popstate", back);
    return () => removeEventListener("popstate", back);
  }, []); // once
  const onward = () => {
    if (nothing) { p.setWrong({ items: nothing }); return; }
    p.setWrong({}); history.pushState(null, "", SECOND); setStep(2); p.seen();
  };

  /* one line per thing, for the summary, the message and the confirmation */
  const samples = !abroad && lines.some((l) => l.u === "sample"), total = (["carton", "box", "pack", "roll", "sample"] as const).map((u) => [u, lines.reduce((s, l) => s + (l.u === u ? l.n : 0), 0)] as const).filter(([, n]) => n).map(([u, n]) => count(lang, n, u)).join(ar ? "، " : ", ");
  const chosen = (g: GroupView) => lines.filter((l) => l.g === g).map((l) => (g.rows.length > 1 ? `${whole(l.row.size)}: ` : "") + count(lang, l.n, l.u).replaceAll(" ", "\u00a0")).join(ar ? "، " : ", ");
  const extras = [text && ([t("Other items", "أصناف أخرى"), text] as const), b.prices && ([t("Price list", "قائمة الأسعار"), t("Requested", "مطلوبة")] as const)].filter((x) => !!x);
  const only = samples && lines.every((l) => l.u === "sample") && !text, title = abroad ? t("Export enquiry to 3MA", "استفسار تصدير إلى 3MA") : only ? t("Sample request to 3MA", "طلب عينات إلى 3MA") : t("Supply order to 3MA", "طلب توريد إلى 3MA"), said = note?.trim() ?? "";
  const what = [...lines.map((l) => `• ${l.g.name}${ar ? "، " : ", "}${l.row.size}: ${count(lang, l.n, l.u)}`), ...extras.map(([k, v]) => `${k}: ${v}`), ...(said ? [`${samples ? t("Quantities needed", "الكميات المتوقعة") : t("Notes", "ملاحظات")}: ${said}`] : [])];

  async function send(e: FormEvent) {
    e.preventDefault();
    if (!p.ready(nothing)) { if (nothing) { setStep(1); p.seen(); } return; }
    const ok = await p.send({ kind: only ? "sample" : mode, items: lines.map((l) => ({ id: l.row.id, n: l.n, u: l.u })), other: text, prices: b.prices, note: said }, title, what);
    if (!ok) return;
    setBought(lines); setNote(null); setStep(1); basket.clear();
    if (location.hash === SECOND) history.replaceState(null, "", location.pathname);
  }

  if (p.sent) return <Done p={p}>{bought.length > 0 && <Lines lang={lang} lines={bought} />}</Done>;

  const quantity = (row: ItemView, g: GroupView) => {
    const x = b.items[row.id], u = x?.u ?? starts(row), name = g.rows.length > 1 ? `${g.name} ${row.size}` : g.name;
    return <span className="qty"><Stepper lang={lang} name={name} value={x?.n ?? 0} onChange={(n) => basket.put(row.id, n, u)} />{x && (row.per || !abroad) ? <Units lang={lang} value={u} own={row.per ? undefined : row.unit} samples={!abroad} onChange={(v) => basket.put(row.id, v === "sample" ? 1 : x.n, v)} /> : null}</span>;
  };
  const g = groups.find((x) => x.id === open), done = (close: () => void) => <button type="button" className="btn main" onClick={close}>{t("Done", "تم")}</button>;
  const others = (
    <div className="rows">
      <button type="button" className="row" onClick={() => { p.setWrong({}); setOpen("other"); }}>
        <span className="row-text"><span className="row-name">{t("An item not in the list", "صنف غير موجود في القائمة")}</span>{text && <span className="row-sub on">{text}</span>}</span>
        {text ? <span className="tick"><Icon name="check" size={16} /></span> : <span className="add"><Icon name="plus" size={18} /></span>}
      </button>
      {!abroad && <label className="row switch-row"><span className="row-text"><span className="row-name">{t("Send me the price list", "أريد قائمة الأسعار")}</span></span><input type="checkbox" className="switch" checked={b.prices} onChange={(e) => { p.setWrong({}); basket.prices(e.target.checked); }} /></label>}
    </div>
  );
  const button = <SendButton p={p}>{abroad ? t("Send the enquiry", "إرسال الاستفسار") : t("Send the order", "إرسال الطلب")}</SendButton>, failed = <Failed p={p} text={p.message(title, what)} />;

  return (
    <div className="order-wrap" ref={p.box}>
      <form className="order" data-step={step} noValidate onSubmit={send}>
        <div className="order-main">
          <section className="part part-1" aria-label={t("Items", "الأصناف")}>
            {/* a phone: one row per product, its sizes in a sheet */}
            <ul className="rows only-phone">
              {groups.map((x) => {
                const has = chosen(x);
                return (
                  <li key={x.id}><button type="button" className="row" onClick={() => { p.setWrong({}); setOpen(x.id); }}>
                    <Photo g={x} />
                    <span className="row-text"><span className="row-name">{x.name}</span><span className={has ? "row-sub on" : "row-sub"}>{has || x.note}</span></span>
                    {has ? <span className="tick"><Icon name="check" size={16} /></span> : <span className="add"><Icon name="plus" size={18} /></span>}
                  </button></li>
                );
              })}
            </ul>
            {/* a laptop: every size in view, in two columns */}
            <div className="boards only-wide">{[["right-pro", "swab", "fabric-roll"], ["pads", "eye-pad"]].map((ids, n) => <div key={n}>
              {ids.map((k) => groups.find((x) => x.id === k)!).map((x) => <div className="card board" key={x.id}><h3><Photo g={x} />{x.name}</h3><Sizes g={x} quantity={(r) => quantity(r, x)} changed={b.items} /></div>)}
              {n === 1 && others}
            </div>)}</div>
            <div className="only-phone">{others}</div>
            {p.wrong.items && <p className="wrong only-phone" role="alert">{p.wrong.items}</p>}
          </section>

          <section className="part part-2" aria-label={t("Your details", "بياناتك")}>
            <button type="button" className="back only-phone" onClick={() => history.back()}><Icon name="next" size={18} />{t("Items", "الأصناف")}</button>
            <div className="card pad">
              <h2>{t("Your details", "بياناتك")}</h2>
              <PersonFields p={p} />
              {/* a hospital that came another way chose cartons: samples are one touch away */}
              {!abroad && triesFirst(p.f.buyer) && lines.length > 0 && !samples && <p className="hint offer">{t("Would you like samples first?", "هل تريد عينات أولًا؟")} <button type="button" className="link" onClick={() => lines.forEach((l) => basket.put(l.row.id, 1, "sample"))}>{t("Send samples instead", "اطلبها عينات")}</button></p>}
              {samples ? <Field label={t("The quantities you need", "الكميات التي تحتاجها")} hint={t("Roughly, by the month or the year. The quotation is worked out on them.", "تقريبًا، بالشهر أو بالسنة. نحسب عرض السعر على أساسها.")}>{(a) => <textarea className="input" {...a} rows={2} maxLength={1000} value={note ?? ""} onChange={(e) => setNote(e.target.value)} placeholder={t("For example: 10 × 18 cm, 20 cartons a month", "مثال: 10 × 18 سم، 20 كرتونة شهريًا")} />}</Field>
                : note === null ? <button type="button" className="link plus" onClick={() => setNote("")}><Icon name="plus" size={18} />{t("Add a note", "إضافة ملاحظة")}</button>
                : <Field label={t("Notes", "ملاحظات")}>{(a) => <textarea className="input" {...a} rows={3} autoFocus maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t("Delivery date, documents, contract", "موعد التسليم، المستندات، التعاقد")} />}</Field>}
            </div>
            <p className="privacy">{t("We use these details only to answer you.", "نستخدم هذه البيانات للرد عليك فقط.")}</p>
            <div className="only-phone">{failed}</div>
          </section>
        </div>

        <aside className="order-side">
          <div className="card pad">
            <h2>{t("Your order", "طلبك")}</h2>
            {something ? <Lines lang={lang} lines={lines} extras={extras} /> : <p className="quiet">{t("Press + beside the items you want.", "اضغط + أمام الأصناف التي تريدها.")}</p>}
            {p.wrong.items && <p className="wrong only-wide" role="alert">{p.wrong.items}</p>}
            <div className="only-wide">{button}{failed}</div>
          </div>
        </aside>

        {/* a phone's bar: what is chosen, and the one next step */}
        <div className="order-bar">
          <span className="bar-text">{lines.length ? <><strong>{count(lang, lines.length, "item")}</strong><span>{total}</span></> : <span>{something ? t("Your request", "طلبك") : t("Nothing chosen yet", "لم تختر أصنافًا بعد")}</span>}</span>
          {step === 1 ? <button type="button" className="btn main" onClick={onward}>{t("Next", "التالي")}</button> : button}
        </div>
      </form>

      {g && <ItemsSheet lang={lang} g={g} quantity={(r) => quantity(r, g)} changed={b.items} onClose={() => setOpen(null)} />}
      {open === "other" && <Sheet lang={lang} title={t("An item not in the list", "صنف غير موجود في القائمة")} onClose={() => setOpen(null)} footer={done}>
        <Field label={t("Name, size and quantity", "الاسم والمقاس والكمية")}>{(a) => <textarea className="input" {...a} rows={4} maxLength={1500} value={b.other} onChange={(e) => basket.other(e.target.value)} placeholder={t("For example: cotton rolls 500 g, 20 cartons", "مثال: رول قطن 500 جم، 20 كرتونة")} />}</Field>
      </Sheet>}
      <noscript><p className="card pad">{t("Please call us to order: ", "للطلب اتصل بنا: ")}<Link href={link("contact")}>{t("contact numbers", "أرقام التواصل")}</Link></p></noscript>
    </div>
  );
}

const Photo = ({ g }: { g: GroupView }) => <span className="thumb" style={{ "--bg": g.bg } as CSSProperties}><Img src={g.img} alt="" show={SHOW.thumb} className={g.whole ? "whole" : undefined} /></span>;

function Lines({ lang, lines, extras = [] }: { lang: Lang; lines: Line[]; extras?: (readonly [string, string])[] }) {
  return (
    <ul className="lines">
      {lines.map((l) => <li key={l.row.id}><span><span>{l.g.name}</span>{l.g.rows.length > 1 && <small>{l.row.size}</small>}</span><b>{count(lang, l.n, l.u)}</b></li>)}
      {extras.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}
    </ul>
  );
}

/** A product's sizes, each with what it holds and how many are wanted. */
const Sizes = ({ g, quantity, changed }: { g: GroupView; quantity: (r: ItemView) => ReactNode; changed: Record<string, { n: number }> }) => (
  <ul className="sizes">{g.rows.map((r) => <li key={r.id} className={changed[r.id] ? "on" : undefined}><span className="size-text"><strong>{r.size}</strong><small>{r.holds}</small></span>{quantity(r)}</li>)}</ul>
);

/** One product's sizes on a phone. The photo follows the size being ordered. */
function ItemsSheet({ lang, g, quantity, changed, onClose }: { lang: Lang; g: GroupView; quantity: (r: ItemView) => ReactNode; changed: Record<string, { n: number }>; onClose: () => void }) {
  const { t } = i18n(lang), was = useRef(changed), [at, setAt] = useState(() => g.rows.find((r) => changed[r.id]) ?? g.rows[Math.min(2, g.rows.length - 1)]);
  useEffect(() => { const r = g.rows.find((x) => changed[x.id]?.n !== was.current[x.id]?.n); was.current = changed; if (r) setAt(r); }, [changed, g]);
  return (
    <Sheet lang={lang} title={g.name} onClose={onClose} footer={(close) => <button type="button" className="btn main" onClick={close}>{t("Done", "تم")}</button>}>
      <div className="sheet-photo" style={{ "--bg": g.bg } as CSSProperties}><Img key={at.img} src={at.img} alt={g.rows.length > 1 ? at.size : ""} show={SHOW.wide} className={g.whole ? "whole" : undefined} eager /></div>
      <Sizes g={g} quantity={quantity} changed={changed} />
    </Sheet>
  );
}
