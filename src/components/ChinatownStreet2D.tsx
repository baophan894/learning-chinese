"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, DoorOpen } from "lucide-react";
import { UserProfile, getShopTier } from "@/lib/store";
import { CityWorld } from "./assets/CityArt";
import { playClickSound } from "@/lib/sound";

export type BuildingId = "tea_games" | "my_shop" | "wholesale" | "library";

const BUILDINGS: { id: BuildingId; x: number; radius: number; name: string }[] = [
  { id: "tea_games", x: 790, radius: 350, name: "Quán trà" },
  { id: "my_shop", x: 1600, radius: 410, name: "Tiệm của bạn" },
  { id: "wholesale", x: 2410, radius: 350, name: "Chợ sỉ" },
  { id: "library", x: 3500, radius: 350, name: "Sổ từ" },
];

export default function ChinatownStreet2D({ user, initialX = 1600, onEnterBuilding, onOpenUpgrades, paused = false }: {
  user: UserProfile;
  initialX?: number;
  onEnterBuilding: (id: BuildingId, x: number) => void;
  onOpenUpgrades: () => void;
  paused?: boolean;
}) {
  const [playerX, setPlayerX] = useState(initialX);
  const [facing, setFacing] = useState<"left" | "right">("right");
  const [walking, setWalking] = useState(false);
  const [viewWidth, setViewWidth] = useState(1280);
  const [target, setTarget] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const position = useRef(initialX);
  const keys = useRef({ left: false, right: false });
  const destination = useRef<number | null>(null);
  const enterRef = useRef(onEnterBuilding);
  const pausedRef = useRef(paused);
  useEffect(() => { enterRef.current = onEnterBuilding; }, [onEnterBuilding]);
  useEffect(() => {
    pausedRef.current = paused;
    if (paused) {
      keys.current = { left: false, right: false };
      destination.current = null;

    }
  }, [paused]);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const resize = () => setViewWidth(Math.max(760, Math.min(1600, el.clientWidth / Math.max(1, el.clientHeight) * 720)));
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (pausedRef.current || (e.target instanceof HTMLElement && /INPUT|TEXTAREA|BUTTON/.test(e.target.tagName))) return;
      if (["ArrowLeft", "a", "A"].includes(e.key)) { e.preventDefault(); keys.current.left = true; destination.current = null; setTarget(null); }
      if (["ArrowRight", "d", "D"].includes(e.key)) { e.preventDefault(); keys.current.right = true; destination.current = null; setTarget(null); }
      if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
        const b = BUILDINGS.find(b => Math.abs(position.current - b.x) <= b.radius);
        if (b) { e.preventDefault(); playClickSound(); enterRef.current(b.id, position.current); }
      }
    };
    const up = (e: KeyboardEvent) => {
      if (["ArrowLeft", "a", "A"].includes(e.key)) keys.current.left = false;
      if (["ArrowRight", "d", "D"].includes(e.key)) keys.current.right = false;
    };
    const blur = () => { keys.current = { left: false, right: false }; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    let frame = 0;
    let last = 0;
    const tick = (time: number) => {
      const dt = last ? Math.min(32, time - last) : 16;
      last = time;
      if (pausedRef.current) { setTarget(null); setWalking(false); }
      if (!pausedRef.current) {
        const { left, right } = keys.current;
        let direction = Number(right) - Number(left);
        if (!direction && destination.current !== null) {
          const delta = destination.current - position.current;
          if (Math.abs(delta) < 6) { destination.current = null; setTarget(null); }
          else direction = Math.sign(delta);
        }
        if (direction) {
          const next = Math.max(45, Math.min(4200, position.current + direction * dt * .38));
          position.current = next;
          setPlayerX(next);
          setFacing(direction < 0 ? "left" : "right");
          setWalking(true);
        } else setWalking(false);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, []);

  const cameraX = Math.max(0, Math.min(4300 - viewWidth, playerX - viewWidth / 2));
  const nearby = BUILDINGS.find(b => Math.abs(playerX - b.x) <= b.radius);
  const { current: tier, next } = getShopTier(user.reputation);
  const moveTo = (x: number) => {
    if (paused) return;
    destination.current = Math.max(45, Math.min(4200, x));
    setTarget(destination.current);
  };
  const enter = (id: BuildingId) => {
    if (paused) return;
    playClickSound();
    const b = BUILDINGS.find(b => b.id === id)!;
    onEnterBuilding(id, b.x);
  };

  return <div ref={root} className="city-stage" onClick={e => {
    const svg = root.current?.querySelector<SVGSVGElement>("svg.city-world");
    if (!svg) return;
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    moveTo(point.x);
  }}>
    <CityWorld cameraX={cameraX} viewWidth={viewWidth} playerX={playerX}
      appearance={user.appearance} facing={facing} walking={walking} onEnter={enter} />
    {target !== null && <div className="walk-marker" style={{ left: `${(target-cameraX)/viewWidth*100}%` }} />}
    {!paused && <div className="street-controls" onClick={e => e.stopPropagation()}>
      {(["left", "right"] as const).map(side => <button key={side} className="street-direction"
        aria-label={side === "left" ? "Đi sang trái" : "Đi sang phải"}
        onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); keys.current[side] = true; destination.current = null; setTarget(null); }}
        onPointerUp={() => { keys.current[side] = false; }}
        onPointerCancel={() => { keys.current[side] = false; }}
        onLostPointerCapture={() => { keys.current[side] = false; }}>
        {side === "left" ? <ChevronLeft /> : <ChevronRight />}
      </button>)}
      <span>Chạm đường để đi · Chọn cửa tiệm để vào</span>
      {nearby && <button className="street-enter" onClick={() => enter(nearby.id)}><DoorOpen size={17} /> Vào {nearby.name}</button>}
    </div>}
    <button className="street-progress" onClick={e => { e.stopPropagation(); onOpenUpgrades(); }}>
      <span><b className="font-hanzi">{tier.hanzi}</b> · Lv.{tier.level} <small>GĐ{tier.level}</small></span>
      <span className="rep-track"><i style={{ width: `${next ? Math.min(100, user.reputation / next.minRep * 100) : 100}%` }} /></span>
      <small>Uy tín {user.reputation}/{next?.minRep ?? user.reputation}{next ? ` · lên ${next.hanzi}` : ""}</small>
    </button>
  </div>;
}
