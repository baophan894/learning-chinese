"use client";

import React from "react";

export type Appearance = {
  gender: "female" | "male";
  skin: number;
  hair: number;
  style: number;
  outfit: number;
  accessory: number;
};

export const DEFAULT_APPEARANCE: Appearance = {
  gender: "female", skin: 0, hair: 0, style: 0, outfit: 0, accessory: 0,
};

export const SKINS = ["#f5d4b8", "#efc39f", "#dfac83", "#c78d60", "#8b593b"];
export const HAIRS = ["#3b2923", "#211e1c", "#754727", "#c38939", "#ad3637", "#d7d1c8"];
export const OUTFITS = ["#d93631", "#208b72", "#3479a1", "#855699", "#d48a31"];

export function PlayerArt({ appearance = DEFAULT_APPEARANCE, ...props }: {
  appearance?: Appearance;
} & React.SVGProps<SVGGElement>) {
  const a = appearance;
  const hair = HAIRS[a.hair] || HAIRS[0];
  const skin = SKINS[a.skin] || SKINS[0];
  const cloth = OUTFITS[a.outfit] || OUTFITS[0];
  return (
    <g stroke="#493126" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" {...props}>
      <ellipse cx="50" cy="94" rx="31" ry="5" fill="#573b2b" opacity=".2" stroke="none" />
      <path d="M35 80 L33 92 Q38 98 46 92 L49 80 M51 80 L55 93 Q64 98 68 92 L65 80" fill={hair} />
      {(a.style === 2 || a.style === 5) && <path d="M24 42 Q17 69 24 82 L76 82 Q83 64 76 40Z" fill={hair} />}
      {a.style === 0 && <><ellipse cx="50" cy="15" rx="12" ry="11" fill={hair} /><path d="M33 14 L67 19" stroke="#eebc45" strokeWidth="4" /></>}
      {a.style === 1 && <path d="M27 40 Q8 45 16 68 L23 78 L28 66 M73 40 Q92 45 84 68 L77 78 L72 66" fill={hair} />}
      {a.style === 2 && <path d="M69 25 Q91 23 86 49 L77 65 L72 47" fill={hair} />}
      {a.style === 3 && <><circle cx="30" cy="26" r="8" fill={hair} /><circle cx="42" cy="19" r="9" fill={hair} /><circle cx="56" cy="19" r="9" fill={hair} /><circle cx="69" cy="27" r="8" fill={hair} /></>}
      {a.style === 4 && <><circle cx="27" cy="20" r="9" fill={hair} /><circle cx="73" cy="20" r="9" fill={hair} /></>}
      <path d="M29 63 Q34 57 50 58 Q66 57 71 63 L76 84 Q51 91 24 84Z" fill={cloth} />
      <path d="M39 61 L50 72 L61 61 M50 71 L50 86" fill="none" stroke="#f1c650" strokeWidth="3" />
      <path d="M34 71 L31 84 M66 71 L69 84" fill="none" />
      {a.gender === "female" && <path d="M38 71 H62 L64 86 H36Z" fill="#00a681" />}
      <ellipse cx="50" cy="41" rx="27" ry="26" fill={hair} />
      <ellipse cx="50" cy="45" rx="23" ry="21" fill={skin} />
      <path d={a.gender === "male" || a.style === 3 ? "M26 39 Q30 17 49 17 Q71 18 75 38 Q60 32 52 27 Q40 37 26 39Z" : "M26 40 Q26 19 49 17 Q72 18 75 39 Q59 29 44 31 Q35 33 26 40Z"} fill={hair} />
      <ellipse cx="41" cy="46" rx="2.3" ry="3.5" fill="#493126" stroke="none" />
      <ellipse cx="59" cy="46" rx="2.3" ry="3.5" fill="#493126" stroke="none" />
      <path d="M45 55 Q50 60 55 55" fill="none" strokeWidth="2.5" />
      <circle cx="33" cy="52" r="3.5" fill="#e99a8b" opacity=".8" stroke="none" />
      <circle cx="67" cy="52" r="3.5" fill="#e99a8b" opacity=".8" stroke="none" />
      {a.accessory === 1 && <><circle cx="40" cy="45" r="6" fill="none" strokeWidth="2" /><circle cx="60" cy="45" r="6" fill="none" strokeWidth="2" /><path d="M46 45 H54" strokeWidth="2" /></>}
      {a.accessory === 2 && <path d="M29 23 Q50 12 72 23 L68 28 Q50 19 32 28Z" fill="#d93631" />}
      {a.accessory === 3 && <circle cx="70" cy="55" r="3.5" fill="#f2c14e" />}
    </g>
  );
}

