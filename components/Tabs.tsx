"use client";
import { Children, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

/** Tabs that follow the ARIA pattern: arrow keys move between tabs (mirrored in Arabic), Home and End jump. */
export function Tabs({ label, tabs, children }: { label: string; tabs: { id: string; icon: IconName; name: string }[]; children: ReactNode }) {
  const [on, setOn] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const panels = Children.toArray(children);

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = tabs.length, rtl = document.documentElement.dir === "rtl";
    let j: number | null = null;
    if (e.key === "ArrowRight") j = rtl ? i - 1 : i + 1;
    else if (e.key === "ArrowLeft") j = rtl ? i + 1 : i - 1;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = n - 1;
    if (j === null) return;
    e.preventDefault();
    const k = (j + n) % n;
    setOn(k);
    refs.current[k]?.focus();
  };

  return (
    <div className="atabs">
      <div className="atabs-list" role="tablist" aria-label={label}>
        {tabs.map((tab, i) => (
          <button key={tab.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`tab-${tab.id}`}
                  aria-controls={`panel-${tab.id}`} aria-selected={i === on} tabIndex={i === on ? undefined : -1}
                  onClick={() => setOn(i)} onKeyDown={(e) => onKey(e, i)}>
            <Icon name={tab.icon} /><span>{tab.name}</span>
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div key={tab.id} className="atab" role="tabpanel" id={`panel-${tab.id}`} aria-labelledby={`tab-${tab.id}`} tabIndex={0} hidden={i !== on}>
          {panels[i]}
        </div>
      ))}
    </div>
  );
}
