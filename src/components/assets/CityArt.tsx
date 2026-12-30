"use client";

import React from "react";
import type { Facing } from "@/lib/city-map";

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

export const HAIRSTYLES = {
  female: [["发髻","Búi trâm"],["辫子","Tóc bím"],["马尾","Đuôi ngựa"],["卷发","Tóc xoăn"],["双髻","Hai búi"],["长发","Tóc dài"]],
  male: [["短发","Tóc ngắn"],["分头","Rẽ ngôi"],["寸头","Đầu đinh"],["卷发","Tóc xoăn"],["平刘海","Mái bằng"],["刺猬头","Tóc dựng"]],
};

// The silhouette is also used when walking away from the camera.
const shortCuts = [
  "M23 43 Q18 32 26 23 L21 21 Q25 17 35 18 L32 12 Q42 12 46 15 L54 7 L55 13 Q69 10 77 22 L72 22 Q82 30 76 44 L71 49 L68 34 L59 28 Q52 36 42 37 L47 30 Q40 35 31 36 L28 48Z",
  "M23 46 Q13 17 47 13 Q52 6 66 14 Q81 21 77 43 L72 48 L68 36 Q57 33 53 23 Q47 36 31 38 L28 48Z",
  "M24 46 Q20 15 50 15 Q80 15 76 46 L71 43 L68 31 Q50 27 32 31 L29 43Z",
  "M22 44 Q13 35 21 29 Q16 19 30 18 Q31 7 44 12 Q52 2 61 12 Q75 9 75 23 Q87 30 76 45 L71 48 L68 35 Q60 39 56 32 Q48 41 40 33 Q34 39 30 35 L28 48Z",
  "M22 45 Q18 12 50 12 Q80 12 78 45 L72 48 L69 36 H56 L54 30 L52 36 L32 35 L28 48Z",
  "M23 45 L17 29 L24 31 L22 16 L34 21 L36 9 L46 16 L54 5 L59 14 L73 9 L70 21 L82 18 L77 30 L82 30 L76 45 L71 49 L67 34 L60 35 L56 30 L50 35 L43 30 L31 36 L28 48Z",
];

function MerchantBoy({ a, back, skin, hair, cloth }: {
  a: Appearance; back: boolean; skin: string; hair: string; cloth: string;
}) {
  const cut = shortCuts[a.style] ?? shortCuts[0];
  return <>
    <g fill="#263647">
      <path className="sprite-leg-left" d="M34 77 L32 91 H46 L50 77Z"/>
      <path className="sprite-leg-right" d="M50 77 L54 91 H68 L66 77Z"/>
    </g>
    <g fill="#3b302c">
      <path className="sprite-leg-left" d="M32 89 H46 V95 H29 Q28 90 32 89Z"/>
      <path className="sprite-leg-right" d="M54 89 H68 Q72 90 71 95 H54Z"/>
    </g>
    <path d="M30 64 Q50 56 70 64 L79 78 L68 82 L65 75 L66 85 H34 L35 75 L32 82 L21 78Z" fill={cloth}/>
    <path d="M23 76 L31 79 M69 79 L77 76 M35 82 H65" stroke="#ffce63" strokeWidth="3"/>
    <circle cx="26" cy="82" r="4.4" fill={skin}/><circle cx="74" cy="82" r="4.4" fill={skin}/>
    {!back && <>
      <path d="M50 65 V82 M44 71 H56 M44 77 H56" stroke="#ffcf65" strokeWidth="2"/>
      <circle cx="50" cy="71" r="1.6" fill="#ffed9b" strokeWidth="1"/>
      <circle cx="50" cy="77" r="1.6" fill="#ffed9b" strokeWidth="1"/>
    </>}
    <circle cx="26" cy="49" r="6" fill={skin}/><circle cx="74" cy="49" r="6" fill={skin}/>
    <path d="M25 39 Q26 19 50 19 Q74 19 75 39 L73 52 Q70 66 50 66 Q30 66 27 52Z" fill={back ? hair : skin}/>
    <path d={cut} fill={hair}/>
    {back ? <path d="M25 35 Q29 22 50 22 Q71 22 75 35 L71 54 L61 60 L61 56 L47 61 L36 56 L37 60 L28 54Z" fill={hair} stroke="none"/> : <>
      <path d="M35 40 L43 41 M57 41 L65 40" strokeWidth="2.5"/>
      {[40,60].map(x=><g key={x} stroke="none">
        <ellipse cx={x} cy="47.5" rx="3" ry="4.1" fill="#31201a"/>
        <circle cx={x-1} cy="46" r="1" fill="white"/>
      </g>)}
      <path d="M45 55 Q50 56 56 54 Q53 63 45 55Z" fill="#eb8563" strokeWidth="1.6"/>
      {a.accessory === 1 && <><rect x="31" y="42" width="16" height="11" rx="4" fill="none"/><rect x="53" y="42" width="16" height="11" rx="4" fill="none"/><path d="M47 46 H53"/></>}
    </>}
    {a.style !== 2 && <path d="M32 26 Q36 20 43 20 M47 20 L49 19" fill="none" stroke="white" opacity=".19" strokeWidth="3"/>}
    {a.accessory === 2 && <path d="M23 27 Q50 19 77 27 L76 33 Q50 26 24 33Z" fill="#e13920"/>}
    {a.accessory === 3 && <circle cx="75" cy="54" r="3" fill="#f2c14e"/>}
  </>;
}

