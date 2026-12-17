"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { href, pagePath, type Lang } from "@/lib/i18n";
import { hasDock } from "@/lib/pages";

/**
 * Phones: the header steps aside while reading down and comes back on the way up (a partially persistent header).
 * The quick-actions dock shows once the page's own buttons have scrolled away, and steps aside for forms,
 * the contact band, the footer, any page button in the strip where it sits, and the keyboard.
 */
export function Dock({ lang, wa }: { lang: Lang; wa: string }) {
  const pathname = usePathname();
  const show = hasDock(pagePath(pathname).path);
  const [off, setOff] = useState(true);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const d = document, body = d.body;
    const phone = window.matchMedia("(max-width: 860px)");
    let lastY = window.pageYOffset, ticking = false, frame = 0, resizeTimer = 0;
    const near: Element[] = [], band: Element[] = [];
    const track = (list: Element[]) => (entries: IntersectionObserverEntry[]) => {
      entries.forEach((e) => {
        const i = list.indexOf(e.target);
        if (e.isIntersecting && i < 0) list.push(e.target);
        if (!e.isIntersecting && i > -1) list.splice(i, 1);
      });
      update();
    };
    function update() {
      ticking = false;
      const y = window.pageYOffset, dy = y - lastY;
      if (!phone.matches || body.classList.contains("menu-open") || y < 90) body.classList.remove("hdr-hide");
      else if (dy > 6) body.classList.add("hdr-hide");
      else if (dy < -6) body.classList.remove("hdr-hide");
      if (Math.abs(dy) > 6 || y < 90) lastY = y;
      setOff(y < 260 || near.length > 0 || band.length > 0 || body.classList.contains("hdr-hide"));
    }
    const onScroll = () => { if (!ticking) { ticking = true; frame = requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });

    let io: IntersectionObserver | undefined, bio: IntersectionObserver | undefined;
    const watchBand = () => {
      bio?.disconnect();
      band.length = 0;
      /* the bottom strip of the screen, where the dock sits */
      bio = new IntersectionObserver(track(band), { rootMargin: `-${Math.max(0, window.innerHeight - 130)}px 0px 0px 0px` });
      d.querySelectorAll("main .btn, main .szc-add, main .dressing").forEach((el) => bio!.observe(el));
    };
    const onResize = () => { clearTimeout(resizeTimer); resizeTimer = window.setTimeout(watchBand, 200); };
    if (show) {
      io = new IntersectionObserver(track(near));
      d.querySelectorAll(".hero .actions, form, .cta-band, .site-footer").forEach((el) => io!.observe(el));
      watchBand();
      window.addEventListener("resize", onResize);
    }
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
      clearTimeout(resizeTimer);
      io?.disconnect();
      bio?.disconnect();
    };
  }, [pathname, show]);

  useEffect(() => {
    if (!show) return;
    const onIn = (e: FocusEvent) => { if ((e.target as Element).matches?.("input, select, textarea")) setTyping(true); };
    const onOut = () => setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => { document.removeEventListener("focusin", onIn); document.removeEventListener("focusout", onOut); };
  }, [show]);

  if (!show) return null;
  const ar = lang === "ar";
  return (
    <nav className={`dock${off ? " is-off" : ""}${typing ? " is-typing" : ""}`} aria-label={ar ? "إجراءات سريعة" : "Quick actions"}>
      <Link className="dock-cta" href={href("services/supply#request", lang)}>{ar ? "اطلب توريدة" : "Request a quote"}</Link>
      <a className="dock-wa" href={`https://wa.me/${wa}`} target="_blank" rel="noopener" aria-label={ar ? "واتساب" : "WhatsApp"}><Icon name="whatsapp" /></a>
    </nav>
  );
}
