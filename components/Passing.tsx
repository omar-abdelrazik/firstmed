"use client";
import { type ReactNode, useEffect, useRef } from "react";

/** Marks that pass by in one slow line. The list is written four times so that it never shows an end; only the first is read aloud.
 *  The line waits until it is on the screen, so that whoever arrives sees the first marks first, and it rests when it is off the screen. */
export function Passing({ children }: { children: ReactNode }) {
  const line = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = line.current!;
    const watch = new IntersectionObserver(([e]) => el.toggleAttribute("data-rest", !e.isIntersecting), { threshold: .5 });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return <div className="passing" ref={line} data-rest="">{[0, 1, 2, 3].map((n) => <ul key={n} aria-hidden={n ? true : undefined}>{children}</ul>)}</div>;
}
