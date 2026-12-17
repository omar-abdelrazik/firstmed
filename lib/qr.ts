import QRCode from "qrcode";

/** A QR code as an SVG string (dark modules only, in the text colour), to scan a WhatsApp link from a desktop screen. */
export function qrSvg(text: string, label: string): string {
  const { modules } = QRCode.create(text, { errorCorrectionLevel: "M" });
  const n = modules.size;
  let d = "";
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (!modules.get(y, x)) continue;
      let run = 1;
      while (x + run < n && modules.get(y, x + run)) run++;
      d += `M${x} ${y}h${run}v1h-${run}z`;
      x += run - 1;
    }
  }
  const safe = label.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return `<svg viewBox="0 0 ${n} ${n}" class="qr" role="img" aria-label="${safe}" shape-rendering="crispEdges"><path fill="currentColor" d="${d}"/></svg>`;
}
