"use client";
import { useState } from "react";
import { Field } from "./fields";
import { Done, Failed, PersonFields, SendButton, usePerson } from "./person";
import { i18n, type Lang } from "@/lib/i18n";
import type { AnswerView, PlaceView } from "@/lib/items";

/** Ask for an item we do not make: one box to describe it, and who is asking. */
export function ImportForm({ lang, places, people }: { lang: Lang; places: PlaceView[]; people: AnswerView[] }) {
  const { t } = i18n(lang), p = usePerson({ lang, places, people }), [item, setItem] = useState("");
  const title = t("Import request to 3MA", "طلب استيراد إلى 3MA"), what = [`${t("Item", "الصنف")}: ${item.trim()}`];
  if (p.sent) return <Done p={p} />;
  return (
    <div ref={p.box}><form className="card pad short-form" noValidate onSubmit={(e) => {
      e.preventDefault();
      if (p.ready(item.trim().length < 3 ? t("Write the item you need", "اكتب الصنف الذي تحتاجه") : undefined)) void p.send({ kind: "import", items: [], other: item.trim() }, title, what).then((ok) => { if (ok) setItem(""); });
    }}>
      <Field label={t("The item, its specification and the quantity", "الصنف ومواصفته والكمية")} error={p.wrong.items}>{(a) => <textarea className="input" {...a} rows={3} maxLength={1500} value={item} onChange={(e) => { setItem(e.target.value); p.setWrong(({ items: _, ...w }) => w); }} placeholder={t("For example: 5 ml syringes, 200 boxes a month", "مثال: سرنجات 5 مل، 200 علبة شهريًا")} />}</Field>
      <PersonFields p={p} />
      <Failed p={p} text={p.message(title, what)} />
      <SendButton p={p}>{t("Send the request", "إرسال الطلب")}</SendButton>
      <p className="privacy">{t("We use these details only to answer you.", "نستخدم هذه البيانات للرد عليك فقط.")}</p>
    </form></div>
  );
}
