"use client";
import { useCallback, useEffect, useId, useRef, type PointerEvent, type ReactNode } from "react";
import { Icon } from "./Icon";
import type { Lang } from "@/lib/i18n";

/** A sheet that rises from the bottom of a phone, and a window in the middle of a laptop. Closes by its button, outside it, Escape, or a pull down. */
export function Sheet({ lang, title, onClose, children, footer }: { lang: Lang; title: string; onClose: () => void; children: ReactNode; footer?: (close: () => void) => ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null), box = useRef<HTMLDivElement>(null), from = useRef<number | null>(null), id = useId();
  useEffect(() => {
    ref.current?.showModal();
    document.documentElement.classList.add("held");
    return () => document.documentElement.classList.remove("held");
  }, []);
  const close = useCallback(() => {
    const d = ref.current;
    if (!d || d.dataset.away) return;
    d.dataset.away = "1";
    window.setTimeout(onClose, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180);
  }, [onClose]);

  const down = (e: PointerEvent<HTMLElement>) => { if (e.pointerType !== "mouse" && !(e.target as Element).closest("button")) { from.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); } };
  const move = (e: PointerEvent) => { if (from.current !== null && box.current) box.current.style.transform = `translateY(${Math.max(0, e.clientY - from.current)}px)`; };
  const up = (e: PointerEvent) => {
    if (from.current === null) return;
    const far = e.clientY - from.current > 90;
    from.current = null;
    if (far) close(); else if (box.current) box.current.style.transform = "";
  };

  return (
    <dialog ref={ref} className="sheet" aria-labelledby={id} onCancel={(e) => { e.preventDefault(); close(); }} onClick={(e) => { if (e.target === ref.current) close(); }}>
      <div className="sheet-box" ref={box}>
        <header onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <h2 id={id}>{title}</h2>
          <button type="button" className="icon-btn" aria-label={lang === "ar" ? "إغلاق" : "Close"} onClick={close}><Icon name="close" /></button>
        </header>
        <div className="sheet-body">{children}</div>
        {footer && <footer>{footer(close)}</footer>}
      </div>
    </dialog>
  );
}
