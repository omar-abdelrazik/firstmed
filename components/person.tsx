"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Choose, Field, Input } from "./fields";
import { Icon } from "./Icon";
import { WhatsApp } from "./People";
import { i18n, type Lang } from "@/lib/i18n";
import type { AnswerView, PlaceView } from "@/lib/items";
import { arrived, cameFrom, phoneOk, reader, record, type OrderSent } from "@/lib/send";
import { digits } from "@/lib/words";

export interface Person { buyer: string; name: string; phone: string; place: string; email: string; website: string }
export type Wrong = Partial<Record<keyof Person | "items", string>>;
export interface Sent { number: number; text: string; to: AnswerView }
const BLANK: Person = { buyer: "", name: "", phone: "", place: "", email: "", website: "" };
export const chat = (to: AnswerView, text: string) => `https://wa.me/${to.wa}?text=${encodeURIComponent(text)}`;

/** What every form shares: who is asking, what is missing, and sending. The order is recorded and numbered first; WhatsApp comes after, and stands in if recording fails. */
export function usePerson({ lang, abroad = false, places, people }: { lang: Lang; abroad?: boolean; places: PlaceView[]; people: AnswerView[] }) {
  const { t } = i18n(lang), box = useRef<HTMLDivElement>(null), key = useRef("");
  const [f, setF] = useState(BLANK), [wrong, setWrong] = useState<Wrong>({}), [state, setState] = useState<"edit" | "sending" | "failed">("edit"), [sent, setSent] = useState<Sent | null>(null);
  const place = places.find((p) => p.id === f.place), to = people.find((p) => p.id === place?.to) ?? people[0];
  const buyers: [string, string][] = abroad
    ? [["hospital", t("Hospital or medical centre", "مستشفى أو مركز طبي")], ["trader", t("Distributor or importer", "موزع أو مستورد")], ["public", t("Government body", "جهة حكومية")]]
    : [["hospital", t("Hospital", "مستشفى")], ["clinic", t("Clinic or centre", "عيادة أو مركز")], ["pharmacy", t("Pharmacy", "صيدلية")], ["trader", t("Trader or distributor", "تاجر أو موزع")], ["public", t("Government body", "جهة حكومية")]];
  const put = (x: Partial<Person>) => { setF((v) => ({ ...v, ...x })); setWrong((w) => { const n = { ...w }; for (const k of Object.keys(x)) delete n[k as keyof Person]; return n; }); };
  const seen = () => requestAnimationFrame(() => box.current?.scrollIntoView({ block: "start", behavior: "instant" }));

  /* whoever read the page for pharmacies starts as a pharmacy */
  useEffect(() => { arrived(); const kind = reader(); if (buyers.some(([v]) => v === kind)) put({ buyer: kind }); }, []); // once

  /* the way out is brought into view: on a phone it would sit under the bar */
  useEffect(() => {
    if (state === "failed") [...(box.current?.querySelectorAll<HTMLElement>(".failed") ?? [])].find((x) => x.offsetParent)?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [state]);

  /** Says what is missing and goes to the first of it. `items` is the form's own complaint, about what is being asked for. */
  function ready(items?: string): boolean {
    const w: Wrong = {};
    if (items) w.items = items;
    if (!f.buyer) w.buyer = t("Choose one", "اختر نوع الجهة");
    if (f.name.trim().length < 2) w.name = t("Write your name or your organisation", "اكتب الاسم أو اسم الجهة");
    if (!phoneOk(f.phone)) w.phone = f.phone.trim() ? t("Check the number, a digit may be missing", "راجع الرقم، ربما ينقصه رقم") : t("Write a phone number to reach you on", "اكتب رقم هاتف نتواصل معك عليه");
    if (!f.place) w.place = abroad ? t("Choose the country", "اختر الدولة") : t("Choose the governorate", "اختر المحافظة");
    setWrong(w);
    if (Object.keys(w).length && !items) requestAnimationFrame(() => {
      const x = box.current?.querySelector<HTMLElement>("[data-wrong] button, [aria-invalid]");
      x?.focus({ preventScroll: true }); x?.closest(".field")?.scrollIntoView({ block: "center", behavior: "smooth" });
    });
    return !Object.keys(w).length;
  }
  /** The message for WhatsApp: a title, who is asking, and what. */
  const message = (title: string, what: string[], number?: number) => [title + (number ? t(`, no. ${number}`, `، رقم ${number}`) : ""), "",
    ...[[t("Buyer", "الجهة"), buyers.find(([v]) => v === f.buyer)?.[1]], [t("Name", "الاسم"), f.name], [t("Phone", "الهاتف"), f.phone], [t("Email", "البريد الإلكتروني"), abroad && f.email], [abroad ? t("Country", "الدولة") : t("Governorate", "المحافظة"), place?.name]].flatMap(([k, v]) => (v ? [`${k}: ${v}`] : [])), "", ...what].join("\n");

  async function send(order: Pick<OrderSent, "kind" | "items" | "other" | "prices" | "note">, title: string, what: string[]): Promise<boolean> {
    if (state === "sending") return false;
    setState("sending");
    key.current ||= crypto.randomUUID();
    const number = await record({ ...order, id: key.current, lang, buyer: f.buyer, name: f.name.trim(), phone: f.phone.trim(), email: abroad ? f.email.trim() : "", place: f.place, from: cameFrom(), website: f.website });
    if (number === null) { setState("failed"); return false; }
    setSent({ number, text: message(title, what, number), to });
    setState("edit"); setF(BLANK); key.current = ""; seen();
    return true;
  }
  return { lang, abroad, places, f, put, wrong, setWrong, state, sent, again: () => setSent(null), place, to, buyers, ready, message, send, box, seen };
}
export type PersonForm = ReturnType<typeof usePerson>;

/** The few questions about the person. */
export function PersonFields({ p }: { p: PersonForm }) {
  const { t } = i18n(p.lang), { f, put, wrong, abroad } = p;
  return (
    <>
      <Choose label={t("You are", "نوع الجهة")} value={f.buyer} options={p.buyers} error={wrong.buyer} onChange={(buyer) => put({ buyer })} />
      <div className="two">
        <Field label={t("Name or organisation", "الاسم أو اسم الجهة")} error={wrong.name}>{(a) => <Input {...a} value={f.name} onText={(name) => put({ name })} autoComplete="organization" maxLength={120} />}</Field>
        <Field label={abroad ? t("Phone or WhatsApp, with country code", "الهاتف أو واتساب بكود الدولة") : t("Phone number", "رقم الهاتف")} error={wrong.phone}>{(a) => <Input {...a} value={f.phone} onText={(v) => put({ phone: digits(v) })} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" maxLength={24} placeholder={abroad ? "+966" : "01"} />}</Field>
        <Field label={abroad ? t("Country", "الدولة") : t("Governorate", "المحافظة")} error={wrong.place} hint={!abroad && p.place ? t(`Followed by ${p.to.name}`, `يتابع طلبك ${p.to.name}`) : undefined}>
          {(a) => <span className="select"><select className="input" {...a} value={f.place} data-empty={f.place ? undefined : ""} onChange={(e) => put({ place: e.target.value })}><option value="" disabled>{t("Choose", "اختر")}</option>{p.places.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select><Icon name="down" size={18} /></span>}
        </Field>
        {abroad && <Field label={t("Email (optional)", "البريد الإلكتروني (اختياري)")}>{(a) => <Input {...a} value={f.email} onText={(email) => put({ email })} type="email" autoComplete="email" dir="ltr" maxLength={120} />}</Field>}
      </div>
      {/* hidden from people; programs that fill every box give themselves away */}
      <input className="trap" name="extra" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={(e) => put({ website: e.target.value })} />
    </>
  );
}

export const SendButton = ({ p, children }: { p: PersonForm; children: string }) => <button className="btn main" disabled={p.state === "sending"}>{p.state === "sending" ? i18n(p.lang).t("Sending…", "جاري الإرسال…") : children}</button>;

/** Recording failed: nothing written is lost, WhatsApp takes it as it is. */
export const Failed = ({ p, text }: { p: PersonForm; text: string }) => {
  const { t } = i18n(p.lang);
  return p.state === "failed" ? (
    <div className="failed" role="alert"><p>{t("Your order could not be recorded just now. Send it on WhatsApp as it is, or try again.", "تعذر تسجيل الطلب الآن. أرسله على واتساب كما هو، أو حاول مرة أخرى.")}</p><a className="btn act" href={chat(p.to, text)} target="_blank" rel="noopener"><WhatsApp size={26} />{t("Send on WhatsApp", "أرسل على واتساب")}</a></div>
  ) : null;
};

/** The order is with us: its number, who will call, and two icons to reach that person now. WhatsApp opens with a copy of the order. */
export function Done({ p, children }: { p: PersonForm; children?: ReactNode }) {
  const { t } = i18n(p.lang), { number, text, to } = p.sent!;
  return (
    <div className="order-done card" ref={p.box} role="status">
      <span className="done-mark"><Icon name="check" size={28} /></span>
      <h2>{t("We have your order", "وصلنا طلبك")}</h2>
      <p>{t(`Order number ${number}. We will call you back from ${to.name}.`, `رقم الطلب ${number}، وسيتواصل معك ${to.name}.`)}</p>
      {children}
      <p className="reach-line">{t("Or reach them now", "أو تواصل معه الآن")}</p>
      <div className="reach">
        <a href={chat(to, text)} target="_blank" rel="noopener" aria-label={t("Send a copy of the order on WhatsApp: ", "أرسل نسخة من الطلب على واتساب: ") + to.name}><WhatsApp size={60} /></a>
        {to.call && <a href={`tel:${to.tel}`} aria-label={t("Call: ", "اتصال: ") + to.name}><Icon name="contact" size={28} /></a>}
      </div>
      <button type="button" className="link" onClick={p.again}>{t("New order", "طلب جديد")}</button>
    </div>
  );
}
