"use client";

import React, { useEffect, useState, useCallback } from "react";
import confetti from "canvas-confetti";
import {
  Volume2,
  Eye,
  EyeOff,
  Flame,
  Coins,
  Sparkles,
  Clock,
  Crown,
  CheckCircle2,
  XCircle,
  Play,
} from "lucide-react";
import { CUSTOMER_SCENARIOS, CustomerScenario, MENU_DISHES } from "@/data/shopData";
import { UserProfile, getShopTier } from "@/lib/store";
import { playCoinSound, playErrorSound, playSuccessSound, speakChinese } from "@/lib/sound";
import ChinatownScene2D from "@/components/assets/ChinatownScene2D";
import { CustomerSprite2D } from "@/components/assets/CharacterSprite2D";

interface ShopModeProps {
  user: UserProfile;
  onUpdateUser: (updater: (prev: UserProfile) => UserProfile) => void;
  onNavigate: (tab: "upgrades" | "games" | "flashcards") => void;
}

export default function ShopMode({ user, onUpdateUser, onNavigate }: ShopModeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentCustomer, setCurrentCustomer] = useState<CustomerScenario | null>(null);
  const [patience, setPatience] = useState(100);
  const [hidePinyin, setHidePinyin] = useState(false);
  const [combo, setCombo] = useState(0);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
    coinsDelta?: number;
  } | null>(null);
  const [shuffledOptions, setShuffledOptions] = useState<CustomerScenario["options"]>([]);

  const { current: tier, next: nextTier } = getShopTier(user.reputation);

  const hasLanterns = user.purchasedUpgrades.includes("lanterns");
  const hasSteamer = user.purchasedUpgrades.includes("steamer");
  const hasNeon = user.purchasedUpgrades.includes("neon_sign");
  const hasTeaTable = user.purchasedUpgrades.includes("tea_table");
  const hasMasterWok = user.purchasedUpgrades.includes("master_wok");

  const maxPatienceSeconds = 20 + (hasSteamer ? 5 : 0);

  const spawnCustomer = useCallback(() => {
    const vipBonus = hasNeon ? 0.45 : 0.25;
    const pool = CUSTOMER_SCENARIOS.filter((s) =>
      Math.random() < vipBonus ? true : !s.isVip
    );
    const pick = pool[Math.floor(Math.random() * pool.length)] || CUSTOMER_SCENARIOS[0];
    const opts = [...pick.options].sort(() => Math.random() - 0.5);
    setCurrentCustomer(pick);
    setShuffledOptions(opts);
    setPatience(100);
    setFeedback(null);
    speakChinese(pick.hanziLine, 0.92);
  }, [hasNeon]);

  useEffect(() => {
    if (!isOpen || !currentCustomer || feedback) return;
    const intervalMs = 200;
    const step = (100 / maxPatienceSeconds) * (intervalMs / 1000);
    const timer = setInterval(() => {
      setPatience((prev) => {
        if (prev - step <= 0) {
          clearInterval(timer);
          playErrorSound();
          setCombo(0);
          setFeedback({
            type: "error",
            text: `${currentCustomer.customerName} đợi lâu quá nên đã sang quán khác!`,
          });
          setTimeout(() => spawnCustomer(), 1700);
          return 0;
        }
        return prev - step;
      });
    }, intervalMs);
    return () => clearInterval(timer);
  }, [isOpen, currentCustomer, feedback, maxPatienceSeconds, spawnCustomer]);

  const handleOpenShop = () => {
    setIsOpen(true);
    spawnCustomer();
  };

  const handleAnswer = (opt: CustomerScenario["options"][number]) => {
    if (!currentCustomer || feedback) return;

    if (opt.isCorrect) {
      playSuccessSound();
      setTimeout(() => playCoinSound(), 140);

      const newCombo = combo + 1;
      setCombo(newCombo);

      let multiplier = 1 + Math.min(newCombo - 1, 4) * 0.15;
      if (hasLanterns) multiplier += 0.15;
      if (hasTeaTable) multiplier += 0.25;
      if (hasMasterWok) multiplier += 0.2;

      const earnedCoins = Math.round(currentCustomer.tipCoins * multiplier);
      const earnedXp = Math.round(currentCustomer.xp * (hasMasterWok ? 1.35 : 1));
      const earnedRep = 12 + (hasTeaTable ? 10 : 0) + (currentCustomer.isVip ? 8 : 0);

      if (newCombo >= 2 || currentCustomer.isVip) {
        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.7 },
        });
      }

      setFeedback({
        type: "success",
        text: `Phục vụ chuẩn! ${currentCustomer.customerName} rất hài lòng (+${earnedXp} XP, +${earnedRep} Danh tiếng)`,
        coinsDelta: earnedCoins,
      });

      onUpdateUser((prev) => ({
        ...prev,
        coins: prev.coins + earnedCoins,
        xp: prev.xp + earnedXp,
        reputation: prev.reputation + earnedRep,
        stats: {
          ...prev.stats,
          customersServed: prev.stats.customersServed + 1,
          coinsEarned: prev.stats.coinsEarned + earnedCoins,
          bestCombo: Math.max(prev.stats.bestCombo, newCombo),
        },
      }));

      setTimeout(() => spawnCustomer(), 1600);
    } else {
      playErrorSound();
      setCombo(0);
      setFeedback({
        type: "error",
        text: `Chưa khớp ý khách rồi! Gợi ý: "${currentCustomer.viMeaning}"`,
      });
      setTimeout(() => spawnCustomer(), 2100);
    }
  };

  const unlockedDishesList = MENU_DISHES.filter((d) =>
    user.unlockedDishes.includes(d.id)
  );

  return (
    <div className="space-y-6">
      {/* 2D Chinatown Game Stage */}
      <ChinatownScene2D
        shopName={user.shopName}
        shopLevel={tier.level}
        shopHanzi={tier.hanzi}
        purchasedUpgrades={user.purchasedUpgrades}
        unlockedDishes={user.unlockedDishes}
        isOpen={isOpen}
        customer={currentCustomer}
        chefMood={
          feedback?.type === "success"
            ? "happy"
            : feedback?.type === "error"
            ? "sad"
            : "idle"
        }
        floatingCoins={feedback?.coinsDelta ?? null}
      />

      {/* Visual Storefront Banner */}
      <div className="bezel-outer">
        <div
          className={`bezel-inner p-6 sm:p-8 bg-gradient-to-br ${tier.accent} relative overflow-hidden`}
        >
          {/* Decorative Chinatown roof / lanterns */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="text-3xl">{tier.badge}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                      Cấp {tier.level} • {tier.name}
                    </span>
                    {hasNeon && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-400/30">
                        ✨ NEON VIP
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
                    <span>{user.shopName}</span>
                    <span className="font-hanzi text-amber-300/90 text-xl sm:text-2xl">
                      ({tier.hanzi})
                    </span>
                  </h2>
                </div>
              </div>

              {/* Reputation progress to next shop tier */}
              <div className="max-w-md pt-1">
                <div className="flex items-center justify-between text-xs text-stone-300 mb-1.5">
                  <span>Danh tiếng quán: ⭐ {user.reputation}</span>
                  {nextTier ? (
                    <span className="text-amber-300">
                      Mục tiêu {nextTier.name}: {nextTier.minRep} ⭐
                    </span>
                  ) : (
                    <span className="text-emerald-300 font-semibold">Đã đạt cấp tối đa!</span>
                  )}
                </div>
                <div className="h-2.5 w-full rounded-full bg-black/40 overflow-hidden border border-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-700"
                    style={{
                      width: nextTier
                        ? `${Math.min(
                            100,
                            ((user.reputation - tier.minRep) /
                              (nextTier.minRep - tier.minRep)) *
                              100
                          )}%`
                        : "100%",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Active Decorations & Menu Preview */}
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-2">
                {hasLanterns && <span title="Đèn lồng đỏ" className="text-2xl">🏮</span>}
                {hasSteamer && <span title="Nồi hấp siêu tốc" className="text-2xl">♨️</span>}
                {hasTeaTable && <span title="Bàn trà gỗ lim" className="text-2xl">🪑</span>}
                {hasMasterWok && <span title="Chảo gang sư phụ" className="text-2xl">🔥</span>}
              </div>
              <div className="flex flex-wrap gap-1.5 justify-end">
                {unlockedDishesList.map((dish) => (
                  <span
                    key={dish.id}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/35 border border-white/10 text-xs text-stone-200"
                  >
                    <span>{dish.emoji}</span>
                    <span className="font-hanzi font-semibold">{dish.hanzi}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Service Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <div className="bezel-outer">
            <div className="bezel-inner p-6 sm:p-8 min-h-[380px] flex flex-col justify-between">
              {!isOpen ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-5 py-8">
                  <div className="w-20 h-20 rounded-3xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-5xl animate-float-slow">
                    🏮
                  </div>
                  <div className="space-y-2 max-w-md">
                    <h3 className="text-2xl font-bold text-white">
                      Sẵn Sàng Mở Hàng Chưa, Chủ Quán?
                    </h3>
                    <p className="text-sm text-stone-400">
                      Khách hàng Phố Tàu sẽ bước vào gọi món bằng tiếng Trung. Hãy nghe, đọc chữ
                      Hán và chọn câu trả lời chuẩn xác để kiếm Xu nâng cấp quán!
                    </p>
                  </div>
                  <button
                    onClick={handleOpenShop}
                    className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-stone-950 font-extrabold text-sm hover:brightness-105 active:scale-[0.98] transition-all"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>MỞ QUÁN ĐÓN KHÁCH NGAY</span>
                  </button>
                </div>
              ) : currentCustomer ? (
                <div className="space-y-6">
                  {/* Top Bar: Customer Info + Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center overflow-hidden">
                        <CustomerSprite2D
                          scenarioId={currentCustomer.id}
                          isVip={currentCustomer.isVip}
                          className="w-12 h-12"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-white text-base">
                            {currentCustomer.customerName}
                          </h4>
                          {currentCustomer.isVip && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                              <Crown className="w-3 h-3" /> VIP x2
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-stone-400">{currentCustomer.customerRole}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {combo > 0 && (
                        <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold">
                          <Flame className="w-3.5 h-3.5" />
                          Combo x{combo}
                        </div>
                      )}
                      <button
                        onClick={() => setHidePinyin((v) => !v)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-medium text-stone-300 transition"
                      >
                        {hidePinyin ? (
                          <>
                            <Eye className="w-3.5 h-3.5 text-amber-400" /> Hiện Pinyin
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5 text-stone-400" /> Ẩn Pinyin (Khó)
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => setIsOpen(false)}
                        className="px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-rose-500/20 border border-white/10 text-xs text-stone-400 hover:text-rose-300 transition"
                      >
                        Đóng quầy
                      </button>
                    </div>
                  </div>

                  {/* Patience Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-stone-400">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Độ kiên nhẫn của khách
                      </span>
                      <span>{Math.ceil((patience / 100) * maxPatienceSeconds)}s</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-200 ${
                          patience > 50
                            ? "bg-emerald-400"
                            : patience > 25
                            ? "bg-amber-400"
                            : "bg-rose-500"
                        }`}
                        style={{ width: `${patience}%` }}
                      />
                    </div>
                  </div>

                  {/* Customer Dialogue Bubble */}
                  <div className="rounded-2xl bg-white/[0.04] border border-amber-500/25 p-5 space-y-2 relative">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <p className="font-hanzi text-2xl sm:text-3xl font-bold text-white tracking-wide leading-snug">
                          {currentCustomer.hanziLine}
                        </p>
                        {!hidePinyin && (
                          <p className="text-sm font-mono text-amber-300/90">
                            {currentCustomer.pinyinLine}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => speakChinese(currentCustomer.hanziLine, 0.9)}
                        className="w-11 h-11 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0 transition active:scale-95"
                        title="Nghe lại giọng khách"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="text-xs text-stone-400 pt-1">
                      💬 {currentCustomer.promptQuestion}
                    </p>
                  </div>

                  {/* Response Options */}
                  <div className="grid grid-cols-1 gap-3">
                    {shuffledOptions.map((opt, idx) => (
                      <button
                        key={idx}
                        disabled={!!feedback}
                        onClick={() => handleAnswer(opt)}
                        className="group text-left p-4 rounded-2xl bg-white/[0.03] hover:bg-amber-500/10 border border-white/10 hover:border-amber-400/40 transition-all duration-200 active:scale-[0.99] disabled:opacity-60"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="space-y-0.5">
                            <p className="font-hanzi text-lg font-bold text-white group-hover:text-amber-200">
                              {opt.hanzi}
                            </p>
                            {!hidePinyin && (
                              <p className="text-xs font-mono text-stone-400">{opt.pinyin}</p>
                            )}
                          </div>
                          <span className="text-xs font-medium text-stone-400 group-hover:text-amber-300">
                            Chọn đáp án →
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Feedback Banner */}
                  {feedback && (
                    <div
                      className={`rounded-2xl p-4 flex items-center justify-between gap-3 border ${
                        feedback.type === "success"
                          ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-200"
                          : "bg-rose-500/15 border-rose-400/40 text-rose-200 animate-shake"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 text-sm font-semibold">
                        {feedback.type === "success" ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                        )}
                        <span>{feedback.text}</span>
                      </div>
                      {feedback.coinsDelta && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-400 text-stone-950 font-extrabold text-xs shrink-0">
                          <Coins className="w-3.5 h-3.5" /> +{feedback.coinsDelta}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Right Column: Quick Actions & Tips */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bezel-outer">
            <div className="bezel-inner p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  Chiến Lược Làm Giàu
                </h3>
              </div>
              <div className="space-y-2.5 text-xs text-stone-300">
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  1️⃣ <strong className="text-white">Phục vụ liên tiếp (Combo)</strong> để nhận hệ số
                  nhân Xu lên tới <span className="text-amber-300 font-bold">x1.6</span>.
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  2️⃣ <strong className="text-white">Mua nâng cấp & mở món</strong> giúp tăng tiền
                  boa và thu hút khách VIP.
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  3️⃣ <strong className="text-white">Ẩn Pinyin</strong> khi đã quen mặt chữ để luyện
                  phản xạ đọc chữ Hán thực chiến!
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 pt-1">
                <button
                  onClick={() => onNavigate("upgrades")}
                  className="w-full py-2.5 px-4 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-amber-200 text-xs font-bold transition"
                >
                  🏮 Nâng Cấp Quán & Thực Đơn
                </button>
                <button
                  onClick={() => onNavigate("games")}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-200 text-xs font-bold transition"
                >
                  🎮 Vào Khu Trò Chơi Kiếm Xu
                </button>
                <button
                  onClick={() => onNavigate("flashcards")}
                  className="w-full py-2.5 px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-stone-200 text-xs font-bold transition"
                >
                  📖 Ôn Sổ Tay Chữ Hán (Flashcard)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
