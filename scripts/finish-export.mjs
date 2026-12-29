// After "next build": completes out/ for a plain file host.
//  - 404.html and en/404.html: the "page not found" page in each language
//  - _redirects: the addresses of the old static site (".html", and Arabic under /ar), to the same page here, and pages that moved
//  - _headers: long caching for files whose name changes with their content, and security headers
import { existsSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = join(process.cwd(), "out");

for (const dir of ["", "en"]) {
  renameSync(join(out, dir, "missing.html"), join(out, dir, "404.html"));
  for (const name of readdirSync(join(out, dir))) {
    if (name === "missing" || name === "missing.txt") rmSync(join(out, dir, name), { recursive: true });
  }
}
for (const name of ["_not-found", "_not-found.html", "_not-found.txt", "404"]) rmSync(join(out, name), { recursive: true, force: true });
rmSync(join(out, "_img", ".stamp.json"), { force: true });

const src = readFileSync(join(process.cwd(), "lib", "pages.ts"), "utf8");
const paths = [...src.matchAll(/\{ path: "([^"]*)"/g)].map((m) => m[1]);
for (const p of paths) {
  for (const lang of ["", "en"]) {
    const file = p === "" ? (lang ? "en.html" : "index.html") : join(lang, `${p}.html`);
    if (!existsSync(join(out, file))) throw new Error(`page missing from the export: ${file}`);
  }
}

const old = paths.flatMap((p) => {
  const file = (p === "" ? "index" : p === "services" ? "services/index" : p) + ".html";
  const en = p ? `/en/${p}` : "/en";
  return [`/${file} /${p} 301`, `/en/${file} ${en} 301`, `/ar/${file} /${p} 301`];
});
const moved = [...src.matchAll(/\{ from: "([^"]+)", to: "([^"]+)" \}/g)].flatMap(([, from, to]) => ["", ".html"].flatMap((end) => [`/${from}${end} /${to} 301`, `/en/${from}${end} /en/${to} 301`, `/ar/${from}${end} /${to} 301`]));
writeFileSync(join(out, "_redirects"), [
  ...moved,
  ...old,
  "/ar / 301",
  "/ar/* /:splat 301",
].join("\n") + "\n");

const forever = "  Cache-Control: public, max-age=31536000, immutable";
writeFileSync(join(out, "_headers"), [
  "/*",
  "  Strict-Transport-Security: max-age=63072000",
  "  X-Content-Type-Options: nosniff",
  "  Referrer-Policy: strict-origin-when-cross-origin",
  "/_next/static/*", forever,
  "/assets/fonts/*", forever,
  "/_img/*", "  Cache-Control: public, max-age=604800",
  "/assets/img/*", "  Cache-Control: public, max-age=604800",
].join("\n") + "\n");
console.log(`export: ${paths.length * 2} pages, ${old.length + moved.length + 2} redirects`);
