// Makes the small copies of every photo that <Img> asks for, at build time: public/_img/<width>/<path>.webp.
// The site is served as plain files, so there is no server to resize pictures on request.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";

const { images, devices, quality: QUALITY } = JSON.parse(readFileSync(join(process.cwd(), "lib", "image-widths.json"), "utf8"));
const WIDTHS = [...images, ...devices];
const assets = join(process.cwd(), "public", "assets");
const out = join(process.cwd(), "public", "_img");
const stampFile = join(out, ".stamp.json");

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(webp|png|jpe?g|avif)$/i.test(name)) files.push(p);
  }
})(join(assets, "img"));

const key = createHash("sha1").update(JSON.stringify({ WIDTHS, QUALITY }));
for (const f of files) key.update(f).update(readFileSync(f));
const stamp = key.digest("hex");
if (existsSync(stampFile) && JSON.parse(readFileSync(stampFile, "utf8")).stamp === stamp) {
  console.log("pictures: up to date");
  process.exit(0);
}

rmSync(out, { recursive: true, force: true });
let made = 0;
for (const f of files) {
  const rel = relative(assets, f).split(sep).join("/");
  const { width } = await sharp(f).metadata();
  for (const w of WIDTHS) {
    const to = join(out, String(w), rel + ".webp");
    mkdirSync(dirname(to), { recursive: true });
    await sharp(f).resize({ width: Math.min(w, width), withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(to);
    made++;
  }
}
writeFileSync(stampFile, JSON.stringify({ stamp }));
console.log(`pictures: ${made} copies of ${files.length} images`);
