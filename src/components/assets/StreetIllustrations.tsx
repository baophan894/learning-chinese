"use client";

import React from "react";
import { CITY_SHOPS, type CityShopId } from "@/lib/city-map";

const ink = "#533528";
type Shop = typeof CITY_SHOPS[number];

export function Storefront({ shop }: { shop: Shop }) {
  const number = CITY_SHOPS.indexOf(shop);
  const x = number % 2 * 768, y = Math.floor(number % 4 / 2) * 512;
  return <svg viewBox={`${x} ${y} 768 512`} aria-hidden="true" overflow="hidden">
    <image href={number < 4 ? "/art/shops1.webp" : "/art/shops2.webp"} width="1536" height="1024"/>
    <text x={x+384} y={y+(number < 4 ? 206 : 198)} fontSize={shop.cn.length > 3 ? 30 : 34}
      fill="#ffe19a" fontWeight="bold" textAnchor="middle" className="font-brush" lang="zh-CN">{shop.cn}</text>
  </svg>;
}

export const ShopFacade = React.memo(function ShopFacade({ shop, onEnter }: { shop: Shop; onEnter?: (id: CityShopId) => void }) {

  return <g transform={`translate(${shop.x} 0)`} className={onEnter ? "city-building" : undefined}
    role={onEnter ? "button" : undefined} tabIndex={onEnter ? 0 : undefined}
    aria-label={onEnter ? `Vào ${shop.cn} ${shop.title}` : undefined}
    onClick={onEnter ? e => { e.stopPropagation(); onEnter(shop.id); } : undefined}
    onKeyDown={onEnter ? e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); onEnter(shop.id); } } : undefined}>
    <ellipse cy="557" rx="337" ry="17" fill="#78513b" opacity=".3" />
    <svg aria-hidden="true" x="-384" y="94" width="768" height="512"><Storefront shop={shop}/></svg>
    <g className="shop-name" transform="translate(0 122)">
      <path d="M-108 -19 Q-108 -26 -100 -26 H100 Q108 -26 108 -19 V12 Q108 20 100 20 H10 L0 31 L-10 20 H-100 Q-108 20 -108 12Z"
        fill={shop.id === "my_shop" ? "#ac3020" : "#fff2ce"} stroke="#652d14" strokeWidth="3"/>
      <text y="6" textAnchor="middle" fontSize="24" fontWeight="900" fill={shop.id === "my_shop" ? "#fff4cf" : ink}>{shop.title}</text>
    </g>
  </g>;
});

export function StreetGround() {
  return <g pointerEvents="none">
    <rect x="-1000" y="540" width="9000" height="300" fill="url(#groundShade)" />
    <g transform="translate(0 551)"><rect x="-1000" width="9000" height="274" fill="url(#perspectivePavers)" /></g>
    <path d="M-1000 825 H8000" stroke={ink} strokeWidth="3" fill="none" />
    <rect x="-1000" y="827" width="9000" height="40" fill="#9e7959" />
  </g>;
}
