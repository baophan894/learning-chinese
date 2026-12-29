"use client";

import React, { useState } from "react";
import { Volume2, RotateCw, CheckCircle2, ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { HANZI_VOCAB, HanziWord } from "@/data/hanziData";
import { UserProfile } from "@/lib/store";
import { playClickSound, playSuccessSound, speakChinese } from "@/lib/sound";

interface FlashcardsSRSProps {
  user: UserProfile;
  onUpdateUser: (updater: (prev: UserProfile) => UserProfile) => void;
}

const CATEGORIES: { id: "all" | HanziWord["category"]; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "food", label: "Ẩm thực" },
  { id: "shop", label: "Giao tiếp quán" },
  { id: "greeting", label: "Chào hỏi" },
  { id: "numbers", label: "Số lượng" },
];

export default function FlashcardsSRS({ user, onUpdateUser }: FlashcardsSRSProps) {
  const [category, setCategory] = useState<"all" | HanziWord["category"]>("all");
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const list =
    category === "all"
      ? HANZI_VOCAB
      : HANZI_VOCAB.filter((w) => w.category === category);

  const current = list[index % list.length] || HANZI_VOCAB[0];
  const isMastered = user.masteredWords.includes(current.id);

  const toggleMastered = () => {
    if (isMastered) {
      playClickSound();
      onUpdateUser((prev) => ({
        ...prev,
        masteredWords: prev.masteredWords.filter((id) => id !== current.id),
      }));
    } else {
      playSuccessSound();
      onUpdateUser((prev) => ({
        ...prev,
        xp: prev.xp + 10,
        masteredWords: [...prev.masteredWords, current.id],
      }));
    }
  };

  const nextCard = () => {
    playClickSound();
    setFlipped(false);
    setIndex((i) => (i + 1) % list.length);
  };

  const prevCard = () => {
    playClickSound();
    setFlipped(false);
    setIndex((i) => (i - 1 + list.length) % list.length);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#4A2E22] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#D83232]" />
            Sổ Tay & Flashcard Bộ Thủ Chữ Hán
          </h2>
          <p className="text-xs text-[#6B4A3A] mt-0.5">
            Chạm vào thẻ để lật xem Pinyin, Bộ thủ & Mẹo nhớ siêu tốc (kiểu Quizlet)
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
          Đã thuộc: {user.masteredWords.length} / {HANZI_VOCAB.length} từ
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => {
              playClickSound();
              setCategory(c.id);
              setIndex(0);
              setFlipped(false);
            }}
            className={`px-4 py-2 rounded-full text-xs font-bold transition ${
              category === c.id
                ? "bg-[#D83232] text-white border-2 border-[#4A2E22]"
                : "bg-[#FCE7C3] text-[#4A2E22] border-2 border-[#4A2E22] hover:bg-[#F2C14E]"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Interactive Flip Card */}
      <div className="max-w-2xl mx-auto space-y-5">
        <div
          onClick={() => {
            playClickSound();
            setFlipped((f) => !f);
          }}
          className="bezel-outer cursor-pointer select-none group"
        >
          <div className="bezel-inner p-8 sm:p-12 min-h-[300px] flex flex-col items-center justify-center text-center relative transition-all">
            <div className="absolute top-4 left-5 text-xs font-mono text-stone-500">
              Thẻ {(index % list.length) + 1} / {list.length} • HSK {current.hsk}
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                speakChinese(current.hanzi);
              }}
              className="absolute top-4 right-5 w-10 h-10 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 flex items-center justify-center text-amber-300 transition"
              title="Phát âm tiếng Trung"
            >
              <Volume2 className="w-5 h-5" />
            </button>

            {!flipped ? (
              <div className="space-y-4 py-4">
                <div className="text-4xl">{current.emoji || "🀄"}</div>
                <p className="font-hanzi text-6xl sm:text-7xl font-black text-white tracking-wider">
                  {current.hanzi}
                </p>
                <p className="text-xs text-stone-400 inline-flex items-center gap-1.5 pt-2">
                  <RotateCw className="w-3.5 h-3.5 text-amber-400" />
                  Chạm vào thẻ để xem nghĩa & mẹo nhớ chữ Hán
                </p>
              </div>
            ) : (
              <div className="space-y-4 py-2 max-w-lg">
                <div>
                  <p className="font-hanzi text-4xl font-bold text-amber-300">{current.hanzi}</p>
                  <p className="text-lg font-mono text-white mt-1">{current.pinyin}</p>
                  <p className="text-xl font-extrabold text-emerald-300 mt-1">
                    {current.meaning}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 text-left space-y-1.5">
                  <p className="text-xs text-amber-300 font-bold">
                    🧩 Phân tích bộ thủ: <span className="text-white font-normal">{current.radicals}</span>
                  </p>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    💡 <strong className="text-white">Mẹo nhớ:</strong> {current.mnemonic}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={prevCard}
            className="px-4 py-2.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-bold text-stone-200 flex items-center gap-1.5 transition"
          >
            <ChevronLeft className="w-4 h-4" /> Thẻ trước
          </button>

          <button
            onClick={toggleMastered}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 transition ${
              isMastered
                ? "bg-emerald-500/20 border border-emerald-400/40 text-emerald-300"
                : "bg-amber-400 hover:bg-amber-300 text-stone-950"
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isMastered ? "Đã thuộc từ này ✓" : "Đánh dấu Đã Thuộc (+10 XP)"}
          </button>

          <button
            onClick={nextCard}
            className="px-4 py-2.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-bold text-stone-200 flex items-center gap-1.5 transition"
          >
            Thẻ sau <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
