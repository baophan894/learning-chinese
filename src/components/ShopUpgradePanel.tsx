"use client";

import React from "react";
import confetti from "canvas-confetti";
import { Coins, Lock, Check, Sparkles, UtensilsCrossed, Store, CookingPot, Soup, CupSoda, Crown, Castle, Lamp, Armchair, Flame, Volume2, type LucideIcon } from "lucide-react";
import { MENU_DISHES, SHOP_TIERS, SHOP_UPGRADES } from "@/data/shopData";
import { getShopTier, UserProfile } from "@/lib/store";
import { playCoinSound, playErrorSound, playSuccessSound, speakChinese } from "@/lib/sound";
import { DishArt2D } from "@/components/assets/DishArt2D";

const tierIcons = [Store, Soup, CupSoda, Castle, Crown];
const equipmentIcons: Record<string, LucideIcon> = {
  lanterns: Lamp,
  steamer: CookingPot,
  neon_sign: Sparkles,
  tea_table: Armchair,
  master_wok: Flame,
};

interface ShopUpgradePanelProps {
  user: UserProfile;
  onUpdateUser: (updater: (prev: UserProfile) => UserProfile) => void;
}

export default function ShopUpgradePanel({ user, onUpdateUser }: ShopUpgradePanelProps) {
  const { current: tier } = getShopTier(user.reputation);

  const buyUpgrade = (id: string, cost: number, levelReq: number) => {
    if (user.purchasedUpgrades.includes(id)) return;
    if (tier.level < levelReq || user.coins < cost) {
      playErrorSound();
      return;
    }
    playSuccessSound();
    setTimeout(() => playCoinSound(), 100);
    confetti({ disableForReducedMotion: true, particleCount: 50, spread: 70, origin: { y: 0.6 } });

    onUpdateUser((prev) => ({
      ...prev,
      coins: prev.coins - cost,
      reputation: prev.reputation + 30,
      purchasedUpgrades: [...prev.purchasedUpgrades, id],
    }));
  };

  const unlockDish = (id: string, cost: number, minLevel: number) => {
    if (user.unlockedDishes.includes(id)) return;
    if (tier.level < minLevel || user.coins < cost) {
      playErrorSound();
      return;
    }
    playSuccessSound();
    confetti({ disableForReducedMotion: true, particleCount: 35, spread: 55, origin: { y: 0.65 } });

    onUpdateUser((prev) => ({
      ...prev,
      coins: prev.coins - cost,
      reputation: prev.reputation + 20,
      unlockedDishes: [...prev.unlockedDishes, id],
    }));
  };

  return (
    <div className="space-y-8">
      {/* Shop Tier Roadmap */}
      <div className="bezel-outer">
        <div className="bezel-inner p-6 space-y-4">
          <div className="flex flex-wrap gap-2 items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Store className="w-5 h-5 text-amber-400" />
                Nâng cấp tiệm
              </h2>
              <p className="text-xs text-stone-400 mt-0.5">
                Phục vụ khách và mua trang bị để tăng uy tín.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold">
              Uy tín {user.reputation}
            </span>
          </div>

          <div className="tier-list grid grid-cols-2 lg:grid-cols-5 gap-2">
            {SHOP_TIERS.map((t) => {
              const Badge = tierIcons[t.level - 1] ?? Store;
              const unlocked = user.reputation >= t.minRep;
              const isCurrent = tier.level === t.level;
              return (
                <div
                  key={t.level}
                  className={`rounded-2xl p-4 border transition-all ${
                    isCurrent
                      ? "bg-amber-500/15 border-amber-400/60 lantern-glow"
                      : unlocked
                      ? "bg-emerald-500/10 border-emerald-400/30"
                      : "bg-white/[0.02] border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Badge size={25} className="text-amber-300" />
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-black/40 text-stone-300">
                      Cấp {t.level}
                    </span>
                  </div>
                  <p className="font-bold text-sm text-white">{t.name}</p>
                  <p className="font-hanzi text-xs text-amber-300 mt-0.5">{t.hanzi}</p>
                  <p className="text-[11px] text-stone-400 mt-2">
                    {unlocked ? "✓ Đã mở khóa" : `Cần ${t.minRep} uy tín`}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Equipment & Decor Upgrades */}
      <div className="space-y-4">
        <h3 className="text-lg font-extrabold text-[#4A2E22] flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#FF6A00]" />
          Trang bị và trang trí
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SHOP_UPGRADES.map((u) => {
            const Icon = equipmentIcons[u.id] ?? Sparkles;
            const owned = user.purchasedUpgrades.includes(u.id);
            const canAfford = user.coins >= u.cost;
            const levelOk = tier.level >= u.levelRequired;

            return (
              <div key={u.id} className="bezel-outer">
                <div className="bezel-inner p-5 flex flex-col justify-between h-full space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-400/20 flex items-center justify-center text-2xl">
                        <Icon size={25} className="text-amber-300" />
                      </div>
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/[0.05] text-stone-300">
                        Yêu cầu Cấp {u.levelRequired}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base">{u.name}</h4>
                      <p className="font-hanzi text-xs text-amber-300">{u.hanziTitle}</p>
                    </div>
                    <p className="text-xs text-stone-400 leading-relaxed">{u.description}</p>
                    <div className="inline-block px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-xs font-semibold">
                      {u.effectText}
                    </div>
                  </div>

                  {owned ? (
                    <div className="w-full py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold flex items-center justify-center gap-1.5">
                      <Check className="w-4 h-4" /> Đã Sở Hữu
                    </div>
                  ) : (
                    <button
                      onClick={() => buyUpgrade(u.id, u.cost, u.levelRequired)}
                      disabled={!canAfford || !levelOk}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition ${
                        canAfford && levelOk
                          ? "bg-amber-400 hover:bg-amber-300 text-stone-950 active:scale-[0.98]"
                          : "bg-white/[0.05] text-stone-500 cursor-not-allowed"
                      }`}
                    >
                      {!levelOk ? (
                        <>
                          <Lock className="w-3.5 h-3.5" /> Cần Quán Cấp {u.levelRequired}
                        </>
                      ) : (
                        <>
                          <Coins className="w-3.5 h-3.5" /> Mua với {u.cost} Xu
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Menu Dishes */}
      <div className="space-y-4">
        <h3 className="text-lg font-extrabold text-[#4A2E22] flex items-center gap-2">
          <UtensilsCrossed className="w-5 h-5 text-[#00875F]" />
          Thực đơn đặc biệt
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MENU_DISHES.map((dish) => {
            const owned = user.unlockedDishes.includes(dish.id);
            const canAfford = user.coins >= dish.unlockCost;
            const levelOk = tier.level >= dish.minShopLevel;

            return (
              <div key={dish.id} className="bezel-outer">
                <div className="bezel-inner p-5 flex flex-col justify-between h-full space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <DishArt2D dishId={dish.id === "cha" ? "hotTea" : dish.id} className="w-12 h-12" />
                      <button
                        onClick={() => speakChinese(dish.hanzi)}
                        className="text-xs px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-amber-500/20 text-amber-300 transition"
                      >
                        <Volume2 size={16} className="inline-block" /> Nghe
                      </button>
                    </div>
                    <div>
                      <p className="font-hanzi text-2xl font-bold text-white">{dish.hanzi}</p>
                      <p className="text-xs font-mono text-amber-300">{dish.pinyin}</p>
                      <p className="text-xs text-stone-400 mt-0.5">{dish.meaning}</p>
                    </div>
                    <p className="text-[11px] text-emerald-300 font-semibold">
                      Đơn đặc biệt: +{dish.price} Xu • +{dish.xpReward} XP
                    </p>
                  </div>

                  {owned ? (
                    <div className="w-full py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold text-center">
                      ✓ Đã mở món đặc biệt
                    </div>
                  ) : (
                    <button
                      onClick={() => unlockDish(dish.id, dish.unlockCost, dish.minShopLevel)}
                      disabled={!canAfford || !levelOk}
                      className={`w-full py-2 rounded-xl text-xs font-bold transition ${
                        canAfford && levelOk
                          ? "bg-emerald-400 hover:bg-emerald-300 text-stone-950"
                          : "bg-white/[0.05] text-stone-500 cursor-not-allowed"
                      }`}
                    >
                      {!levelOk
                        ? `Cần Quán Cấp ${dish.minShopLevel}`
                        : `Mở Món • ${dish.unlockCost} Xu`}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
