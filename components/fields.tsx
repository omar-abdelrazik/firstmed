"use client";
import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { Icon } from "./Icon";
import { MOST } from "@/lib/basket";
import { i18n, type Lang } from "@/lib/i18n";
import { digits, unitName, type Unit } from "@/lib/words";

/** A label over its field, with one quiet line or one error under it. */
export function Field({ label, hint, error, children }: { label: ReactNode; hint?: ReactNode; error?: string; children: (a: { id: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode }) {
  const id = useId(), under = error ?? hint;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": under ? `${id}-u` : undefined })}
      {under && <p id={`${id}-u`} className={error ? "wrong" : "hint"}>{under}</p>}
    </div>
  );
}

export const Input = ({ onText, ...a }: { onText: (v: string) => void } & Omit<InputHTMLAttributes<HTMLInputElement>, "onChange">) =>
  <input className="input" {...a} onChange={(e) => onText(e.target.value)} />;

/** One answer out of a few, each a button to touch. */
export function Choose({ label, value, options, error, onChange }: { label: string; value: string; options: readonly (readonly [string, string])[]; error?: string; onChange: (v: string) => void }) {
  const id = useId();
  return (
    <div className="field">
      <span className="label" id={id}>{label}</span>
      <div className="choose" role="radiogroup" aria-labelledby={id} data-wrong={error ? "" : undefined}>
        {options.map(([v, name], i) => (
          <button type="button" key={v} role="radio" aria-checked={v === value} tabIndex={v === value || (!value && i === 0) ? 0 : -1} onClick={() => onChange(v)} onKeyDown={arrows}>{name}</button>
        ))}
      </div>
      {error && <p className="wrong">{error}</p>}
    </div>
  );
}
/** Arrow keys move between the buttons of one group, as they do between radio buttons. */
function arrows(e: React.KeyboardEvent<HTMLButtonElement>) {
  const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
  const step = { ArrowDown: 1, ArrowUp: -1, ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
  if (!step) return;
  e.preventDefault();
  const all = [...e.currentTarget.parentElement!.querySelectorAll("button")], to = all[(all.indexOf(e.currentTarget) + step + all.length) % all.length];
  to.focus(); to.click();
}

/** Two or three views of the same thing side by side; the chosen one is lifted. */
export function Seg<T extends string>({ label, value, options, onChange, small }: { label: string; value: T; options: readonly (readonly [T, string])[]; onChange: (v: T) => void; small?: boolean }) {
  return (
    <div className={small ? "seg seg-small" : "seg"} role="radiogroup" aria-label={label}>
      {options.map(([v, name]) => <button type="button" key={v} role="radio" aria-checked={v === value} tabIndex={v === value ? 0 : -1} onClick={() => onChange(v)} onKeyDown={arrows}>{name}</button>)}
    </div>
  );
}

/** How many: one quiet plus until something is chosen, then minus, the number itself to type over, and plus. */
export function Stepper({ lang, name, value, onChange }: { lang: Lang; name: string; value: number; onChange: (n: number) => void }) {
  const { t } = i18n(lang), [draft, setDraft] = useState<string | null>(null);
  return (
    <span className={value || draft !== null ? "stepper" : "stepper is-zero"} role="group" aria-label={name}>
      <button type="button" className="less" aria-label={t("One less", "أقل بواحد")} onClick={() => onChange(value - 1)}><Icon name="minus" size={18} /></button>
      <input inputMode="numeric" autoComplete="off" aria-label={t("Quantity: ", "الكمية: ") + name} value={draft ?? (value || "")} onFocus={(e) => { setDraft(String(value || "")); const x = e.target; requestAnimationFrame(() => x.select()); }}
             onChange={(e) => { const v = digits(e.target.value).replace(/\D/g, "").slice(0, 5); setDraft(v); if (Number(v)) onChange(Math.min(Number(v), MOST)); }}
             onBlur={() => { if (draft !== null && !Number(draft)) onChange(0); setDraft(null); }} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); e.currentTarget.blur(); } }} />
      <button type="button" className="moreq" aria-label={value ? t("One more", "أكثر بواحد") : t("Add ", "إضافة ") + name} onClick={() => onChange(value + 1)}><Icon name="plus" size={18} /></button>
    </span>
  );
}

/** What is counted: cartons or boxes where an item comes in both, its own pack otherwise, and a sample to try first. */
export const Units = ({ lang, value, own, samples, onChange }: { lang: Lang; value: Unit; own?: Unit; samples?: boolean; onChange: (u: Unit) => void }) =>
  <Seg small label={lang === "ar" ? "الوحدة" : "Unit"} value={value} onChange={onChange} options={[...(own ? [own] : (["carton", "box"] as const)), ...(samples ? (["sample"] as const) : [])].map((u) => [u, unitName(lang, u)] as const)} />;