export function LuckyCat({ className }: { className?: string }) {
  return <svg viewBox="0 0 90 90" className={className} aria-hidden="true">
    <g stroke="#67442c" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M64 70 Q84 69 79 53 Q77 48 74 54 Q76 65 63 62" fill="#efb24c" />
      <ellipse cx="46" cy="65" rx="22" ry="16" fill="#efb24c" />
      <path d="M23 35 L22 15 L37 26 Q46 23 54 26 L69 15 L67 37 Q71 56 46 59 Q22 56 23 35Z" fill="#f4bb55" />
      <path d="M26 23 L32 30 M63 23 L58 30" stroke="#d77a47" />
      <path d="M31 42 Q36 36 41 42 M51 42 Q56 36 61 42 M43 47 L46 49 L49 47 M40 50 Q46 56 52 50" fill="none" strokeWidth="2" />
      <path d="M27 55 Q46 64 65 55 L62 61 Q46 68 30 61Z" fill="#d93631" />
      <circle cx="46" cy="64" r="4" fill="#f2c14e" />
    </g>
  </svg>;
}

const ink = "#493126";

function Lantern({ x, y, gold = false }: { x: number; y: number; gold?: boolean }) {
  return <g transform={`translate(${x} ${y})`} stroke={ink} strokeWidth="3.5">
    <path d="M0 -16 V0" />
    <rect x="-8" y="-1" width="16" height="8" rx="2" fill="#e6b547" />
    <ellipse cy="22" rx="17" ry="20" fill={gold ? "#e6a83d" : "#d93a32"} />
    <path d="M-8 6 Q-17 22 -8 38 M8 6 Q17 22 8 38" fill="none" stroke="#9c492b" strokeWidth="1.6" />
    <rect x="-7" y="39" width="14" height="5" rx="2" fill="#e6b547" />
    <path d="M0 44 V53" stroke="#c68a2f" />
  </g>;
}

const BUILDING_ART = [
  { id: "tea_games", x: 790, title: "Quán trà", hanzi: "茶馆", color: "#658b83", kind: "tea" },
  { id: "my_shop", x: 1600, title: "Tiệm của bạn", hanzi: "小卖部", color: "#608884", kind: "shop" },
  { id: "wholesale", x: 2410, title: "Chợ sỉ", hanzi: "批发市场", color: "#b96c49", kind: "market" },
  { id: "library", x: 3500, title: "Sổ từ", hanzi: "生词楼", color: "#68848e", kind: "books" },
] as const;

function Goods({ x, y, type }: { x: number; y: number; type: number }) {
  return <g transform={`translate(${x} ${y})`} stroke={ink} strokeWidth="2.7" strokeLinejoin="round">
    {type % 4 === 0 ? <><path d="M-12 -15 H12 L9 13 H-9Z" fill="#f1d9ad" /><path d="M-13 -15 H13 V-10 H-13Z" fill="#e67b27" /></>
    : type % 4 === 1 ? <><path d="M-10 -16 H8 L12 -10 V14 H-11 V-10Z" fill="#fff1d5" /><path d="M-11 -5 H12 V5 H-11Z" fill="#479879" /></>
    : type % 4 === 2 ? <><path d="M-6 -19 H6 V-12 L10 -6 V15 H-10 V-6 L-6 -12Z" fill="#9bc6c6" /><path d="M-9 0 H9 V8 H-9Z" fill="#f0ca83" /></>
    : <><ellipse cy="4" rx="14" ry="10" fill="#d95a36" /><path d="M0 -5 Q-6 -13 3 -13" fill="none" stroke="#547d43" /></>}
  </g>;
}

