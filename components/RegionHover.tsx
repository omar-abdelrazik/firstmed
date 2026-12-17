"use client";
import { useRef, type ReactNode, type SyntheticEvent } from "react";

/** A sales manager's card lights up its region on the map, and the other way round. */
export function RegionHover({ children }: { children: ReactNode }) {
  const lit = useRef<string | null>(null);
  const light = (root: HTMLElement, id: string | null) => {
    if (id === lit.current) return;
    lit.current = id;
    root.querySelectorAll(".mgr.is-on, .egmap-region.is-on").forEach((el) => el.classList.remove("is-on"));
    if (id) root.querySelectorAll(`.mgr[data-region="${id}"], .egmap-region[data-region="${id}"]`).forEach((el) => el.classList.add("is-on"));
  };
  const onEnter = (e: SyntheticEvent<HTMLDivElement>) =>
    light(e.currentTarget, (e.target as Element).closest("[data-region]")?.getAttribute("data-region") ?? null);
  const onLeave = (e: SyntheticEvent<HTMLDivElement>) => light(e.currentTarget, null);
  return (
    <div className="wrap coverage" onMouseOver={onEnter} onMouseLeave={onLeave} onFocus={onEnter} onBlur={onLeave}>
      {children}
    </div>
  );
}
