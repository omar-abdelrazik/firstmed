/** Small line icons, all drawn on one 24 px grid with one line weight. */
const P = {
  home: "M4 11l8-7 8 7v9h-5.500v-5.500h-5V20H4z",
  products: "M4 4.500h6.500V11H4zM13.500 4.500H20V11h-6.500zM4 13.500h6.500V20H4zM13.500 13.500H20V20h-6.500z",
  order: "M8 5H5.500v15.500h13V5H16M8.500 3.500h7v3.500h-7zM8.500 11.500h7M8.500 15.500h4.500",
  contact: "M5 4h4l1.500 5-2.500 1.500a11 11 0 0 0 5.500 5.500L15 13.500l5 1.500v4c0 .6-.4 1-1 1C10.700 20 4 13.300 4 5c0-.6.4-1 1-1z",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  factory: "M3 20V10l6 4v-4l6 4V6h4l2 14zM8 20v-3M13 20v-3",
  supply: "M2.500 6.500h11.500v10H2.500zM14 10h4l3.500 3.500v3H14M6.500 19.500a1.800 1.800 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600M17 19.500a1.800 1.800 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600",
  import: "M12 3v10M8 9.500l4 4 4-4M4 15v4.500h16V15",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M3.500 12h17M12 3c2.500 2.600 3.700 5.600 3.700 9S14.500 18.400 12 21c-2.500-2.600-3.700-5.600-3.700-9S9.500 5.600 12 3",
  hospital: "M5 20.500v-14h14v14M3 20.500h18M12 9.500v5M9.500 12h5M10 20.500v-3h4v3",
  clinic: "M6 3.500H4.500v5a4.500 4.500 0 0 0 9 0v-5H12M9 13v2.500a5 5 0 0 0 10 0V13M19 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4",
  pharmacy: "M10.600 19.900a4.600 4.600 0 0 1-6.500-6.500l9.300-9.300a4.600 4.600 0 0 1 6.500 6.500zM8.800 8.700l6.500 6.500",
  tender: "M6.500 3.500h7.500l4 4v13H6.500zM14 3.500v4h4M9.500 14l2 2 3.500-3.500",
  trader: "M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8",
  brand: "M12.500 4H20v7.500l-8.500 8.500-7.500-7.500zM16.200 7.800h.01",
  people: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7M2.500 20c.5-3.500 3-5.500 6.500-5.500s6 2 6.500 5.500M16 4.300a3.500 3.500 0 0 1 0 6.400M18 14.800c2 .8 3.200 2.600 3.500 5.200",
  question: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M9.500 9.700c.2-1.400 1.200-2.200 2.600-2.200 1.500 0 2.500.9 2.500 2.200 0 1.900-2.600 1.900-2.600 3.800M12 16.700h.01",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  pause: "M8.500 6v12M15.500 6v12",
  play: "M8 5.500l10.500 6.500L8 18.500z",
  close: "M6 6l12 12M18 6L6 18",
  check: "M5 12.500l4.500 4.500L19 7.500",
  /** points to where reading goes on; the stylesheet turns it around on Arabic pages */
  next: "M9 5l7 7-7 7",
  down: "M6 9l6 6 6-6",
  pin: "M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5",
  mail: "M3.500 5.500h17v13h-17zM4 6.500l8 6.500 8-6.500",
} as const;
export type IconName = keyof typeof P;
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg className={name === "next" ? "icon icon-next" : "icon"} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth={name === "more" ? 3 : 1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[name]} /></svg>
  );
}
