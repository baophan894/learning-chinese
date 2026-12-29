"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, DoorOpen, Hand, Volume2, X } from "lucide-react";
import { UserProfile, getShopTier } from "@/lib/store";
import { CityWorld, type StreetActor } from "./assets/CityWorld";
import { DEFAULT_APPEARANCE } from "./assets/CityArt";
import { CITY_NPCS, CITY_SHOPS, CITY_WIDTH, GROUND_BACK, HOME_X, clampGround,
  type CityShopId, type Facing, type Point } from "@/lib/city-map";
import { useCityPresence, type LocalPresence } from "@/lib/use-city-presence";
import { playClickSound, speakChinese } from "@/lib/sound";

export type BuildingId = CityShopId;
type Direction = "left" | "right" | "up" | "down";
type Motion = { point: Point; facing: Facing; walking: boolean; time: number; remotes: StreetActor[] };
type Action = { type: "shop"; id: CityShopId } | { type: "actor"; actor: StreetActor };
type Dialogue = { actor: StreetActor; line: string; pinyin: string; meaning: string };
const directions: Direction[] = ["left", "up", "down", "right"];
const icons = { left: ArrowLeft, up: ArrowUp, down: ArrowDown, right: ArrowRight };
const keyDirection: Record<string, Direction> = {
  ArrowLeft: "left", a: "left", A: "left", ArrowRight: "right", d: "right", D: "right",
  ArrowUp: "up", w: "up", W: "up", ArrowDown: "down", s: "down", S: "down",
};
const initialMotion = (point: Point): Motion => ({ point, facing: "down", walking: false, time: 0, remotes: [] });

