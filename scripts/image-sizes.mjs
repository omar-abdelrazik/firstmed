// Writes lib/image-sizes.json: the width and height of every image under public/assets/img,
// so each <Image> gets its real size (no layout shift). Runs before every build.
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { imageSize } from "image-size";

const root = join(process.cwd(), "public", "assets");
const out = {};
(function walk(dir) {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(webp|png|jpe?g|gif|svg|avif)$/i.test(name)) {
      const { width, height } = imageSize(readFileSync(p));
      out[relative(root, p).split(sep).join("/")] = [width, height];
    }
  }
})(join(root, "img"));
writeFileSync(join(process.cwd(), "lib", "image-sizes.json"), JSON.stringify(out, null, 0).replace(/\],/g, "],\n") + "\n");
console.log(`image sizes: ${Object.keys(out).length} images`);
