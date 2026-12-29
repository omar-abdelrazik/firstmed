"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** A link of the header, the phone's bar or the footer. Pressed on the very page it leads to, the framework's own link leaves the reader where he is; this one takes him to the top of it. */
export function Go({ href, onClick, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const here = usePathname().replace(/\/+$/, "") || "/";
  return <Link {...rest} href={href} onClick={(e) => {
    onClick?.(e);
    if (href !== here || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (location.hash || location.search) history.replaceState(null, "", href);
    scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }} />;
}
