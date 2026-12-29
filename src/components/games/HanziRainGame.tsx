"use client";

import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { ArrowLeft, Heart, Coins, Sparkles, Keyboard } from "lucide-react";
import { HANZI_VOCAB, HanziWord } from "@/data/hanziData";
import { playCoinSound, playErrorSound, playSuccessSound, speakChinese } from "@/lib/sound";

interface FallingItem {
  uid: number;
  word: HanziWord;
  x: number;
  y: number;
  speed: number;
}

interface HanziRainGameProps {
  onExit: () => void;
  onFinish: (coins: number, xp: number) => void;
}

export default function HanziRainGame({ onExit, onFinish }: HanziRainGameProps) {
  const [items, setItems] = useState<FallingItem[]>([]);
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [combo, setCombo] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const uidRef = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Spawn falling Hanzi
  useEffect(() => {
    if (gameOver) return;
    const spawn = () => {
      const w = HANZI_VOCAB[Math.floor(Math.random() * HANZI_VOCAB.length)];
      setItems((prev) => {
        if (prev.length >= 4) return prev;
        return [
          ...prev,
          {
            uid: uidRef.current++,
            word: w,
            x: 12 + Math.random() * 72,
            y: 4,
            speed: 0.45 + Math.random() * 0.25,
          },
        ];
      });
    };
    spawn();
    const id = setInterval(spawn, 2600);
    return () => clearInterval(id);
  }, [gameOver]);

  // Animate falling
  useEffect(() => {
    if (gameOver) return;
    const tick = setInterval(() => {
      setItems((prev) => {
        const next: FallingItem[] = [];
        let lostHeart = 0;
        for (const it of prev) {
          const ny = it.y + it.speed;
          if (ny >= 88) {
            lostHeart += 1;
          } else {
            next.push({ ...it, y: ny });
          }
        }
        if (lostHeart > 0) {
          playErrorSound();
          setCombo(0);
          setHearts((h) => {
            const nh = Math.max(0, h - lostHeart);
            if (nh === 0) setGameOver(true);
            return nh;
          });
        }
        return next;
      });
    }, 60);
    return () => clearInterval(tick);
  }, [gameOver]);

  const handleInputChange = (val: string) => {
    const clean = val.trim().toLowerCase().replace(/\s+/g, "");
    setInput(val);

    const matchIdx = items.findIndex((it) => it.word.pinyinPlain === clean);
    if (matchIdx !== -1) {
      const matched = items[matchIdx];
      playSuccessSound();
      speakChinese(matched.word.hanzi);
      setItems((prev) => prev.filter((_, idx) => idx !== matchIdx));
      setInput("");
      const newCombo = combo + 1;
      setCombo(newCombo);
      setScore((s) => s + 15 + newCombo * 3);
    }
  };

  const handleClaimAndExit = () => {
    const coins = Math.max(20, Math.round(score * 0.6));
    const xp = Math.max(15, Math.round(score * 0.5));
    playCoinSound();
    confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
    onFinish(coins, xp);
  };

  return (
    <div className="bezel-outer">
      <div className="bezel-inner p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.1] text-xs font-bold text-stone-200"
          >
            <ArrowLeft className="w-4 h-4" /> Quay lại
          </button>

          <div className="flex items-center gap-4 text-xs font-bold">
            <span className="text-amber-300">Điểm: {score}</span>
            {combo > 1 && <span className="text-orange-400">🔥 Combo x{combo}</span>}
            <span className="inline-flex items-center gap-1 text-rose-400">
              {Array.from({ length: 3 }).map((_, i) => (
                <Heart
                  key={i}
                  className={`w-4 h-4 ${i < hearts ? "fill-rose-500 text-rose-500" : "text-stone-700"}`}
                />
              ))}
            </span>
          </div>
        </div>

        {/* Game Arena */}
        <div className="relative h-[360px] rounded-2xl bg-gradient-to-b from-[#16121A] to-[#0E0A0C] border border-white/10 overflow-hidden">
          {!gameOver ? (
            <>
              {items.map((it) => (
                <div
                  key={it.uid}
                  style={{ left: `${it.x}%`, top: `${it.y}%` }}
                  className="absolute -translate-x-1/2 px-3.5 py-2 rounded-2xl bg-amber-500/15 border border-amber-400/40 backdrop-blur-sm text-center shadow-lg"
                >
                  <p className="font-hanzi text-2xl font-extrabold text-white">{it.word.hanzi}</p>
                  <p className="text-[11px] text-amber-200 font-medium">{it.word.meaning}</p>
                </div>
              ))}
              <div className="absolute bottom-0 inset-x-0 h-1.5 bg-gradient-to-r from-rose-500/40 via-amber-500/40 to-rose-500/40" />
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 space-y-4 bg-black/70">
              <div className="text-4xl">🌧️</div>
              <h3 className="text-2xl font-extrabold text-white">Kết Thúc Mưa Chữ Hán!</h3>
              <p className="text-sm text-stone-300">
                Bạn đạt <strong className="text-amber-300">{score} điểm</strong> • Phần thưởng:{" "}
                <strong className="text-amber-300">+{Math.max(20, Math.round(score * 0.6))} Xu</strong>
              </p>
              <button
                onClick={handleClaimAndExit}
                className="px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-sm inline-flex items-center gap-2"
              >
                <Coins className="w-4 h-4" /> Nhận Xu & Quay Lại
              </button>
            </div>
          )}
        </div>

        {/* Typing Input */}
        {!gameOver && (
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Keyboard className="w-4 h-4 text-amber-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder="Gõ Pinyin không dấu (vd: baozi, nihao, cha)..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/[0.05] border border-amber-400/30 text-white font-mono text-sm focus:outline-none focus:border-amber-400"
              />
            </div>
            <button
              onClick={handleClaimAndExit}
              className="px-4 py-3 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-300 text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
            >
              <Sparkles className="w-4 h-4" /> Dừng & Nhận Xu
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
