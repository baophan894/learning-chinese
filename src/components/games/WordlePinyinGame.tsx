"use client";

import React, { useMemo, useState } from "react";
import confetti from "canvas-confetti";
import { ArrowLeft, Coins, Volume2 } from "lucide-react";
import { shuffled, useGameSeed } from "@/lib/shuffle";
import { wordsFor, type Level } from "@/data/hanziData";
import { playClickSound, playCoinSound, playErrorSound, playSuccessSound, speakChinese } from "@/lib/sound";

interface WordlePinyinGameProps {
  level: Level;
  onExit: () => void;
  onFinish: (coins: number, xp: number, combo?: number) => void;
}

export default function WordlePinyinGame({ level, onExit, onFinish }: WordlePinyinGameProps) {
  const seed = useGameSeed();
  const target = useMemo(() => {
    const pool = wordsFor(level).filter((w) => w.pinyinPlain.length >= 3 && w.pinyinPlain.length <= 7);
    return shuffled(pool, seed)[0] || wordsFor(level)[0];
  }, [level, seed]);

  const [guesses, setGuesses] = useState<string[]>([]);
  const [current, setCurrent] = useState("");
  const [status, setStatus] = useState<"playing" | "won" | "lost">("playing");
  const len = target.pinyinPlain.length;

  const submitGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== "playing") return;
    const g = current.trim().toLowerCase();
    if (g.length !== len) {
      playErrorSound();
      return;
    }

    const next = [...guesses, g];
    setGuesses(next);
    setCurrent("");

    if (g === target.pinyinPlain) {
      playSuccessSound();
      speakChinese(target.hanzi);
      confetti({ disableForReducedMotion: true, particleCount: 60, spread: 70, origin: { y: 0.6 } });
      setStatus("won");
    } else if (next.length >= 6) {
      playErrorSound();
      setStatus("lost");
    } else {
      playClickSound();
    }
  };

  const getTileColor = (word: string, idx: number) => {
    const letter = word[idx];
    if (target.pinyinPlain[idx] === letter) {
      return "bg-emerald-500/30 border-emerald-400 text-emerald-200";
    }
    // Exact matches consume those occurrences first.
    const remaining = [...target.pinyinPlain].filter((c,i) => c === letter && word[i] !== c).length;
    const earlier = [...word.slice(0,idx)].filter((c,i) => c === letter && target.pinyinPlain[i] !== c).length;
    if (earlier < remaining) {
      return "bg-amber-500/30 border-amber-400 text-amber-200";
    }
    return "bg-white/[0.05] border-white/10 text-stone-400";
  };

  return (
    <div className="bezel-outer">
      <div className="bezel-inner p-6 space-y-6">
        <div className="flex items-center justify-between">
          <button
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.1] text-xs font-bold text-stone-200"
          >
            <ArrowLeft className="w-4 h-4" /> Quay lại
          </button>
          <span className="text-xs font-bold text-amber-300">Lượt đoán: {guesses.length} / 6</span>
        </div>

        {/* Clue */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-2 py-3 rounded-2xl bg-white/[0.04] border border-white/10">
            <span className="font-hanzi text-3xl whitespace-nowrap font-black text-white">{target.hanzi}</span>
            <div className="text-left">
              <p className="text-xs text-stone-400">Nghĩa tiếng Việt</p>
              <p className="text-sm font-bold text-amber-300">{target.meaning}</p>
            </div>
            <button
              type="button"
              aria-label="Nghe phát âm" onClick={() => speakChinese(target.hanzi)}
              className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-300 flex items-center justify-center"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-stone-400">
            Gõ pinyin không dấu gồm <strong className="text-white">{len} chữ cái</strong>. Xanh là đúng vị trí, vàng là cần đổi chỗ.
          </p>
        </div>

        {/* 6xN Grid */}
        <div className="flex flex-col items-center gap-2">
          {Array.from({ length: 6 }).map((_, row) => {
            const word = guesses[row] || (row === guesses.length ? current : "");
            const isSubmitted = row < guesses.length;
            return (
              <div key={row} className="flex gap-1.5">
                {Array.from({ length: len }).map((__, col) => {
                  const ch = word[col] || "";
                  return (
                    <div
                      key={col}
                      className={`w-[min(9vw,42px)] h-10 sm:w-12 sm:h-12 rounded-xl border flex items-center justify-center font-mono text-lg font-extrabold uppercase ${
                        isSubmitted
                          ? getTileColor(word, col)
                          : "bg-white/[0.03] border-white/15 text-white"
                      }`}
                    >
                      {ch}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {status === "playing" ? (
          <form onSubmit={submitGuess} className="max-w-sm mx-auto flex gap-2">
            <input
              type="text" autoComplete="off" autoCapitalize="none" autoCorrect="off" aria-label="Pinyin không dấu"
              maxLength={len}
              value={current}
              onChange={(e) => setCurrent(e.target.value.replace(/[^a-zA-Z]/g, ""))}
              placeholder={`Nhập ${len} chữ cái...`}
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-amber-400/30 text-white font-mono text-sm uppercase focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit" disabled={current.length !== len}
              className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs"
            >
              Đoán
            </button>
          </form>
        ) : (
          <div className="text-center space-y-3 pt-2">
            <p className="text-base font-bold text-white">
              {status === "won"
                ? `Chính xác! Pinyin là "${target.pinyin}"`
                : `Hết lượt rồi! Đáp án đúng là "${target.pinyin}"`}
            </p>
            <button
              onClick={() => {
                playCoinSound();
                onFinish(status === "won" ? 75 : 20, status === "won" ? 45 : 15);
              }}
              className="px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-sm inline-flex items-center gap-2"
            >
              <Coins className="w-4 h-4" /> Nhận {status === "won" ? "75" : "20"} Xu
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
