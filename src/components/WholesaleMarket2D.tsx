"use client";

import React, { useMemo, useState } from "react";
import confetti from "canvas-confetti";
import { ArrowLeft, Volume2, CheckCircle2, ShoppingBag } from "lucide-react";
import { SHOP_SHELF_ITEMS, ShelfItem } from "./ShopInterior2D";
import { DishArt2D } from "./assets/DishArt2D";
import { UserProfile } from "@/lib/store";
import { shuffled, textSeed } from "@/lib/shuffle";
import { playClickSound, playCoinSound, playErrorSound, playSuccessSound, speakChinese } from "@/lib/sound";

interface WholesaleMarket2DProps {
  user: UserProfile;
  onUpdateUser: (updater: (prev: UserProfile) => UserProfile) => void;
  onExit: () => void;
}

export default function WholesaleMarket2D({
  onUpdateUser,
  onExit,
}: WholesaleMarket2DProps) {
  const [selected, setSelected] = useState<ShelfItem>(SHOP_SHELF_ITEMS[0]);
  const [step, setStep] = useState<"learn" | "quiz" | "done">("learn");
  const [stockedIds, setStockedIds] = useState<string[]>([]);

  const quizOptions = useMemo(() => {
    const seed = textSeed(selected.id);
    const others = shuffled(SHOP_SHELF_ITEMS.filter(i => i.id !== selected.id), seed).slice(0, 3);
    return shuffled([selected, ...others], seed + 1);
  }, [selected]);

  const handleSelectItem = (item: ShelfItem) => {
    playClickSound();
    setSelected(item);
    setStep("learn");
    speakChinese(item.hanzi);
  };

  const handleQuizAnswer = (opt: ShelfItem) => {
    if (opt.id === selected.id) {
      playSuccessSound();
      setTimeout(() => playCoinSound(), 120);
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.65 } });
      setStep("done");
      if (!stockedIds.includes(selected.id)) {
        setStockedIds((prev) => [...prev, selected.id]);
      }
      onUpdateUser((prev) => {
        const mastered = prev.masteredWords.includes(selected.id)
          ? prev.masteredWords
          : [...prev.masteredWords, selected.id];
        return {
          ...prev,
          xp: prev.xp + 18,
          coins: prev.coins + 15,
          masteredWords: mastered,
        };
      });
    } else {
      playErrorSound();
    }
  };

  return (
    <div className="relative w-full h-full overflow-y-auto bg-gradient-to-b from-[#FCE7C3] via-[#F3DFB8] to-[#D9B88C] pt-16 pb-20 px-4 sm:px-8">
      {/* Red-and-Cream Striped Market Awning */}
      <div className="max-w-5xl mx-auto mb-5">
        <div className="h-6 rounded-t-2xl border-[2.5px] border-[#4A2E22] bg-[repeating-linear-gradient(90deg,#D83232_0px,#D83232_28px,#FFF8EA_28px,#FFF8EA_56px)]" />
        <div className="paper-card rounded-t-none border-t-0 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="signboard-red px-3 py-1 rounded-xl font-brush text-xl">
              胖老板批发
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#4A2E22]">
                Chợ Sỉ Lão Bàng — Học Từ Mới & Nhập Hàng
              </h2>
              <p className="text-xs text-[#6B4A3A]">
                Học chữ Hán từng món → Vượt qua câu hỏi → Nhập hàng về tiệm (+18 XP, +¥15)
              </p>
            </div>
          </div>
          <span className="paper-pill px-3 py-1 text-xs font-extrabold text-[#00875F]">
            Đã nhập: {stockedIds.length}/{SHOP_SHELF_ITEMS.length} món
          </span>
        </div>
      </div>

      {/* Split Layout: Left Checklist + Right Flashcard/Quiz */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: 今日进货单 */}
        <div className="lg:col-span-5 paper-card p-4 space-y-3">
          <div className="flex items-center justify-between border-b-2 border-[#4A2E22]/20 pb-2">
            <h3 className="text-sm font-extrabold flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#FF6A00]" />
              <span className="font-hanzi">今日进货单</span> · Danh sách đi chợ
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-2 max-h-[340px] overflow-y-auto pr-1">
            {SHOP_SHELF_ITEMS.map((item) => {
              const active = selected.id === item.id;
              const done = stockedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectItem(item)}
                  className={`p-2.5 rounded-xl border-2 border-[#4A2E22] flex items-center gap-2 text-left transition ${
                    active
                      ? "bg-[#F2C14E] shadow-[0_2px_0_#4A2E22]"
                      : done
                      ? "bg-[#CDEFE2]"
                      : "bg-[#FFF8EA] hover:bg-[#FCE7C3]"
                  }`}
                >
                  <DishArt2D dishId={item.id} className="w-9 h-9 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-hanzi font-extrabold text-sm truncate">{item.hanzi}</p>
                    <p className="text-[11px] font-bold text-[#6B4A3A] truncate">{item.meaning}</p>
                  </div>
                  {done && <CheckCircle2 className="w-4 h-4 text-[#00875F] ml-auto shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Learn -> Quiz -> Stock Card */}
        <div className="lg:col-span-7 paper-card p-6 flex flex-col justify-between relative">
          <div className="signboard-red px-4 py-1 rounded-full text-xs font-extrabold w-max mx-auto -mt-10 mb-4">
            <span className="font-hanzi">进货</span> • Nhập hàng
          </div>

          {step === "learn" && (
            <div className="text-center space-y-5 my-auto">
              <div className="mx-auto w-28 h-28 rounded-3xl bg-[#FCE7C3] border-[2.5px] border-[#4A2E22] flex items-center justify-center shadow-[0_4px_0_#4A2E22]">
                <DishArt2D dishId={selected.id} className="w-20 h-20" />
              </div>

              <div>
                <div className="flex items-center justify-center gap-3">
                  <p className="font-hanzi text-5xl font-black text-[#4A2E22]">
                    {selected.hanzi}
                  </p>
                  <button
                    onClick={() => speakChinese(selected.hanzi)}
                    className="w-10 h-10 rounded-xl bg-[#CDEFE2] border-2 border-[#4A2E22] flex items-center justify-center text-[#00875F]"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-lg font-mono font-bold text-[#00875F] mt-1">
                  {selected.pinyin}
                </p>
                <p className="text-xl font-extrabold text-[#D83232] mt-1">
                  {selected.meaning}
                </p>
                <p className="text-xs font-bold text-[#6B4A3A] mt-2">
                  Lượng từ: <span className="font-hanzi text-sm text-[#4A2E22]">一{selected.measureWord}{selected.hanzi}</span> • Giá bán tại tiệm: ¥{selected.price}
                </p>
              </div>

              <button
                onClick={() => {
                  playClickSound();
                  setStep("quiz");
                }}
                className="ink-btn-mint px-8 py-3 rounded-full text-sm font-extrabold"
              >
                Nhớ rồi, kiểm tra nhập hàng →
              </button>
            </div>
          )}

          {step === "quiz" && (
            <div className="text-center space-y-5 my-auto">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#FF6A00]">
                Lão Bàng hỏi: <span className="font-hanzi text-base">这是什么？</span> (Đây là món gì?)
              </p>
              <div className="mx-auto w-24 h-24 rounded-2xl bg-[#FCE7C3] border-2 border-[#4A2E22] flex items-center justify-center">
                <DishArt2D dishId={selected.id} className="w-16 h-16" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                {quizOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleQuizAnswer(opt)}
                    className="paper-card p-3 hover:bg-[#FCE7C3] transition text-center active:translate-y-0.5"
                  >
                    <p className="font-hanzi text-2xl font-black text-[#4A2E22]">{opt.hanzi}</p>
                    <p className="text-xs font-mono font-bold text-[#00875F]">{opt.pinyin}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === "done" && (
            <div className="text-center space-y-4 my-auto py-4">
              <div className="text-5xl">📦</div>
              <h3 className="text-2xl font-black text-[#00875F]">
                Nhập Hàng Thành Công!
              </h3>
              <p className="text-sm font-bold text-[#6B4A3A]">
                Bạn đã thuộc từ <span className="font-hanzi text-[#4A2E22]">{selected.hanzi}</span> và nhận{" "}
                <span className="text-[#FF6A00]">+18 XP</span>, <span className="text-[#D83232]">+¥15</span>!
              </p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => {
                    const nextIdx =
                      (SHOP_SHELF_ITEMS.findIndex((i) => i.id === selected.id) + 1) %
                      SHOP_SHELF_ITEMS.length;
                    handleSelectItem(SHOP_SHELF_ITEMS[nextIdx]);
                  }}
                  className="ink-btn-mint px-6 py-2.5 rounded-full text-xs font-extrabold"
                >
                  Nhập món tiếp theo →
                </button>
                <button
                  onClick={onExit}
                  className="ink-btn-cream px-5 py-2.5 rounded-full text-xs font-extrabold"
                >
                  Mang hàng về tiệm
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom-Left Exit Button (← 出口) */}
      <button
        onClick={() => {
          playClickSound();
          onExit();
        }}
        className="fixed bottom-4 left-4 z-30 ink-btn-mint px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="font-hanzi">出口</span> Ra phố
      </button>
    </div>
  );
}
