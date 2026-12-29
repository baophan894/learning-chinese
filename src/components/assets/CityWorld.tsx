"use client";

import React from "react";
import { CITY_SHOPS, HOME_X, depthScale, type Facing, type Point, type CityShopId } from "@/lib/city-map";
import { PlayerArt, LuckyCat, type Appearance } from "./CityArt";
import { ShopFacade, StreetGround, StreetLamp } from "./StreetIllustrations";

export type StreetActor = Point & {
  id: string;
  name: string;
  appearance: Appearance;
  facing: Facing;
  walking: boolean;
  kind: "player" | "npc" | "cat" | "remote";
  waving?: boolean;
};

// Perspective paving widens and deepens toward the foreground.
const PAVER_ROWS = (() => {
  let y = 0;
  return Array.from({ length: 17 }, (_, i) => {
    const h = 9 + i * .95;
    const w = i < 4 ? 60 : i < 8 ? 75 : i < 12 ? 100 : 120;
    const shift = i % 2 ? w / 2 : 0;
    let seams = `M0 ${y} H600`, highlights = "", inlays = "";
    for (let x = -w + shift; x < 600; x += w) {
      seams += ` M${x} ${y} l${(i-8)*.45} ${h}`;
      highlights += ` M${x+7} ${y+3} h${w-15}`;
      if ((Math.round(x/w)+i) % 3 === 0) inlays += ` M${x+3} ${y+2} h${w-6} l1 ${h-4} h-${w-6}Z`;
    }
    y += h;
    return { seams, highlights, inlays };
  });
})();

function Actor({ actor, onSelect }: { actor: StreetActor; onSelect?: () => void }) {
  const scale = depthScale(actor.y);
  const mirrored = actor.facing === "left";
  return <g transform={`translate(${actor.x} ${actor.y})`}
    className={onSelect ? "street-actor" : undefined}
    role={onSelect ? "button" : undefined} tabIndex={onSelect ? 0 : undefined}
    aria-label={onSelect ? `Gặp ${actor.name}` : undefined}
    onClick={onSelect ? e => { e.stopPropagation(); onSelect(); } : undefined}
    onKeyDown={onSelect ? e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); onSelect(); } } : undefined}>
    {onSelect && <rect x="-42" y="-108" width="84" height="110" rx="15" fill="transparent" pointerEvents="all" />}
    <ellipse cy="-2" rx={26*scale} ry={7*scale} fill="#523b2d" opacity=".27" />
    <g transform={`scale(${scale})`}>
      {actor.kind === "cat" ? <svg x="-33" y="-65" width="66" height="66" viewBox="0 0 90 90"><LuckyCat /></svg> :
        <g transform={`translate(${mirrored ? 42 : -42} -84) scale(${mirrored ? -.84 : .84} .84)`}
          className={actor.walking ? "walk-cycle" : undefined}>
          <PlayerArt appearance={actor.appearance} facing={actor.facing} />
        </g>}
      {actor.waving && <g transform="translate(28 -70)"><circle r="12" fill="#fff0ce" stroke="#533528" strokeWidth="2" /><text textAnchor="middle" y="5" fontSize="15">✦</text></g>}
      <g pointerEvents="none">
        <rect x={-Math.min(85, actor.name.length*4.2+12)} y="-102" width={Math.min(170, actor.name.length*8.4+24)} height="23" rx="10"
          fill={actor.kind === "player" ? "#d0eee0" : "#fff3d9"} stroke="#694735" strokeWidth="2" />
        <text y="-86" textAnchor="middle" fill="#493126" fontSize="13" fontWeight="800">{actor.name}</text>
      </g>
    </g>
  </g>;
}

