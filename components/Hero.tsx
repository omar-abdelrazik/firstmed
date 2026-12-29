"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { Icon } from "./Icon";
import { Img, SHOW } from "./Img";
import { i18n, type Lang } from "@/lib/i18n";

export interface Shown { img: string; alt: string; name: string; href: string }
/** How long each product stays, in milliseconds. */
const STAY = 2800;

/** The top of the home page: the group's name on its own green, and under it the products, one at a time. They keep turning whatever a mouse or a finger does on them;
 *  only the pause button stops them. A finger that is still down, and a keyboard on one of the links, hold them for as long as they are there. */
export function Hero({ lang, items, children }: { lang: Lang; items: Shown[]; children: ReactNode }) {
  const { t, ar } = i18n(lang), [at, setAt] = useState(0), [run, setRun] = useState(true), [held, setHeld] = useState(false);
  const from = useRef<[number, number] | null>(null), photos = useRef<HTMLAnchorElement>(null), now = items[at];
  const go = (n: number) => setAt((n + items.length) % items.length);
  useEffect(() => {
    if (!run || held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    /* nobody is looking, or the next photo is still on its way: a moment later, then */
    const turn = () => { const next = photos.current?.children[(at + 1) % items.length] as HTMLImageElement | undefined; if (document.hidden || scrollY > innerHeight * .8 || !next?.complete) id = window.setTimeout(turn, 300); else go(at + 1); };
    id = window.setTimeout(turn, STAY);
    return () => clearTimeout(id);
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
             onTouchStart={(e) => { from.current = [e.touches[0].clientX, e.touches[0].clientY]; setHeld(true); }} onTouchEnd={lift} onTouchCancel={() => { from.current = null; setHeld(false); }}
             onFocus={(e) => setHeld(e.target.matches(":focus-visible"))} onBlur={() => setHeld(false)}>
          <Link className="hero-photos" href={now.href} ref={photos} tabIndex={-1} draggable={false}>{items.map((x, i) => <Img key={x.img} src={x.img} alt={i === at ? x.alt : ""} show={SHOW.screen} on={i === at} eager={!i} preload={!i} />)}</Link>
          <div className="hero-name">
            <Link href={now.href}>{now.name}<Icon name="next" size={16} /></Link>
            <button type="button" aria-label={run ? t("Pause", "إيقاف الحركة") : t("Play", "تشغيل الحركة")} onClick={() => setRun(!run)}><Icon name={run ? "pause" : "play"} size={16} /></button>
            <span className="hero-at" aria-hidden="true">{items.map((x, i) => <i key={x.img} data-on={i === at || undefined} />)}</span>
          </div>
          <div className="dots">{items.map((x, i) => <button type="button" key={x.img} aria-label={x.name} aria-current={i === at || undefined} onClick={() => go(i)} />)}</div>
        </div>
      </div>
    </section>
  );
}