function Building({ item, onEnter, active }: {
  item: typeof BUILDING_ART[number];
  onEnter?: () => void;
  active?: boolean;
}) {
  const width = item.kind === "shop" ? 820 : 700;
  const l = -width / 2;
  return <g transform={`translate(${item.x} 0)`} className={onEnter ? "city-building" : undefined}
    role={onEnter ? "button" : undefined} tabIndex={onEnter ? 0 : undefined}
    aria-label={onEnter ? `Vào ${item.title}` : undefined}
    onClick={onEnter ? (e) => { e.stopPropagation(); onEnter(); } : undefined}
    onKeyDown={onEnter ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); onEnter(); } } : undefined}>
    <g stroke={ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      <rect x={l + 24} y="244" width={width - 48} height="307" fill="#e8c596" />
      <path d={`M${l+25} 271 H${-l-25} V295 H${l+25}Z`} fill="#caa175" strokeWidth="3" />
      {[l+25, -l-49].map(x => <rect key={x} x={x} y="254" width="24" height="298" fill="#c93732" />)}
      <path d={`M${l-25} 262 Q${l+20} 239 ${l+68} 172 H${-l-68} Q${-l-20} 239 ${-l+25} 262 Q${-l-8} 252 ${-l-35} 258 H${l+35} Q${l+8} 252 ${l-25} 262Z`} fill={item.color} />
      {Array.from({length: 13}, (_, i) => {
        const x = l + 70 + i * (width - 140) / 12;
        return <path key={i} d={`M${x} 176 L${x + (i-6)*3} 253`} stroke="#405f59" strokeWidth="2.5" opacity=".65" />;
      })}
      <path d={`M${l+42} 151 Q${l+44} 174 ${l+70} 175 H${-l-70} Q${-l-44} 174 ${-l-42} 151`} fill="none" />
      <rect x={l+65} y="151" width={width-130} height="22" rx="8" fill={item.color} />
      <rect x="-111" y="180" width="222" height="45" rx="11" fill="#76513a" strokeWidth="4" />
      <text x="0" y="209" textAnchor="middle" fill="#f5d49a" stroke="none" fontSize="23" fontWeight="800">{item.title}</text>
      <rect x="-148" y="273" width="296" height="76" rx="6" fill="#b9312c" />
      <rect x="-138" y="282" width="276" height="58" rx="3" fill="none" stroke="#e1a93e" strokeWidth="3" />
      <text x="0" y="328" textAnchor="middle" fill="#f1c255" stroke="none" className="font-brush" fontSize="46">{item.hanzi}</text>
      <rect x="-94" y="369" width="188" height="182" fill="#8a6044" />
      <rect x="-79" y="383" width="158" height="168" fill="#b0c5bd" />
      <path d="M0 383 V551 M-79 527 H79" fill="none" strokeWidth="4" />
      <path d="M-66 395 L-47 462 M34 395 L53 461" stroke="#f6e3c9" opacity=".65" strokeWidth="3" />
      <rect x="-45" y="396" width="90" height="34" rx="5" fill="#c83730" strokeWidth="3" />
      <text x="0" y="420" textAnchor="middle" fill="#ffe0a7" stroke="none" className="font-hanzi" fontSize="20" fontWeight="800">营业中</text>
      {[-1, 1].map((side) => {
        const x = side < 0 ? -329 : 135;
        return <g key={side}>
          <rect x={x} y="380" width="194" height="151" fill="#c9a574" />
          <path d={`M${x} 464 H${x+194} M${x} 522 H${x+194}`} strokeWidth="4" />
          {[0,1,2].map(i => <Goods key={i} x={x+34+i*55} y={430} type={i+(item.kind === "market" ? 3 : 0)} />)}
          {[0,1,2].map(i => <Goods key={i} x={x+34+i*55} y={495} type={i+3} />)}
          <path d={`M${x+9} 386 l25 65 M${x+24} 386 l25 65`} stroke="#f3dfbd" opacity=".6" strokeWidth="3" />
        </g>;
      })}
      <Lantern x={-294} y={274} /><Lantern x={294} y={274} />
      <Lantern x={l+152} y={166} /><Lantern x={-l-152} y={166} />
      {active && <rect x="-125" y="175" width="250" height="55" rx="15" fill="none" stroke="#00875f" strokeWidth="4" />}
    </g>
  </g>;
}

