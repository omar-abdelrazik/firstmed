"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { Icon } from "./Icon";
import { Img, SHOW } from "./Img";
import { i18n, type Lang } from "@/lib/i18n";

export interface Shown { img: string; alt: string; name: string; href: string }
/** How long each product stays, in milliseconds. */
const STAY = 5000;

/** The top of the home page: the group's name on its own green, and under it the products, one at a time. A finger, a dot or the pause button takes over. */
export function Hero({ lang, items, children }: { lang: Lang; items: Shown[]; children: ReactNode }) {
  const { t, ar } = i18n(lang), [at, setAt] = useState(0), [run, setRun] = useState(true), [held, setHeld] = useState(false), from = useRef<[number, number] | null>(null);
  const go = (n: number) => setAt((n + items.length) % items.length);
  useEffect(() => {
    if (!run || held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => { if (!document.hidden && scrollY < innerHeight * .8) setAt((n) => (n + 1) % items.length); }, STAY);
    return () => clearInterval(id);
  }, [run, held, at, items.length]);
  const lift = (e: TouchEvent) => {
    const a = from.current, b = e.changedTouches[0]; from.current = null; setHeld(false); if (!a) return;
    const x = b.clientX - a[0], y = b.clientY - a[1]; if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.4) go(at + ((x > 0) === ar ? 1 : -1));
  };
  return (
    <section className="hero">
      <img className="hero-mark" src="/assets/img/brand/3ma-mark.svg" width={146} height={100} alt="" />
      <div className="wrap hero-in">
        <div className="hero-text">{children}</div>
        <div className="hero-show" role="group" aria-roledescription={t("carousel", "عرض متتابع")} aria-label={t("Our products", "منتجاتنا")}
             onTouchStart={(e) => { from.current = [e.touches[0].clientX, e.touches[0].clientY]; setHeld(true); }} onTouchEnd={lift} onTouchCancel={() => setHeld(false)}
             onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
          <div className="hero-photos">{items.map((x, i) => <Img key={x.img} src={x.img} alt={i === at ? x.alt : ""} show={SHOW.screen} on={i === at} eager={!i} preload={!i} />)}</div>
          <div className="hero-name">
            <Link href={items[at].href}>{items[at].name}<Icon name="next" size={16} /></Link>
            <button type="button" aria-label={run ? t("Pause", "إيقاف الحركة") : t("Play", "تشغيل الحركة")} onClick={() => setRun(!run)}><Icon name={run ? "pause" : "play"} size={16} /></button>
          </div>
          <div className="dots">{items.map((x, i) => <button type="button" key={x.img} aria-label={x.name} aria-current={i === at || undefined} onClick={() => { go(i); setRun(false); }} />)}</div>
        </div>
      </div>
    </section>
  );
}
