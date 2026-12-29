"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import confetti from "canvas-confetti";
import { ArrowLeft, Flame, CloudRain, Heart, Coins, Sparkles, Keyboard } from "lucide-react";
import { wordsFor, type Level, HanziWord } from "@/data/hanziData";
import { playCoinSound, playErrorSound, playSuccessSound, speakChinese } from "@/lib/sound";

interface FallingItem {
  uid: number;
  word: HanziWord;
  x: number;
  y: number;
  speed: number;
}

interface HanziRainGameProps {
  level: Level;
  onExit: () => void;
  onFinish: (coins: number, xp: number, combo?: number) => void;
}

export default function HanziRainGame({ level, onExit, onFinish }: HanziRainGameProps) {
  const pool = useMemo(() => wordsFor(level), [level]);
  const [best,setBest] = useState(0);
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
      if (document.hidden) return;
      const word = pool[Math.floor(Math.random() * pool.length)];
      const uid = uidRef.current++;
      setItems(prev => {
        if (prev.length >= 3 || prev.some(({word:w}) =>
          w.pinyinPlain.startsWith(word.pinyinPlain) || word.pinyinPlain.startsWith(w.pinyinPlain))) return prev;
        return [...prev, {uid, word, x: uid%2 ? 27 : 73, y: 0, speed: .57}];
      });
    };
    spawn();
    const id = setInterval(spawn, 2900);
    return () => clearInterval(id);
  }, [gameOver, pool]);

  useEffect(() => {
    if (gameOver) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setItems(prev => prev.map(it => ({ ...it, y: it.y + it.speed })));
    }, 60);
    return () => clearInterval(timer);
  }, [gameOver]);

  const expired = items.filter(item => item.y >= 82).length;
  useEffect(() => {
    if (!expired || gameOver) return;
    const frame = requestAnimationFrame(() => {
      playErrorSound();
      setItems(prev => prev.filter(it => it.y < 82));
      setCombo(0);
      setHearts(Math.max(0,hearts-expired));
      if (hearts <= expired) setGameOver(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [expired, gameOver, hearts]);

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
      setBest(Math.max(best,newCombo));
      setScore((s) => s + 15 + newCombo * 3);
    }
  };

  const handleClaimAndExit = () => {
    const coins = Math.round(score * 0.6);
    const xp = Math.round(score * 0.5);
    playCoinSound();
    confetti({ disableForReducedMotion: true, particleCount: 50, spread: 70, origin: { y: 0.6 } });
    onFinish(coins, xp, best);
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
            {combo > 1 && <span className="text-orange-400"><Flame className="inline-block" size={16} /> Combo x{combo}</span>}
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
        <div className="rain-field relative h-[360px] rounded-2xl border border-white/10 overflow-hidden">
          {!gameOver ? (
            <>
              {items.map((it) => (
                <div
                  key={it.uid}
                  style={{ left: `${it.x}%`, top: `${it.y}%` }}
                  className="absolute -translate-x-1/2 w-[46%] max-w-48 px-1 py-1 transition-[top] duration-75 ease-linear rounded-2xl bg-[#8e291b] border border-amber-400 text-center shadow-lg"
                >
                  <p className="font-hanzi text-2xl font-extrabold text-white">{it.word.hanzi}</p>
                  <p className="text-[11px] truncate text-amber-200 font-medium">{it.word.meaning}</p>
                </div>
              ))}
              <div className="absolute bottom-0 inset-x-0 h-1.5 bg-gradient-to-r from-rose-500/40 via-amber-500/40 to-rose-500/40" />
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 space-y-4 bg-black/70">
              <CloudRain className="mx-auto text-amber-300" size={44} />
              <h3 className="text-2xl font-extrabold text-white">Kết Thúc Mưa Chữ Hán!</h3>
              <p className="text-sm text-stone-300">
                Bạn đạt <strong className="text-amber-300">{score} điểm</strong> • Phần thưởng:{" "}
                <strong className="text-amber-300">+{Math.round(score * 0.6)} Xu</strong>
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
                type="text" autoComplete="off" autoCapitalize="none" autoCorrect="off" aria-label="Gõ pinyin"
                value={input}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder="Pinyin không dấu…"
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/[0.05] border border-amber-400/30 text-white font-mono text-sm focus:outline-none focus:border-amber-400"
              />
            </div>
            <button
              disabled={!score} onClick={handleClaimAndExit}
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
