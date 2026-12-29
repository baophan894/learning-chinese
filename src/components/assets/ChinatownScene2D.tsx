"use client";

import React from "react";
import { CustomerScenario, MENU_DISHES } from "@/data/shopData";
import { ChefPandaSprite, CustomerSprite2D } from "./CharacterSprite2D";
import { DishArt2D, LanternSVG } from "./DishArt2D";

interface ChinatownScene2DProps {
  shopName: string;
  shopLevel: number;
  shopHanzi: string;
  purchasedUpgrades: string[];
  unlockedDishes: string[];
  isOpen: boolean;
  customer: CustomerScenario | null;
  chefMood: "idle" | "happy" | "sad";
  floatingCoins: number | null;
}

export default function ChinatownScene2D({
  shopName,
  shopLevel,
  shopHanzi,
  purchasedUpgrades,
  unlockedDishes,
  isOpen,
  customer,
  chefMood,
  floatingCoins,
}: ChinatownScene2DProps) {
  const hasLanterns = purchasedUpgrades.includes("lanterns");
  const hasSteamer = purchasedUpgrades.includes("steamer");
  const hasNeon = purchasedUpgrades.includes("neon_sign");
  const hasTeaTable = purchasedUpgrades.includes("tea_table");
  const hasWok = purchasedUpgrades.includes("master_wok");

  const visibleDishes = MENU_DISHES.filter((d) => unlockedDishes.includes(d.id)).slice(0, 4);

  // Roof & building colors evolve by tier
  const roofColors = [
    "from-red-700 to-red-900",
    "from-emerald-700 to-emerald-950",
    "from-rose-700 to-amber-900",
    "from-purple-800 to-amber-900",
    "from-amber-500 via-red-700 to-red-950",
  ];
  const roofClass = roofColors[Math.min(shopLevel - 1, roofColors.length - 1)];

  return (
    <div className="relative w-full h-[270px] sm:h-[310px] rounded-2xl overflow-hidden border border-amber-500/25 bg-gradient-to-b from-[#0B1021] via-[#171226] to-[#1F1518] select-none">
      {/* Night Sky: Moon & Stars */}
      <div className="absolute top-4 right-8 w-12 h-12 rounded-full bg-amber-200/90 shadow-[0_0_40px_rgba(253,230,138,0.6)]" />
      <div className="absolute top-6 left-10 w-1.5 h-1.5 rounded-full bg-amber-100/80 animate-pulse" />
      <div className="absolute top-12 left-1/4 w-1 h-1 rounded-full bg-white/60" />
      <div className="absolute top-8 right-1/3 w-1.5 h-1.5 rounded-full bg-amber-200/70 animate-pulse" />

      {/* Distant Pagoda Silhouette */}
      <svg
        viewBox="0 0 800 180"
        className="absolute bottom-14 inset-x-0 w-full h-40 opacity-25 pointer-events-none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 180 L0 120 L60 120 L60 80 L90 60 L120 80 L120 120 L210 120 L210 95 L250 95 L250 130 L560 130 L560 85 L600 65 L640 85 L640 130 L720 130 L720 100 L800 100 L800 180 Z"
          fill="#09070D"
        />
      </svg>

      {/* Cobblestone Street Floor */}
      <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-b from-[#2A2024] to-[#181215] border-t-2 border-amber-500/20">
        <div className="absolute inset-x-0 top-2 flex justify-around opacity-20">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="w-8 h-2 rounded-full bg-stone-400" />
          ))}
        </div>
      </div>

      {/* Main 2D Restaurant Building */}
      <div className="absolute bottom-14 left-4 sm:left-10 w-[260px] sm:w-[340px]">
        {/* Upper Tier Roof for Level 3+ */}
        {shopLevel >= 3 && (
          <div className="mx-auto w-[72%] h-7 rounded-t-2xl bg-gradient-to-b from-amber-500/30 to-amber-900/40 border-x border-t border-amber-400/40 flex items-center justify-center">
            <span className="font-hanzi text-xs font-bold text-amber-200 tracking-widest">
              {shopLevel >= 5 ? "🐉 御膳大酒楼 🐉" : shopHanzi}
            </span>
          </div>
        )}

        {/* Curved Chinese Roof / Awning */}
        <div
          className={`relative h-12 sm:h-14 rounded-t-2xl bg-gradient-to-b ${roofClass} border-t-2 border-amber-400/70 shadow-lg flex items-center justify-center px-4`}
        >
          {/* Roof ribs */}
          <div className="absolute inset-x-0 bottom-0 h-2 bg-amber-400/80" />
          <div className="text-center z-10">
            <p className="text-xs sm:text-sm font-extrabold text-amber-100 drop-shadow truncate max-w-[230px]">
              {shopName}
            </p>
          </div>
        </div>

        {/* Hanging Lanterns (Upgrade or Level 2+) */}
        {(hasLanterns || shopLevel >= 2) && (
          <div className="absolute -bottom-2 inset-x-2 flex justify-between pointer-events-none z-20">
            <div className="animate-float-slow">
              <LanternSVG className="w-7 h-10" />
            </div>
            <div className="animate-float-slow" style={{ animationDelay: "0.7s" }}>
              <LanternSVG className="w-7 h-10" />
            </div>
          </div>
        )}

        {/* Neon Sign Prop */}
        {hasNeon && (
          <div className="absolute -top-6 -right-4 sm:-right-10 px-2.5 py-1 rounded-lg bg-fuchsia-950/90 border border-fuchsia-400 shadow-[0_0_18px_rgba(232,121,249,0.7)] text-[10px] font-hanzi font-bold text-fuchsia-200 rotate-3 z-20">
            ✨ 唐人街美食
          </div>
        )}

        {/* Shop Interior & Counter */}
        <div className="relative h-28 sm:h-32 bg-[#231719] border-x-2 border-amber-700/50 flex items-end justify-between px-4 pb-2">
          {/* Back window */}
          <div className="absolute top-2 inset-x-6 h-12 rounded-lg bg-amber-500/10 border border-amber-400/20" />

          {/* Chef Panda behind counter */}
          <div className="relative z-10 -mb-1 animate-float-slow">
            <ChefPandaSprite mood={chefMood} className="w-20 h-20 sm:w-24 sm:h-24" />
          </div>

          {/* Kitchen Props: Steamer / Wok */}
          <div className="relative z-10 flex items-end gap-2 pb-1">
            {hasSteamer && (
              <div className="text-center" title="Nồi hấp tre">
                <span className="text-xs block animate-bounce opacity-80">💨</span>
                <div className="w-9 h-7 rounded-md bg-amber-600 border border-amber-300/60 flex items-center justify-center text-xs">
                  🥟
                </div>
              </div>
            )}
            {hasWok && (
              <div className="text-center" title="Chảo gang sư phụ">
                <span className="text-xs block animate-pulse">🔥</span>
                <div className="w-9 h-5 rounded-b-full bg-stone-700 border-t-2 border-stone-400" />
              </div>
            )}
          </div>

          {/* Front Wooden Counter */}
          <div className="absolute bottom-0 inset-x-0 h-8 bg-gradient-to-b from-amber-800 to-amber-950 border-t-2 border-amber-400/60 flex items-center justify-around px-3 z-20">
            {visibleDishes.map((dish) => (
              <div key={dish.id} title={`${dish.hanzi} (${dish.meaning})`} className="-mt-4">
                <DishArt2D dishId={dish.id} className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-md" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Outdoor Rosewood Tea Table (Upgrade) */}
      {hasTeaTable && (
        <div className="hidden sm:flex absolute bottom-12 left-[370px] flex-col items-center z-10">
          <div className="flex gap-2 -mb-1">
            <span className="text-sm">🍵</span>
          </div>
          <div className="w-16 h-2.5 rounded-full bg-amber-800 border border-amber-500/60" />
          <div className="w-2 h-6 bg-amber-950" />
        </div>
      )}

      {/* Customer Standing at Counter */}
      {isOpen && customer && (
        <div className="absolute bottom-11 right-5 sm:right-12 flex flex-col items-center z-20 transition-all duration-500">
          {floatingCoins !== null && (
            <div className="mb-1 px-2.5 py-0.5 rounded-full bg-amber-400 text-stone-950 font-extrabold text-xs animate-bounce shadow-lg">
              +{floatingCoins} 🪙
            </div>
          )}
          <div className="animate-float-slow">
            <CustomerSprite2D
              scenarioId={customer.id}
              isVip={customer.isVip}
              className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_8px_14px_rgba(0,0,0,0.6)]"
            />
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-black/70 border border-white/15 text-[10px] font-bold text-amber-200 -mt-2">
            {customer.customerName.split(" ")[0]}
          </span>
        </div>
      )}

      {/* Closed Overlay Hint */}
      {!isOpen && (
        <div className="absolute bottom-16 right-8 px-3.5 py-2 rounded-xl bg-black/60 border border-white/10 text-xs text-stone-300 backdrop-blur-sm">
          🏮 Quán đang chuẩn bị mở cửa...
        </div>
      )}
    </div>
  );
}