export function CityWorld({ cameraX = 960, viewWidth = 1280, playerX, appearance, facing = "right", walking = false, onEnter }: {
  cameraX?: number; viewWidth?: number; playerX?: number; appearance?: Appearance;
  facing?: "left" | "right"; walking?: boolean;
  onEnter?: (id: typeof BUILDING_ART[number]["id"]) => void;
}) {
  return <svg className="city-world" viewBox={`${cameraX} 0 ${viewWidth} 720`} preserveAspectRatio="xMidYMax meet" aria-label="Phố Tàu">
    <defs>
      <linearGradient id="citySky" x2="0" y2="1"><stop stopColor="#f7e8cc" /><stop offset="1" stopColor="#e8caa1" /></linearGradient>
      <pattern id="paving" width="150" height="38" patternUnits="userSpaceOnUse"><path d="M0 0 H150 M0 38 H150 M75 0 V38" stroke="#a48665" strokeWidth="2" fill="none" opacity=".65" /></pattern>
    </defs>
    <rect x="-2000" width="9000" height="720" fill="url(#citySky)" />
    {Array.from({length: 8}, (_, i) => <g key={i} transform={`translate(${i*640} 0)`}>
      <circle cx="420" cy="116" r="51" fill="#eccc85" opacity=".45" />
      <path d="M30 126 Q35 112 51 113 Q60 94 78 108 Q99 102 108 120 Q124 119 130 129 H30Z" fill="#fff2d9" opacity=".7" />
      <path d="M0 254 V207 H45 L71 184 L97 207 H160 V234 H230 V198 H290 L321 175 L352 198 H418 V230 H510 V204 H580 L610 182 L640 205 V254Z" fill="#c6a783" opacity=".48" />
    </g>)}
    {BUILDING_ART.map(item => <Building key={item.id} item={item} onEnter={onEnter ? () => onEnter(item.id) : undefined} />)}
    {[1165, 2035, 2950].map(x => <g key={x} transform={`translate(${x} 0)`} stroke={ink} strokeWidth="4">
      <path d="M0 550 V414" strokeWidth="7" /><path d="M-15 416 H15 L9 425 H-9Z" fill="#64877c" />
      <Lantern x={0} y={428} /><rect x="-12" y="538" width="24" height="12" rx="3" fill="#64877c" />
    </g>)}
    <g stroke="#597e76" strokeWidth="3" fill="none">
      {Array.from({length: 8}, (_, i) => <path key={i} d={`M${i*640-150} 87 Q${i*640+170} 118 ${i*640+490} 76`} />)}
    </g>
    {Array.from({length: 90}, (_, i) => <path key={i} d={`M${i*60} ${92+Math.sin(i*.58)*11} l25 2 l-13 17Z`} fill={["#d83c30","#e4aa32","#e67b27","#209578"][i%4]} stroke={ink} strokeWidth="2.5" />)}
    <rect x="-1000" y="549" width="8000" height="108" fill="#d3ae82" stroke={ink} strokeWidth="4" />
    <rect x="-1000" y="565" width="8000" height="89" fill="url(#paving)" />
    <path d="M-1000 566 H7000 M-1000 656 H7000" stroke={ink} strokeWidth="4" />
    <rect x="-1000" y="658" width="8000" height="100" fill="#a7805e" />
    {Array.from({length: 85}, (_, i) => <rect key={i} x={i*65-100} y="684" width="31" height="5" rx="3" fill="#e1c5a0" opacity=".7" />)}
    {playerX !== undefined && <g transform={`translate(${playerX} 0)`}>
      <ellipse cy="593" rx="34" ry="7" fill="#694b35" opacity=".28" />
      <g className={walking ? "player-walking" : undefined} transform={`translate(${facing === "left" ? 47 : -47} 477) scale(${facing === "left" ? -.94 : .94} .94)`}>
        <PlayerArt appearance={appearance} />
      </g>
    </g>}
  </svg>;
}
