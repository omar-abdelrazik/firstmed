/**
 * The site is plain files. One address is not: /api/order, where the forms send an order. It is checked here against the
 * site's own lists, then handed to the factory's system over a service binding, a private wire between our two Workers,
 * so that system needs no address open to the internet and this repository holds nothing of it.
 */
import { ORDER_GROUPS } from "../lib/data";
import { COUNTRIES, GOVERNORATES } from "../lib/places";
import type { OrderSent } from "../lib/send";

interface Env {
  ASSETS: { fetch(req: Request): Promise<Response> };
  ERP: { order(order: object, from: string): Promise<{ number: number } | { error: string }> };
}
const MOST = 20_000;
const answer = (body: object, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });

/** Each item's units: a carton or a box where it comes in both, otherwise its own pack. Inside Egypt any of them can be a sample too. */
const ITEMS = new Map(ORDER_GROUPS.flatMap((g) => g.rows.map((r) => [r.id, r.carton ? ["carton", "box"] : [g.unit]] as const)));
const countries = new Intl.DisplayNames(["ar-EG"], { type: "region" });
/** The place as we write it, whatever language the form was in, and the region that follows it. */
function placeOf(kind: string, id: unknown): { place: string; region: string } | null {
  if (kind === "export") { const c = COUNTRIES.find((x) => x === id); return c ? { place: countries.of(c) ?? c, region: "abroad" } : null; }
  const g = GOVERNORATES.find((x) => x.id === id);
  return g ? { place: g.name[1], region: g.region } : null;
}

async function order(req: Request, env: Env): Promise<Response> {
  if (req.method !== "POST") return answer({ error: "POST only" }, 405);
  /* only our own pages: a browser names the page's site here, and another site cannot change it */
  const origin = req.headers.get("Origin");
  if (!origin || new URL(origin).host !== new URL(req.url).host) return answer({ error: "not from here" }, 403);
  const text = Number(req.headers.get("Content-Length") ?? 0) > MOST ? "" : await req.text();
  if (!text || text.length > MOST) return answer({ error: "too long" }, 413);
  let a: Partial<OrderSent>;
  try { a = JSON.parse(text) as Partial<OrderSent>; } catch { return answer({ error: "not readable" }, 400); }
  const at = placeOf(String(a.kind), a.place);
  /* the hidden box was filled: a program, not a person */
  if (!at || a.website) return answer({ error: "refused" }, 400);
  const items = (Array.isArray(a.items) ? a.items : []).filter((x) => ITEMS.has(x?.id) && (ITEMS.get(x.id)!.includes(x.u) || (x.u === "sample" && a.kind !== "export")));
  const r = await env.ERP.order({ id: a.id, kind: a.kind, buyer: a.buyer, name: a.name, phone: a.phone, email: a.email, ...at, items, other: a.other, prices: a.prices, note: a.note, from: a.from }, req.headers.get("CF-Connecting-IP") ?? "");
  return "number" in r ? answer({ number: r.number }) : answer({ error: r.error }, 400);
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    if (new URL(req.url).pathname !== "/api/order") return env.ASSETS.fetch(req);
    try { return await order(req, env); } catch (e) { console.error("order", e instanceof Error ? e.stack : e); return answer({ error: "not recorded" }, 502); }
  },
};
