import type { Appearance } from "@/components/assets/CityArt";
import { clampGround, type Facing, type Presence } from "@/lib/city-map";

type Entry = Presence & { updated: number; token: string };
const shared = globalThis as typeof globalThis & { cityPresence?: Map<string, Entry> };
const entries = shared.cityPresence ??= new Map<string, Entry>();
const TTL = 12_000;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function sameOrigin(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const host = request.headers.get("host") ?? new URL(request.url).host;
    return new URL(origin).host === host;
  } catch { return false; }
}
function prune(now: number) {
  for (const [id, value] of entries) if (now - value.updated > TTL) entries.delete(id);
}
function validAppearance(value: unknown): value is Appearance {
  if (!value || typeof value !== "object") return false;
  const a = value as Appearance;
  const within = (n: number, max: number) => Number.isInteger(n) && n >= 0 && n < max;
  return (a.gender === "female" || a.gender === "male") && within(a.skin, 5) &&
    within(a.hair, 6) && within(a.style, 6) && within(a.outfit, 5) && within(a.accessory, 4);
}
const headers = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  if (!sameOrigin(request)) return Response.json({ error: "Forbidden" }, { status: 403 });
  if (Number(request.headers.get("content-length") || 0) > 2048) return Response.json({ error: "Too large" }, { status: 413 });
  let body;
  try {
    const text = await request.text();
    if (text.length > 2048) return Response.json({ error: "Too large" }, { status: 413 });
    body = JSON.parse(text);
  } catch { return Response.json({ error: "Invalid JSON" }, { status: 400 }); }
  const { id, token, name, x, y, facing, walking, appearance, wave } = body ?? {};
  if (typeof id !== "string" || !uuid.test(id) || typeof token !== "string" || !uuid.test(token) || typeof name !== "string" ||
    !Number.isFinite(x) || !Number.isFinite(y) || !["left","right","up","down"].includes(facing) ||
    typeof walking !== "boolean" || !validAppearance(appearance)) {
    return Response.json({ error: "Invalid presence" }, { status: 400 });
  }
  const now = Date.now();
  prune(now);
  const previous = entries.get(id);
  if (previous && previous.token !== token) return Response.json({ error: "Forbidden" }, { status: 403 });
  if (previous && now - previous.updated < 250) return Response.json({ error: "Too many requests" }, { status: 429 });
  if (!previous && entries.size >= 300) return Response.json({ error: "Room full" }, { status: 503 });
  const point = clampGround({ x, y });
  entries.set(id, {
    id, token, name: name.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 20) || "Người chơi",
    ...point, facing: facing as Facing, walking, appearance,
    waveUntil: wave === true ? now + 3000 : previous?.waveUntil ?? 0, updated: now,
  });
  const peers = [...entries.values()].filter(p => p.id !== id && Math.abs(p.x - point.x) < 1800)
    .map(({ updated, token: _token, ...p }) => { void updated; void _token; return { ...p, waving: p.waveUntil > now }; });
  return Response.json({ peers }, { headers });
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return Response.json({ error: "Forbidden" }, { status: 403 });
  const id = new URL(request.url).searchParams.get("id");
  if (id && uuid.test(id) && entries.get(id)?.token === request.headers.get("x-presence-token")) entries.delete(id);
  return Response.json({ ok: true }, { headers });
}