export function PlayerArt({ appearance = DEFAULT_APPEARANCE, facing = "down", ...props }: {
  appearance?: Appearance;
  facing?: Facing;
} & React.SVGProps<SVGGElement>) {
  const a = appearance;
  const hair = HAIRS[a.hair] || HAIRS[0];
  const skin = SKINS[a.skin] || SKINS[0];
  const cloth = OUTFITS[a.outfit] || OUTFITS[0];
  return (
    <g stroke="#493126" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" {...props}>
      <ellipse cx="50" cy="94" rx="31" ry="5" fill="#573b2b" opacity=".2" stroke="none" />
      {a.gender === "male" ? <MerchantBoy a={a} back={facing === "up"} skin={skin} hair={hair} cloth={cloth}/> : <>
      <g className="sprite-leg-left"><path d="M35 80 L33 92 Q38 98 46 92 L49 80" fill={hair} /></g>
      <g className="sprite-leg-right"><path d="M51 80 L55 93 Q64 98 68 92 L65 80" fill={hair} /></g>
      {(a.style === 2 || a.style === 5) && <path d="M24 42 Q17 69 24 82 L76 82 Q83 64 76 40Z" fill={hair} />}
      {a.style === 0 && <><ellipse cx="50" cy="15" rx="12" ry="11" fill={hair} /><path d="M33 14 L67 19" stroke="#eebc45" strokeWidth="4" /></>}
      {a.style === 1 && <path d="M27 40 Q8 45 16 68 L23 78 L28 66 M73 40 Q92 45 84 68 L77 78 L72 66" fill={hair} />}
      {a.style === 2 && <path d="M69 25 Q91 23 86 49 L77 65 L72 47" fill={hair} />}
      {a.style === 3 && <><circle cx="30" cy="26" r="8" fill={hair} /><circle cx="42" cy="19" r="9" fill={hair} /><circle cx="56" cy="19" r="9" fill={hair} /><circle cx="69" cy="27" r="8" fill={hair} /></>}
      {a.style === 4 && <><circle cx="27" cy="20" r="9" fill={hair} /><circle cx="73" cy="20" r="9" fill={hair} /></>}
      <path d="M29 63 Q34 57 50 58 Q66 57 71 63 L76 84 Q51 91 24 84Z" fill={cloth} />
      <path d="M39 61 L50 72 L61 61 M50 71 L50 86" fill="none" stroke="#f1c650" strokeWidth="3" />
      <path d="M30 66 Q23 70 23 81 L30 83 L37 69 M70 66 Q77 70 77 81 L70 83 L63 69" fill={cloth} />
      <circle cx="27" cy="82" r="4" fill={skin} /><circle cx="73" cy="82" r="4" fill={skin} />
      <path d="M34 71 L31 84 M66 71 L69 84" fill="none" />
      <path d="M38 71 H62 L64 86 H36Z" fill="#00a681" /><path d="M44 76 H56 V82 H44Z" fill="#69bc9b" strokeWidth="1.5" />
      <ellipse cx="50" cy="41" rx="27" ry="26" fill={hair} />
      {facing === "up" ? <>
        <path d="M25 38 Q25 16 50 16 Q77 18 76 40 Q75 63 50 65 Q24 63 25 38Z" fill={hair} />
        <path d="M36 25 Q50 18 64 26 M37 55 Q50 63 63 54" fill="none" stroke="#a47a56" strokeWidth="2" opacity=".6" />
      </> : <>
      <ellipse cx="50" cy="45" rx="23" ry="21" fill={skin} />
      <path d={a.style === 3 ? "M26 39 Q30 17 49 17 Q71 18 75 38 Q60 32 52 27 Q40 37 26 39Z" : "M26 40 Q26 19 49 17 Q72 18 75 39 Q59 29 44 31 Q35 33 26 40Z"} fill={hair} />
      <ellipse cx="41" cy="46" rx="2.3" ry="3.5" fill="#493126" stroke="none" />
      <ellipse cx="59" cy="46" rx="2.3" ry="3.5" fill="#493126" stroke="none" />
      <path d="M45 55 Q50 60 55 55" fill="none" strokeWidth="2.5" />
      <circle cx="33" cy="52" r="3.5" fill="#e99a8b" opacity=".8" stroke="none" />
      <circle cx="67" cy="52" r="3.5" fill="#e99a8b" opacity=".8" stroke="none" />
      {a.accessory === 1 && <><circle cx="40" cy="45" r="6" fill="none" strokeWidth="2" /><circle cx="60" cy="45" r="6" fill="none" strokeWidth="2" /><path d="M46 45 H54" strokeWidth="2" /></>}
      {a.accessory === 2 && <path d="M29 23 Q50 12 72 23 L68 28 Q50 19 32 28Z" fill="#d93631" />}
      {a.accessory === 3 && <circle cx="70" cy="55" r="3.5" fill="#f2c14e" />}
      </>}
      </>}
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
