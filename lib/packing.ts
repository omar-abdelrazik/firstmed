/** Box and carton lines for one size, as printed on the carton labels. */
import { fmt, type I18n } from "./i18n";

/** Arabic counted noun after a number: 3–10 take the plural, everything else the singular. */
const pieces = (n: number) => (n >= 3 && n <= 10 ? " قطع" : " قطعة");

export const boxLine = ({ t }: I18n, pcs: number) => t(`Box of ${pcs}`, `علبة ${pcs}${pieces(pcs)}`);
export const pcsN = ({ t }: I18n, n: number) => t(`${fmt(n)} pieces`, `${fmt(n)}${pieces(n)}`);
export const cartonN = ({ t }: I18n, carton: number, pcs: number) =>
  t(`${carton} boxes, ${fmt(carton * pcs)} pieces in total`, `${carton} علبة، بإجمالي ${fmt(carton * pcs)} قطعة`);
export const cartonLine = ({ t }: I18n, carton: number, pcs: number) =>
  t(`Carton of ${carton} boxes, ${fmt(carton * pcs)} pieces`, `الكرتونة ${carton} علبة، بإجمالي ${fmt(carton * pcs)} قطعة`);
