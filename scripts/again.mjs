/**
 * A page that repairs itself. While a new version is spreading over Cloudflare, one of its servers may already hand out the new page
 * and still answer "not found" for the new page's scripts. The browser then keeps that "not found" for a year, as _headers tells it to
 * keep every script, and the page never starts on that device. So each page begins with a few lines that notice a script or a style that
 * did not arrive, ask for them again past the browser's memory until they are there, and open the page once more. At most once a minute.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CODE = `(()=>{let on=0;const mine="/_next/static/",key="again",go=async n=>{
const all=[...document.querySelectorAll('script[src*="'+mine+'"],link[rel=stylesheet][href*="'+mine+'"]')].map(x=>x.src||x.href);
const got=await Promise.all(all.map(u=>fetch(u,{cache:"reload"}).then(r=>r.ok,()=>false)));
if(!got.every(Boolean)){if(n<20)setTimeout(go,1500,n+1);return}
sessionStorage.setItem(key,Date.now());location.reload()};
addEventListener("error",e=>{const t=e.target;if(on||document.readyState==="complete"||!t||!/^(SCRIPT|LINK)$/.test(t.tagName)||!(t.src||t.href||"").includes(mine))return;
try{if(Date.now()-(+sessionStorage.getItem(key)||0)<6e4)return}catch{return}on=1;setTimeout(go,400,0)},true)})()`.replace(/\n/g, "");

/* first in every page of the folder it is given, before any script those lines watch */
const out = process.argv[2]; let n = 0;
for (const f of readdirSync(out, { recursive: true })) {
  if (!f.endsWith(".html")) continue;
  const file = join(out, f), s = readFileSync(file, "utf8"), at = s.indexOf("<head>");
  if (at < 0) throw new Error(`no head in ${f}`);
  writeFileSync(file, `${s.slice(0, at + 6)}<script>${CODE}</script>${s.slice(at + 6)}`); n++;
}
console.log(`again: ${n} pages can repair themselves`);
