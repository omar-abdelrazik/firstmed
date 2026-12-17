"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { pagePath } from "@/lib/i18n";
import { hasCtaBand } from "@/lib/pages";

/** The contact band, on every page except the contact page. */
export function OnlyWithCtaBand({ children }: { children: ReactNode }) {
  return hasCtaBand(pagePath(usePathname()).path) ? children : null;
}

/** This year, also on a page built last year. */
export function Year({ initial }: { initial: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span data-year>{year}</span>;
}