const Scenery = React.memo(function Scenery() {
  return <>
    <rect x="-1000" y="-100" width="9000" height="900" fill="url(#streetSky)" />
    {Array.from({length: 12}, (_,i) => <g key={i} transform={`translate(${i*620-80} 0)`}>
      <circle cx="390" cy="108" r="45" fill="#ebc979" opacity=".53" />
      <path d="M15 136 Q25 121 43 124 Q54 101 76 118 Q96 112 107 129 Q123 126 133 137Z" fill="#fff0d1" opacity=".8" />
      <path d="M0 267 V220 H42 L70 194 L99 220 H155 V239 H205 V209 H259 L289 184 L320 209 H370 V235 H430 V211 H505 L540 185 L576 211 H620 V267Z" fill="#b99472" opacity=".42" />
      <path d="M0 103 Q310 140 620 95 M0 145 Q310 166 620 132" fill="none" stroke="#66847a" strokeWidth="2.5" />
      {Array.from({length: 12}, (_,j) => <path key={j} d={`M${j*52} ${105+Math.sin(j/11*Math.PI)*16} l23 1 l-12 16Z`}
        fill={["#c94736","#d9a541","#438c76","#d47d34"][j%4]} stroke="#654131" strokeWidth="2" />)}
    </g>)}

  </>;
});

export function CityWorld({ cameraX = HOME_X-640, viewWidth = 1280, viewHeight = 720, actors = [], target, onEnter, onActor }: {
  cameraX?: number; viewWidth?: number; viewHeight?: number; actors?: StreetActor[]; target?: Point | null;
  onEnter?: (id: CityShopId) => void;
  onActor?: (actor: StreetActor) => void;
}) {
  const first = Math.max(0, Math.floor((cameraX-800)/770));
  const last = Math.min(CITY_SHOPS.length-1, Math.ceil((cameraX+viewWidth)/770));
  return <svg className="city-world" viewBox={`${cameraX} 0 ${viewWidth} ${viewHeight}`} preserveAspectRatio="xMidYMid meet" aria-label="Phố Tàu">
    <defs>
      <linearGradient id="streetSky" x2="0" y2="1"><stop stopColor="#f8e9cf" /><stop offset=".72" stopColor="#e8c99e" /><stop offset="1" stopColor="#c49b73" /></linearGradient>
      <linearGradient id="wallPlaster" x2="0" y2="1"><stop stopColor="#f2d6aa" /><stop offset="1" stopColor="#d8b181" /></linearGradient>
      <linearGradient id="roofLight" x2="0" y2="1"><stop stopColor="#fff1c6" stopOpacity=".22" /><stop offset="1" stopColor="#38271f" stopOpacity=".16" /></linearGradient>
      <pattern id="roofTiles" width="28" height="18" patternUnits="userSpaceOnUse"><path d="M0 0 Q14 7 28 0 M0 9 Q14 16 28 9" stroke="#3b544b" strokeWidth="1.3" fill="none" opacity=".45" /></pattern>
      <linearGradient id="groundShade" x2="0" y2="1"><stop stopColor="#ddbf95" /><stop offset="1" stopColor="#b8926d" /></linearGradient>
      <pattern id="perspectivePavers" width="600" height="274" patternUnits="userSpaceOnUse">
        {PAVER_ROWS.map((row, i) => <g key={i}>
          <path d={row.seams} stroke="#936f51" strokeWidth="1.5" fill="none" opacity=".5" />
          <path d={row.highlights} stroke="#f3d7aa" strokeWidth="1.5" fill="none" opacity=".65" />
          <path d={row.inlays} fill="#99734f" opacity=".12" />
        </g>)}
      </pattern>
    </defs>
    <Scenery />
    {CITY_SHOPS.slice(first,last+1).map(shop => <ShopFacade key={shop.id} shop={shop} onEnter={onEnter} />)}
    {CITY_SHOPS.slice(first,last+1).map(shop => <StreetLamp key={shop.id} x={shop.x+385} />)}
    <StreetGround />
    {target && <g pointerEvents="none" transform={`translate(${target.x} ${target.y})`}>
      <ellipse rx="18" ry="7" fill="#b8e4c6" fillOpacity=".55" stroke="#287f66" strokeWidth="2.5" />
      <ellipse rx="7" ry="3" fill="#287f66" />
    </g>}
    {[...actors].filter(a => a.x > cameraX-120 && a.x < cameraX+viewWidth+120).sort((a,b) => a.y-b.y)
      .map(actor => <Actor key={actor.id} actor={actor}
        onSelect={actor.kind !== "player" && onActor ? () => onActor(actor) : undefined} />)}
  </svg>;
}
