/** Small line icons, drawn in the text colour. */
export type IconName =
  | "chevron" | "sun" | "moon" | "menu" | "close" | "whatsapp" | "check" | "pin" | "factory" | "truck" | "import"
  | "globe" | "phone" | "mail" | "hospital" | "clinic" | "pharmacy" | "tender" | "boxes" | "copy";

const line = { fill: "none", stroke: "currentColor", "aria-hidden": true } as const;

export function Icon({ name }: { name: IconName }) {
  switch (name) {
    case "chevron":
      return <svg viewBox="0 0 24 24" {...line} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>;
    case "sun":
      return <svg className="sun" viewBox="0 0 24 24" {...line} strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" /></svg>;
    case "moon":
      return <svg className="moon" viewBox="0 0 24 24" {...line} strokeWidth="1.8" strokeLinejoin="round"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" /></svg>;
    case "menu":
      return <svg className="i-menu" viewBox="0 0 24 24" {...line} strokeWidth="1.8" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
    case "close":
      return <svg className="i-close" viewBox="0 0 24 24" {...line} strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>;
    case "whatsapp":
      return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3a.5.5 0 0 0 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z" /></svg>;
    case "check":
      return <svg viewBox="0 0 24 24" {...line} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>;
    case "pin":
      return <svg viewBox="0 0 24 24" {...line} strokeWidth="1.8"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>;
    case "factory":
      return <svg viewBox="0 0 32 32" {...line} strokeWidth="1.6" strokeLinejoin="round"><path d="M3 28V14l7 4v-4l7 4v-4l7 4V5h5v23z" /><path d="M8 23h3M15 23h3M22 23h3" /></svg>;
    case "truck":
      return <svg viewBox="0 0 32 32" {...line} strokeWidth="1.6" strokeLinejoin="round"><path d="M2.5 8h17v14h-17zM19.5 13h5.5l4.5 5v4h-10z" /><circle cx="8" cy="24" r="2.6" /><circle cx="24" cy="24" r="2.6" /></svg>;
    case "import":
      return <svg viewBox="0 0 32 32" {...line} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l11-7 11 7v13H5z" /><path d="M16 11v10M11.5 17l4.5 4.5 4.5-4.5" /></svg>;
    case "globe":
      return <svg viewBox="0 0 32 32" {...line} strokeWidth="1.6"><circle cx="16" cy="16" r="12.5" /><path d="M3.5 16h25M16 3.5c3.6 3.6 5.2 8 5.2 12.5S19.6 24.9 16 28.5M16 3.5c-3.6 3.6-5.2 8-5.2 12.5s1.6 8.9 5.2 12.5" /></svg>;
    case "phone":
      return <svg viewBox="0 0 24 24" {...line} strokeWidth="1.8" strokeLinejoin="round"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg>;
    case "mail":
      return <svg viewBox="0 0 24 24" {...line} strokeWidth="1.8" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6l8.5 7 8.5-7" /></svg>;
    case "hospital":
      return <svg viewBox="0 0 32 32" {...line} strokeWidth="1.6" strokeLinejoin="round"><path d="M5 28V9h22v19M2 28h28" /><path d="M16 12v8M12 16h8" /><path d="M13 28v-4h6v4" /></svg>;
    case "clinic":
      return <svg viewBox="0 0 32 32" {...line} strokeWidth="1.6" strokeLinejoin="round"><path d="M4 14L16 5l12 9v14H4z" /><path d="M16 14v8M12 18h8" /></svg>;
    case "pharmacy":
      return <svg viewBox="0 0 32 32" {...line} strokeWidth="1.6" strokeLinejoin="round"><rect x="4" y="9" width="24" height="19" rx="2" /><path d="M8 9V5h16v4M16 13.5v10M11 18.5h10" /></svg>;
    case "tender":
      return <svg viewBox="0 0 32 32" {...line} strokeWidth="1.6" strokeLinejoin="round"><path d="M7 3h13l6 6v20H7z" /><path d="M20 3v6h6M11.5 18.5l3 3 6-6.5" /></svg>;
    case "boxes":
      return <svg viewBox="0 0 32 32" {...line} strokeWidth="1.6" strokeLinejoin="round"><path d="M3 17h12v11H3zM17 17h12v11H17zM10 5h12v11H10z" /><path d="M7.5 17v4M21.5 17v4M14.5 5v4" /></svg>;
    case "copy":
      return <svg viewBox="0 0 24 24" {...line} strokeWidth="1.8" strokeLinejoin="round"><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></svg>;
  }
}
