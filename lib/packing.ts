/** Box and carton lines for one size, as printed on the carton labels. */
import type { I18n } from "./i18n";

/** Arabic counted noun after a number: 3–10 take the plural, everything else the singular. */
const pieces = (n: number) => (n >= 3 && n <= 10 ? " قطع" : " قطعة");

export const boxLine = ({ t }: I18n, pcs: number) => t(`Box of ${pcs}`, `علبة ${pcs}${pieces(pcs)}`);