export default function ChinatownStreet2D({ user, initialPoint = { x: HOME_X, y: 680 }, onEnterBuilding, onOpenUpgrades, paused = false }: {
  user: UserProfile;
  initialPoint?: Point;
  onEnterBuilding: (id: BuildingId, point: Point) => void;
  onOpenUpgrades: () => void;
  paused?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState<Motion>(() => initialMotion(clampGround(initialPoint)));
  const motion = useRef<Motion>(frame);
  const [viewWidth, setViewWidth] = useState(1280);
  const [reduceMotion,setReduceMotion] = useState(false);
  const [target, setTarget] = useState<Point | null>(null);
  const [dialogue, setDialogue] = useState<Dialogue | null>(null);
  const [waveUntil, setWaveUntil] = useState(0);
  const waveRef = useRef(0);
  const keys = useRef(new Set<Direction>());
  const destination = useRef<Point | null>(null);
  const pending = useRef<Action | null>(null);
  const blocked = useRef(paused);
  const enterRef = useRef(onEnterBuilding);
  const dialogRef = useRef(false);
  const remotePositions = useRef(new Map<string, Point>());
  const appearance = user.appearance ?? DEFAULT_APPEARANCE;
  useEffect(() => { enterRef.current = onEnterBuilding; }, [onEnterBuilding]);
  useEffect(() => {
    blocked.current = paused;
    if (paused) {
      keys.current.clear(); destination.current = null; pending.current = null;
      const id = requestAnimationFrame(() => setTarget(null));
      return () => cancelAnimationFrame(id);
    }
  }, [paused]);
  useEffect(() => { dialogRef.current = !!dialogue; }, [dialogue]);

  const readPresence = useCallback((): LocalPresence => ({
    ...motion.current.point, name: user.displayName, appearance,
    facing: motion.current.facing, walking: motion.current.walking, wave: waveRef.current > Date.now(),
  }), [user.displayName, appearance]);
  const { peers, connection } = useCityPresence(readPresence);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const resize = () => setViewWidth(Math.min(CITY_WIDTH, el.clientWidth / Math.max(1, el.querySelector("svg.city-world")?.clientHeight || el.clientHeight) * 840));
    resize();
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduceMotion(media.matches);
    change();
    media.addEventListener("change",change);
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    const viewport = el.querySelector("svg.city-world");
    if (viewport) observer.observe(viewport);
    return () => { observer.disconnect(); media.removeEventListener("change",change); };
  }, []);

  const perform = useCallback((action: Action) => {
    playClickSound();
    if (action.type === "shop") { enterRef.current(action.id, motion.current.point); return; }
    const actor = action.actor;
    const npc = CITY_NPCS.find(n => n.id === actor.id);
    setDialogue({ actor, line: npc?.line ?? "你好！", pinyin: npc?.pinyin ?? "Nǐ hǎo!", meaning: npc?.meaning ?? "Xin chào!" });
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDialogue(null);
      if (blocked.current || dialogRef.current || (e.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName))) return;
      const dir = keyDirection[e.key];
      if (dir) {
        e.preventDefault(); keys.current.add(dir);
        destination.current = null; pending.current = null; setTarget(null);
      } else if ((e.key === "Enter" || e.key === " ") && !e.repeat &&
        !(e.target instanceof Element && e.target.closest("button, [role=button]"))) {
        const p = motion.current.point;
        const shop = CITY_SHOPS.find(s => Math.abs(s.x-p.x) < 100 && p.y < 650);
        if (shop) { e.preventDefault(); perform({ type: "shop", id: shop.id }); }
      }
    };
    const up = (e: KeyboardEvent) => { const dir = keyDirection[e.key]; if (dir) keys.current.delete(dir); };
    const blur = () => keys.current.clear();
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    let raf = 0, last = 0, rendered = 0;
    const tick = (now: number) => {
      if (blocked.current || dialogRef.current) { last = now; raf = requestAnimationFrame(tick); return; }
      if (!last) { last = now; rendered = now; }
      if (now-rendered >= (motion.current.walking || destination.current || keys.current.size ? 15 : 50)) {
        const dt = Math.min(60, now-last);
        last = now; rendered = now;
        const m = motion.current;
        let dx = 0, dy = 0;
        {
          const k = keys.current;
          dx = Number(k.has("right")) - Number(k.has("left"));
          dy = Number(k.has("down")) - Number(k.has("up"));
          if (!dx && !dy && destination.current) {
            const dest = destination.current;
            const vx = dest.x-m.point.x, vy = dest.y-m.point.y;
            const dist = Math.hypot(vx,vy), step = dt*.48;
            if (dist <= step) {
              m.point = dest; destination.current = null; setTarget(null);
              const action = pending.current; pending.current = null;
              if (action) { m.walking = false; perform(action); }
            } else { dx = vx/dist; dy = vy/dist; }
          }
        }
        const length = Math.hypot(dx,dy);
        m.walking = length > 0;
        if (length) {
          m.point = clampGround({ x: m.point.x + dx/length*dt*.48, y: m.point.y + dy/length*dt*.48 });
          m.facing = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? "left" : "right" : dy < 0 ? "up" : "down";
        }
        m.time += dt;
        // Smooth remote positions between network updates.
        const ids = new Set(peers.current.map(p => p.id));
        for (const id of remotePositions.current.keys()) if (!ids.has(id)) remotePositions.current.delete(id);
        for (const p of peers.current) {
          const prev = remotePositions.current.get(p.id) ?? p;
          const blend = Math.min(1, dt/180);
          remotePositions.current.set(p.id, { x: prev.x+(p.x-prev.x)*blend, y: prev.y+(p.y-prev.y)*blend });
        }
        m.remotes = peers.current.map(p => ({
          ...p, ...(remotePositions.current.get(p.id) ?? p), kind: "remote", waving: p.waveUntil > Date.now(),
        }));
        setFrame({ ...m, point: { ...m.point } });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("blur", blur);
    };
  }, [perform, peers]);

  const go = (point: Point, action: Action | null = null) => {
    if (paused || dialogue) return;
    const dest = clampGround(point);
    keys.current.clear(); destination.current = dest; pending.current = action; setTarget(dest);
  };
  const enterShop = useCallback((id: CityShopId) => {
    const shop = CITY_SHOPS.find(s => s.id === id)!;
    if (paused || dialogue) return;
    const dest = { x: shop.x, y: GROUND_BACK+20 };
    if (Math.hypot(motion.current.point.x-dest.x, motion.current.point.y-dest.y) < 75) perform({ type: "shop", id });
    else {
      keys.current.clear(); destination.current = dest; pending.current = { type: "shop", id }; setTarget(dest);
    }
  }, [paused, dialogue, perform]);
  const selectActor = (actor: StreetActor) => {
    if (paused || dialogue) return;
    const p = motion.current.point;
    const dest = clampGround({ x: actor.x + (p.x < actor.x ? -52 : 52), y: actor.y });
    if (Math.hypot(p.x-dest.x,p.y-dest.y) < 65) perform({ type: "actor", actor });
    else go(dest, { type: "actor", actor });
  };

  const npcActors: StreetActor[] = CITY_NPCS.filter(n => Math.abs(n.x-frame.point.x) < viewWidth+220).map(n => {
    const phase = reduceMotion ? 0 : frame.time/4200 + n.x;
    return { id: n.id, name: n.name, x: n.x+Math.sin(phase)*n.range, y: n.y+Math.sin(phase*.7)*8,
      appearance: n.appearance, facing: Math.cos(phase) < 0 ? "left" : "right", walking: !reduceMotion, kind: n.id === "cat" ? "cat" : "npc" };
  });
  // Keep the local avatar legible when several players spawn at the same door.
  const remoteActors = frame.remotes.filter(a => Math.hypot(a.x-frame.point.x, a.y-frame.point.y)>70);
  const { current: tier, next } = getShopTier(user.reputation);
  const player: StreetActor = { id: "local-player", name: user.displayName, ...frame.point, appearance,
    facing: frame.facing, walking: frame.walking, kind: "player", waving: waveUntil > 0 };
  const cameraX = Math.max(0, Math.min(CITY_WIDTH-viewWidth, frame.point.x-viewWidth/2));
  const nearby = CITY_SHOPS.find(s => Math.abs(s.x-frame.point.x) < 100 && frame.point.y < 650);

  return <div ref={root} className="city-stage" onClick={e => {
    const svg = root.current?.querySelector<SVGSVGElement>("svg.city-world");
    const matrix = svg?.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    if (p.y >= GROUND_BACK) go(p);
  }}>
    <CityWorld cameraX={cameraX} viewWidth={viewWidth} viewHeight={840} actors={[...npcActors, ...remoteActors, player]}
      target={target} onEnter={enterShop} onActor={selectActor} />
    {!paused && !dialogue && <>
      <div className="street-dpad" onClick={e => e.stopPropagation()}>
        {directions.map(dir => { const Icon = icons[dir]; return <button key={dir} className={`pad-${dir}`}
          aria-label={`Đi ${{left:"trái",right:"phải",up:"lên",down:"xuống"}[dir]}`}
          onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); keys.current.add(dir); destination.current = null; pending.current = null; setTarget(null); }}
          onPointerUp={() => keys.current.delete(dir)} onPointerCancel={() => keys.current.delete(dir)}
          onLostPointerCapture={() => keys.current.delete(dir)}><Icon size={19} /></button>; })}
      </div>
      <div className="street-hint" onClick={e => e.stopPropagation()}>
        {nearby ? <button className="street-enter" onClick={() => enterShop(nearby.id)}><DoorOpen size={16} /> Vào {nearby.title}</button> :
          <span>W A S D / ↑ ↓ ← → · Chạm đường để đi</span>}
      </div>
    </>}
    <div className="presence-status"><i className={connection} /> {connection === "online" ? `${frame.remotes.length+1} người trên phố` : connection === "connecting" ? "Đang kết nối phố" : "Chơi ngoại tuyến"}</div>
    <button title="Uy tín và nâng cấp" className="street-progress" onClick={e => { e.stopPropagation(); onOpenUpgrades(); }}>
      <span><b className="font-hanzi">{tier.hanzi}</b> <small>Cấp {tier.level}</small></span>
      <span className="rep-track"><i style={{ width: `${next ? Math.min(100,user.reputation/next.minRep*100) : 100}%` }} /></span>
      <small>Uy tín {user.reputation}/{next?.minRep ?? user.reputation}{next ? ` · Cấp ${next.level}` : ""}</small>
    </button>
    {dialogue && <div className="street-dialog-shade" onClick={e => e.stopPropagation()}>
      <section className="street-dialog" role="dialog" aria-modal="true" aria-label={dialogue.actor.name}>
        <button autoFocus className="dialog-close" aria-label="Đóng" onClick={() => setDialogue(null)}><X size={20} /></button>
        <p className="lesson-count">{dialogue.actor.kind === "remote" ? "NGƯỜI CHƠI" : "CƯ DÂN PHỐ TÀU"}</p>
        <h2>{dialogue.actor.name}</h2>
        <p className="dialog-hanzi font-hanzi">{dialogue.line}</p><p>{dialogue.pinyin} · {dialogue.meaning}</p>
        <div className="dialog-actions"><button className="game-button secondary" onClick={() => speakChinese(dialogue.line)}><Volume2 size={16} /> Nghe</button>
          <button className="game-button" onClick={() => { waveRef.current = Date.now()+3000; setWaveUntil(waveRef.current); window.setTimeout(() => setWaveUntil(0), 3000); speakChinese("你好！"); }}><Hand size={16} /> Chào</button>
        </div>
      </section>
    </div>}
  </div>;
}
