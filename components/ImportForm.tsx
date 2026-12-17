"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import { Icon } from "./Icon";
import { i18n, type Lang } from "@/lib/i18n";

/** Ask for an item to import: the request opens in WhatsApp, written out. Nothing is stored. */
export function ImportForm({ lang, wa }: { lang: Lang; wa: string }) {
  const { t } = i18n(lang);
  const [v, setV] = useState<Record<string, string>>({});
  const [bad, setBad] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const val = (k: string) => v[k] ?? "";
  const set = (k: string, value: string) => setV((x) => ({ ...x, [k]: value }));

  /* fields in the order the message lists them: name, label in the message, error when required and empty */
  const fields: [string, string, string?][] = [
    ["item", t("Item", "الصنف"), t("Write the item you need.", "اكتب الصنف الذي تحتاجه.")],
    ["qty", t("Quantity", "الكمية")],
    ["spec", t("Specification", "المواصفة")],
    ["type", t("Buyer", "نوع الجهة")],
    ["name", t("From", "من"), t("Add your name or your organisation.", "اكتب اسمك أو اسم الجهة.")],
    ["city", t("Delivery to", "التسليم في")],
    ["when", t("Needed by", "الموعد المطلوب")],
  ];

  function send(e: FormEvent) {
    e.preventDefault();
    const missing = fields.find(([k, , err]) => err && !val(k).trim());
    if (missing) {
      setBad(missing[0]);
      setMsg(missing[2]!);
      document.getElementById(`i-${missing[0]}`)?.focus();
      return;
    }
    setBad(null);
    setMsg("");
    const out = [t("Import request for 3MA Medical Supplies Group", "طلب استيراد إلى مجموعة 3MA للمستلزمات الطبية")];
    fields.forEach(([k, label]) => { const x = val(k).trim(); if (x) out.push(`${label}: ${x}`); });
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(out.join("\n"))}`, "_blank", "noopener");
  }

  const input = (k: string, label: ReactNode, extra: { placeholder?: string; autoComplete?: string } = {}) => (
    <div className="field">
      <label htmlFor={`i-${k}`}>{label}</label>
      <input id={`i-${k}`} name={k} value={val(k)} onChange={(e) => set(k, e.target.value)} aria-invalid={bad === k || undefined} {...extra} />
    </div>
  );

  return (
    <form className="form form--card" noValidate onSubmit={send}>
      <div className="form-row">
        {input("item", t("Item", "الصنف"), { placeholder: t("e.g. 5 ml syringes", "مثال: سرنجات 5 مل") })}
        {input("qty", t("Quantity", "الكمية"), { placeholder: t("e.g. 200 boxes a month", "مثال: 200 علبة شهريًا") })}
      </div>
      <div className="field">
        <label htmlFor="i-spec">{t("Specification", "المواصفة")} <small>{t("size, material, standard, brand if any", "المقاس، الخامة، المعيار، والماركة إن وجدت")}</small></label>
        <textarea id="i-spec" name="spec" value={val("spec")} onChange={(e) => set("spec", e.target.value)} />
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="i-type">{t("You are", "نوع الجهة")}</label>
          <select id="i-type" name="type" value={val("type")} onChange={(e) => set("type", e.target.value)}>
            <option value="">{t("Choose one", "اختر")}</option>
            {[t("A hospital", "مستشفى"), t("A clinic or medical centre", "عيادة أو مركز طبي"), t("A trader or distributor", "تاجر أو موزع"),
              t("A government body or tender", "جهة حكومية أو مناقصة"), t("Something else", "غير ذلك")].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        {input("name", t("Name or organisation", "الاسم أو اسم الجهة"), { autoComplete: "organization" })}
      </div>
      <div className="form-row">
        {input("city", t("Governorate or city", "المحافظة أو المدينة"), { autoComplete: "address-level2" })}
        {input("when", <>{t("Needed by", "الموعد المطلوب")} <small>{t("optional", "اختياري")}</small></>)}
      </div>
      <p className="form-msg" role="alert">{msg}</p>
      <div className="actions">
        <button className="btn btn--primary" type="submit"><Icon name="whatsapp" /> {t("Send on WhatsApp", "أرسل على واتساب")}</button>
      </div>
      <p className="form-note">{t("WhatsApp opens with your request written out. This website stores nothing you type.", "يفتح واتساب برسالة مكتوب فيها طلبك. ولا يحفظ هذا الموقع أي بيانات تكتبها.")}</p>
    </form>
  );
}
