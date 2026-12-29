/**
 * A page that repairs itself. While a new version is spreading over Cloudflare, one of its servers may already hand out the new page
 * and still answer "not found" for the new page's scripts. The browser then keeps that "not found" for a year, as _headers tells it to
 * keep every script, and the page never starts on that device. So each page begins with a few lines that notice a script or a style that
 * did not arrive, ask for them again past the browser's memory until they are there, and open the page once more. At most once a minute.
 * A picture that did not arrive is asked for again in the same way, and the page stays open.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CODE = `(()=>{let on=0;const mine="/_next/static/",key="again",go=async n=>{
const all=[...document.querySelectorAll('script[src*="'+mine+'"],link[rel=stylesheet][href*="'+mine+'"]')].map(x=>x.src||x.href);
const got=await Promise.all(all.map(u=>fetch(u,{cache:"reload"}).then(r=>r.ok,()=>false)));
if(!got.every(Boolean)){if(n<20)setTimeout(go,1500,n+1);return}
sessionStorage.setItem(key,Date.now());location.reload()};
const seen=new WeakSet(),img=async(t,n)=>{const u=t.currentSrc||t.src;if(!u.startsWith(location.origin))return;
if((await fetch(u,{cache:"reload"}).catch(()=>({}))).ok){for(const k of["srcset","src"]){const v=t.getAttribute(k);if(v){t.removeAttribute(k);t.setAttribute(k,v)}}}else if(n<20)setTimeout(img,1500,t,n+1)};
addEventListener("error",e=>{const t=e.target;if(t&&t.tagName==="IMG"&&!seen.has(t)){seen.add(t);img(t,0);return}
if(on||document.readyState==="complete"||!t||!/^(SCRIPT|LINK)$/.test(t.tagName)||!(t.src||t.href||"").includes(mine))return;
try{if(Date.now()-(+sessionStorage.getItem(key)||0)<6e4)return}catch{return}on=1;setTimeout(go,400,0)},true)})()`.replace(/\n/g, "");

/* first in every page of the folder it is given, before any script those lines watch */
const out = process.argv[2]; let n = 0;
for (const f of readdirSync(out, { recursive: true })) {
  if (!f.endsWith(".html")) continue;
  const file = join(out, f), s = readFileSync(file, "utf8"), head = /<head>(<meta charSet="utf-8"\/>)?/.exec(s);
  if (!head) throw new Error(`no head in ${f}`);
  const at = head.index + head[0].length;
  writeFileSync(file, `${s.slice(0, at)}<script>${CODE}</script>${s.slice(at)}`); n++;
}
console.log(`again: ${n} pages can repair themselves`);
