"use client";

import React from "react";

interface DishArtProps {
  dishId: string;
  className?: string;
}

const cells = ["pingguo","xigua","chengzi","baozi","cha","xiangjiao","miantiao","shui",
  "kafei","niunai","naicha","jiaozi","kaoya","huoguo","hotTea","gold"];

export function DishArt2D({ dishId, className = "w-12 h-12" }: DishArtProps) {
  const i = cells.indexOf(dishId);
  if (i < 0) return null;
  // Uneven margins between rows in the illustrated atlas.
  const x = [0,313,622,932, 0,313,622,940, 0,315,635,916, 0,307,631,927][i];
  const y = [18,327,628,935][Math.floor(i/4)];
  const width = [308,304,308,320, 303,303,311,312, 312,294,270,330, 307,324,292,327][i];
  return <svg viewBox={`${x} ${y} ${width} 306`} preserveAspectRatio="none" className={className} aria-hidden="true" overflow="hidden">
    <image href="/art/food.webp" width="1254" height="1254"/>
  </svg>;
}

export function LanternSVG({ className = "w-9 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 64" className={className} fill="none">
      <line x1="24" y1="0" x2="24" y2="9" stroke="#4A2E22" strokeWidth="2.5" />
      <rect x="16" y="8" width="16" height="4" rx="1.5" fill="#F2C14E" stroke="#4A2E22" strokeWidth="2" />
      <ellipse cx="24" cy="27" rx="16" ry="15" fill="#D83232" stroke="#4A2E22" strokeWidth="2.5" />
      <ellipse cx="24" cy="27" rx="8" ry="15" stroke="#9E1F1F" strokeWidth="1.5" />
      <rect x="16" y="41" width="16" height="4" rx="1.5" fill="#F2C14E" stroke="#4A2E22" strokeWidth="2" />
      <line x1="24" y1="45" x2="24" y2="60" stroke="#D83232" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
