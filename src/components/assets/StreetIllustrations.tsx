"use client";

import React from "react";
import { CITY_SHOPS, type CityShopId } from "@/lib/city-map";

const ink = "#533528";
type Shop = typeof CITY_SHOPS[number];

export function ShopObject({ kind, x, y, scale = 1 }: { kind: Shop["kind"]; x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={ink} strokeWidth="2.7" strokeLinejoin="round" strokeLinecap="round">
    {kind === "tea" && <><path d="M-19 -8 H15 L12 12 Q-4 22 -16 11Z" fill="#f3d8a4" /><path d="M15 -4 Q32 -7 24 6 L14 9" fill="none" /><path d="M-15 -9 Q0 -17 14 -9" fill="#609583" /><path d="M-7 -21 Q-13 -29 -6 -36 M5 -20 Q0 -27 7 -33" fill="none" stroke="#aa8969" /></>}
    {kind === "bakery" && <><ellipse cy="8" rx="24" ry="9" fill="#bb7b40" /><path d="M-21 2 Q-21 -17 0 -17 Q21 -17 21 2 Q12 12 -8 9Z" fill="#f5dfb5" /><path d="M-12 -12 Q-5 -4 0 -13 Q5 -4 12 -11" fill="none" stroke="#c79765" /></>}
    {kind === "shop" && <><path d="M-14 -16 H11 L16 -10 V17 H-14Z" fill="#fff1cf" /><path d="M-14 -5 H16 V7 H-14Z" fill="#539c85" /><path d="M-11 -16 L-5 -21 H10 L11 -16" fill="#e6b66a" /></>}
    {kind === "market" && <><path d="M-24 1 H24 L19 19 H-19Z" fill="#c78b50" /><path d="M-15 3 V17 M-5 3 V17 M5 3 V17 M15 3 V17" fill="none" stroke="#936039" strokeWidth="2" />{[-13,0,13].map((v,i) => <circle key={v} cx={v} cy={-2-(i%2)*6} r="9" fill={i%2 ? "#e8a33b" : "#cb5040"} />)}<path d="M0 -15 l5 -6" stroke="#628653" /></>}
    {kind === "noodles" && <><path d="M-24 -3 Q-21 21 0 21 Q21 21 24 -3Z" fill="#e7c289" /><ellipse cy="-3" rx="24" ry="8" fill="#e8ad4e" /><path d="M-17 -4 Q-10 -13 -3 -4 T12 -5 M-11 12 Q0 16 11 12" fill="none" stroke="#b86a35" /><path d="M4 -9 L24 -28 M9 -8 L30 -25" stroke="#915532" /></>}
    {kind === "books" && <><path d="M-22 -13 L11 -18 L23 -11 V14 L-9 20 L-22 13Z" fill="#597e93" /><path d="M-20 -9 L-8 -3 L21 -9 V10 L-8 16 L-20 10Z" fill="#f4deaf" /><path d="M-8 -3 V16 M-17 1 L-11 4 M-3 3 L16 -1 M-3 8 L16 4" fill="none" strokeWidth="1.5" /></>}
    {kind === "tailor" && <><path d="M-9 -19 L-22 -8 L-15 2 L-10 -2 L-12 20 H12 L10 -2 L15 2 L22 -8 L9 -19 Q0 -11 -9 -19Z" fill="#ad778b" /><path d="M-8 -18 L0 -8 L8 -18 M0 -8 V17" fill="none" stroke="#f1cf85" /></>}
    {kind === "lanterns" && <><path d="M0 -25 V-18" /><rect x="-9" y="-18" width="18" height="6" rx="2" fill="#d8a744" /><ellipse cy="1" rx="20" ry="16" fill="#ce4834" /><path d="M-9 -12 Q-17 0 -9 13 M9 -12 Q17 0 9 13" fill="none" stroke="#e59c45" /><path d="M-8 17 H8 M0 17 V26" stroke="#c18b35" /></>}
  </g>;
}

function FlowerPot({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`} stroke={ink} strokeWidth="3" strokeLinejoin="round">
    <path d="M-18 -16 L-13 9 H13 L18 -16Z" fill="#ad6845" /><rect x="-20" y="-19" width="40" height="7" rx="2" fill="#d38b58" />
    <path d="M-2 -19 Q-30 -29 -21 -42 Q-8 -43 -2 -30 Q-12 -57 0 -61 Q13 -54 5 -34 Q20 -52 25 -39 Q26 -24 4 -19Z" fill="#6a9566" />
    <circle cx="0" cy="-46" r="5" fill="#df9b4d" />
  </g>;
}

export function StreetLamp({ x }: { x: number }) {
  return <g transform={`translate(${x} 550)`} stroke={ink} strokeWidth="3.5" strokeLinejoin="round">
    <rect x="-12" y="-7" width="24" height="9" rx="3" fill="#64847b" />
    <path d="M0 -6 V-132" strokeWidth="6" /><path d="M-15 -131 H15 L9 -122 H-9Z" fill="#59867d" />
    <path d="M0 -122 V-113" /><ellipse cy="-96" rx="15" ry="19" fill="#cc4938" />
    <path d="M-7 -110 Q-15 -96 -7 -82 M7 -110 Q15 -96 7 -82" fill="none" stroke="#a35e37" strokeWidth="2" />
    <path d="M-7 -77 H7 M0 -77 V-67" stroke="#b98938" />
  </g>;
}

export const ShopFacade = React.memo(function ShopFacade({ shop, onEnter }: { shop: Shop; onEnter?: (id: CityShopId) => void }) {
  const roof = shop.color;
  return <g transform={`translate(${shop.x} 0)`} className={onEnter ? "city-building" : undefined}
    role={onEnter ? "button" : undefined} tabIndex={onEnter ? 0 : undefined}
    aria-label={onEnter ? `Vào ${shop.title}` : undefined}
    onClick={onEnter ? e => { e.stopPropagation(); onEnter(shop.id); } : undefined}
    onKeyDown={onEnter ? e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); onEnter(shop.id); } } : undefined}>
    <g stroke={ink} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy="553" rx="337" ry="12" fill="#78513b" stroke="none" opacity=".22" />
      <rect x="-307" y="260" width="614" height="285" fill="url(#wallPlaster)" />
      <path d="M-307 308 H307 M-307 532 H307" stroke="#b5875f" strokeWidth="3" />
      <rect x="-307" y="522" width="614" height="23" fill="#b9875e" />
      {[-307,285].map(x => <g key={x}><rect x={x} y="257" width="22" height="284" fill={shop.accent} /><path d={`M${x+5} 273 V515`} stroke="#ec8c61" strokeWidth="2" opacity=".6" /><rect x={x-4} y="526" width="30" height="19" rx="2" fill="#826148" /></g>)}
      {/* Curved tiled roof and raised ridge */}
      <path d="M-350 263 Q-318 244 -273 177 L273 177 Q318 244 350 263 Q320 252 300 258 H-300 Q-320 252 -350 263Z" fill={roof} />
      <path d="M-350 263 Q-318 244 -273 177 L273 177 Q318 244 350 263 Q320 252 300 258 H-300 Q-320 252 -350 263Z" fill="url(#roofLight)" stroke="none" />
      <path d="M-350 263 Q-318 244 -273 177 L273 177 Q318 244 350 263 Q320 252 300 258 H-300 Q-320 252 -350 263Z" fill="url(#roofTiles)" stroke="none" />
      <path d="M-318 245 Q-160 236 0 241 Q160 246 318 245" fill="none" stroke="#d4bd87" strokeWidth="2" opacity=".45" />
      {Array.from({length: 17}, (_,i) => { const x = -263+i*32.9; return <path key={i} d={`M${x} 181 L${x*1.18} 249`} stroke="#3b5a53" strokeWidth="2" opacity=".65" />; })}
      {[-1,1].map(side => <g key={side} transform={`translate(${side*273} 160) scale(${side} 1)`} fill="#d3a558" strokeWidth="3">
        <path d="M-6 0 Q7 0 13 -13 Q16 0 5 9 L-6 9Z" />
      </g>)}
      <path d="M-309 151 Q-307 174 -276 176 H276 Q307 174 309 151" fill="none" strokeWidth="5" />
      <rect x="-279" y="159" width="558" height="20" rx="8" fill={roof} />
      <path d="M-269 165 H269" stroke="#b2c5a5" strokeWidth="2" opacity=".7" />
      <rect x="-111" y="183" width="222" height="36" rx="9" fill="#77513c" strokeWidth="3" />
      <text x="0" y="207" textAnchor="middle" fontSize="19" fontWeight="800" fill="#ffe3aa" stroke="none">{shop.title}</text>
      {shop.kind === "tea" && <g strokeWidth="3">
        <path d="M-190 159 Q-150 144 -117 123 H117 Q150 144 190 159Z" fill={roof} />
        <path d="M-121 123 H121 M-159 151 H159" stroke="#d9ae67" />
        <path d="M-89 129 V151 M-45 129 V151 M0 129 V151 M45 129 V151 M89 129 V151" stroke="#405c50" />
      </g>}
      {shop.kind === "books" && <g strokeWidth="3">
        <path d="M-187 158 Q-153 146 -124 119 H124 Q153 146 187 158Z" fill={roof} />
        <path d="M-133 118 H133 M-155 148 H155" stroke="#c7a875" />
      </g>}
      {(shop.kind === "bakery" || shop.kind === "market" || shop.kind === "noodles") && <g strokeWidth="3">
        <path d="M-278 340 H278 L292 360 H-292Z" fill="#f2d6a2" />
        {Array.from({length: 14}, (_,i) => <path key={i} d={`M${-278+i*40} 340 h20 l4 20 h-23Z`} fill={shop.accent} stroke="none" />)}
        <path d="M-292 360 Q-280 371 -268 360 Q-256 371 -244 360 Q-232 371 -220 360 H292" fill={shop.accent} />
      </g>}
      {shop.kind === "noodles" && [-175,175].map(x => <g key={x} transform={`translate(${x} 310)`} strokeWidth="2.5">
        <path d="M-16 -45 H16 V28 L0 20 L-16 28Z" fill="#c44b36" />
        <text y="-8" textAnchor="middle" fontSize="21" className="font-hanzi" stroke="none" fill="#ffe4a2">面</text>
      </g>)}
      {shop.kind === "tailor" && <g transform="translate(0 235)" strokeWidth="3"><path d="M-48 0 Q0 -16 48 0" fill="none" stroke="#d8ad59" /><circle cy="-5" r="6" fill="#e9bd63" /></g>}
      {/* Painted sign and entrance */}
      <rect x="-135" y="270" width="270" height="66" rx="7" fill={shop.accent} />
      <rect x="-126" y="278" width="252" height="50" rx="4" fill="none" stroke="#e8bb61" strokeWidth="2.5" />
      <text x="0" y="316" textAnchor="middle" fontSize={shop.cn.length > 3 ? 32 : 39} className="font-brush" fill="#ffe09a" stroke="none">{shop.cn}</text>
      <rect x="-83" y="352" width="166" height="183" fill="#956644" />
      <rect x="-70" y="366" width="140" height="159" fill="#a9c4bc" />
      <path d="M0 367 V525 M-70 502 H70" fill="none" strokeWidth="3" />
      <path d="M-59 380 L-39 449 M22 380 L43 450" stroke="#e9e4c5" opacity=".7" strokeWidth="3" />
      <rect x="-37" y="377" width="74" height="25" rx="4" fill={shop.accent} strokeWidth="2.5" />
      <text x="0" y="395" textAnchor="middle" fontSize="15" className="font-hanzi" fontWeight="700" fill="#ffe5b4" stroke="none">营业中</text>
      {[-1,1].map(side => { const x = side < 0 ? -270 : 109; return <g key={side}>
        <rect x={x} y="367" width="161" height="151" fill="#c5a074" />
        <rect x={x+7} y="375" width="147" height="133" fill="#d5b689" strokeWidth="2" />
        <path d={`M${x+5} 443 h151 M${x+5} 503 h151`} stroke="#8f6445" strokeWidth="5" />
        {[0,1,2].map(i => <ShopObject key={i} kind={shop.kind === "shop" ? (["bakery","shop","tea"] as const)[i] : shop.kind} x={x+30+i*50} y={416} scale={.78} />)}
        {[0,1,2].map(i => <ShopObject key={i} kind={shop.kind === "shop" ? (["market","tea","shop"] as const)[i] : shop.kind} x={x+30+i*50} y={478} scale={.78} />)}
        <path d={`M${x+10} 378 l18 54 M${x+24} 378 l18 54`} stroke="#f8e8c8" strokeWidth="2" opacity=".65" />
      </g>; })}
      {[-242,242].map(x => <g key={x} transform={`translate(${x} 263)`}>
        <path d="M0 -8 V8" /><rect x="-8" y="7" width="16" height="6" rx="2" fill="#dcad54" />
        <ellipse cy="31" rx="19" ry="20" fill="#d44838" /><path d="M-8 14 Q-17 31 -8 48 M8 14 Q17 31 8 48" fill="none" stroke="#a93c2e" strokeWidth="2" />
        <path d="M-7 51 H7 M0 51 V62" stroke="#c99439" />
      </g>)}
      <path d="M-310 542 H310 L320 551 H-320Z" fill="#a97d58" />
      <FlowerPot x={-293} y={542} /><FlowerPot x={293} y={542} />
      {(shop.kind === "market" || shop.kind === "bakery") && [-1,1].map(side => <g key={side}
        transform={`translate(${side*214} 540)`} strokeWidth="2.5">
        <path d="M-30 -21 H30 L25 0 H-25Z" fill="#ae7548" />
        <path d="M-28 -14 H28 M-16 -20 V-1 M0 -20 V-1 M16 -20 V-1" fill="none" stroke="#805334" />
        <ShopObject kind={shop.kind} x={0} y={-25} scale={.72} />
      </g>)}
      {shop.kind === "tailor" && [-1,1].map(side => <g key={side} transform={`translate(${side*181} 410)`} strokeWidth="2">
        <ShopObject kind="tailor" x={0} y={0} scale={1.25} />
      </g>)}
      {shop.kind === "bakery" && <g transform="translate(-312 315)"><rect x="-13" y="0" width="27" height="66" rx="4" fill="#ead3a6" /><text x="0" y="25" textAnchor="middle" fontSize="17" className="font-hanzi" fill={ink} stroke="none">糕</text><text x="0" y="46" textAnchor="middle" fontSize="17" className="font-hanzi" fill={ink} stroke="none">饼</text></g>}
      {shop.kind === "lanterns" && [-180,0,180].map(x => <g key={x} transform={`translate(${x} 234)`}><ShopObject kind="lanterns" x={0} y={0} scale={.55} /></g>)}
    </g>
  </g>;
});

export function StreetGround() {
  return <g pointerEvents="none">
    <rect x="-1000" y="549" width="9000" height="300" fill="url(#groundShade)" />
    <g transform="translate(0 551)"><rect x="-1000" width="9000" height="274" fill="url(#perspectivePavers)" /></g>
    <path d="M-1000 550 H8000 M-1000 825 H8000" stroke={ink} strokeWidth="3" fill="none" />
    <rect x="-1000" y="827" width="9000" height="40" fill="#9e7959" />
  </g>;
}
