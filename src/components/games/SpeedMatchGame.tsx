"use client";

import React, { useEffect, useState } from "react";
import { shuffled, useGameSeed } from "@/lib/shuffle";
import confetti from "canvas-confetti";
import { ArrowLeft, Zap, Timer, Coins } from "lucide-react";
import { wordsFor, type Level } from "@/data/hanziData";
import { playClickSound, playCoinSound, playErrorSound, playSuccessSound, speakChinese } from "@/lib/sound";

interface Tile {
  uid: string;
  pairId: string;
  label: string;
  sub?: string;
  type: "hanzi" | "meaning";
}

interface SpeedMatchGameProps {
  level: Level;
  onExit: () => void;
  onFinish: (coins: number, xp: number, combo?: number) => void;
}

function buildBoard(level: Level, seed: number): Tile[] {
  const chosen = shuffled(wordsFor(level),seed).slice(0, 6);
  const tiles: Tile[] = [];
  for (const w of chosen) {
    tiles.push({ uid: `${w.id}-h`, pairId: w.id, label: w.hanzi, type: "hanzi" });
    tiles.push({
      uid: `${w.id}-m`,
      pairId: w.id,
      label: w.meaning,
      sub: w.pinyin,
      type: "meaning",
    });
  }
  return shuffled(tiles,seed+1);
}

export default function SpeedMatchGame({ level, onExit, onFinish }: SpeedMatchGameProps) {
  const seed = useGameSeed();
  const [tiles] = useState<Tile[]>(() => buildBoard(level,seed));
  const [selected, setSelected] = useState<Tile | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [seconds, setSeconds] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [done]);

  const handleTap = (tile: Tile) => {
    if (done || matchedIds.includes(tile.pairId) || wrongIds.length > 0) return;

    if (tile.type === "hanzi") {
      speakChinese(tile.label);
    }

    if (!selected) {
      playClickSound();
      setSelected(tile);
      return;
    }

    if (selected.uid === tile.uid) {
      setSelected(null);
      return;
    }

    if (selected.pairId === tile.pairId) {
      playSuccessSound();
      const nextMatched = [...matchedIds, tile.pairId];
      setMatchedIds(nextMatched);
      setSelected(null);
      if (nextMatched.length === 6) {
        setDone(true);
        confetti({ disableForReducedMotion: true, particleCount: 65, spread: 75, origin: { y: 0.6 } });
      }
    } else {
      playErrorSound();
      setWrongIds([selected.uid, tile.uid]);
      setTimeout(() => {
        setWrongIds([]);
        setSelected(null);
      }, 450);
    }
  };

  const rewardCoins = Math.max(30, 95 - seconds * 2);
  const rewardXp = Math.max(20, 60 - seconds);

  return (
    <div className="bezel-outer">
      <div className="bezel-inner p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between">
          <button
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.1] text-xs font-bold text-stone-200"
          >
            <ArrowLeft className="w-4 h-4" /> Quay lại
          </button>

          <div className="flex items-center gap-4 text-xs font-bold">
            <span className="text-emerald-300">Đã ghép: {matchedIds.length}/6</span>
            <span className="inline-flex items-center gap-1 text-amber-300 font-mono">
              <Timer className="w-4 h-4" /> {seconds}s
            </span>
          </div>
        </div>

        {!done ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {tiles.map((tile) => {
              const isMatched = matchedIds.includes(tile.pairId);
              const isSelected = selected?.uid === tile.uid;
              const isWrong = wrongIds.includes(tile.uid);

              return (
                <button
                  key={tile.uid}
                  disabled={isMatched}
                  onClick={() => handleTap(tile)}
                  className={`min-h-[72px] sm:min-h-[96px] p-1 sm:p-3 rounded-2xl border flex flex-col items-center justify-center text-center transition-all duration-200 ${
                    isMatched
                      ? "bg-emerald-500/10 border-emerald-400/20 opacity-25 scale-95"
                      : isWrong
                      ? "bg-rose-500/25 border-rose-400 animate-shake"
                      : isSelected
                      ? "bg-amber-500/20 border-amber-400 scale-[1.03]"
                      : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10"
                  }`}
                >
                  <span
                    className={
                      tile.type === "hanzi"
                        ? "font-hanzi text-2xl sm:text-3xl font-extrabold text-white"
                        : "text-sm font-bold text-amber-200"
                    }
                  >
                    {tile.label}
                  </span>
                  {tile.sub && (
                    <span className="text-[11px] font-mono text-stone-400 mt-1">{tile.sub}</span>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="py-10 text-center space-y-4">
            <Zap className="mx-auto text-amber-300" size={44} />
            <h3 className="text-2xl font-extrabold text-white">
              Hoàn Thành Trong {seconds} Giây!
            </h3>
            <p className="text-sm text-stone-300">
              Nhận ngay <strong className="text-amber-300">+{rewardCoins} Xu</strong> &{" "}
              <strong className="text-emerald-300">+{rewardXp} XP</strong>
            </p>
            <button
              onClick={() => {
                playCoinSound();
                onFinish(rewardCoins, rewardXp);
              }}
              className="px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-sm inline-flex items-center gap-2"
            >
              <Coins className="w-4 h-4" /> Nhận Thưởng & Tiếp Tục
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
