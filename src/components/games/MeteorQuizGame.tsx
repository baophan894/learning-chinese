"use client";

import React, { useMemo, useState } from "react";
import confetti from "canvas-confetti";
import { ArrowLeft, Orbit, Coins, Heart, Flame, Volume2 } from "lucide-react";
import { shuffled as shuffle, useGameSeed } from "@/lib/shuffle";
import { wordsFor, type Level, HanziWord } from "@/data/hanziData";
import { playCoinSound, playErrorSound, playSuccessSound, speakChinese } from "@/lib/sound";

interface MeteorQuizGameProps {
  level: Level;
  onExit: () => void;
  onFinish: (coins: number, xp: number, combo?: number) => void;
}

export default function MeteorQuizGame({ level, onExit, onFinish }: MeteorQuizGameProps) {
  const seed = useGameSeed();
  const questions = useMemo(() => {
    const targets = shuffle(wordsFor(level), seed).slice(0, 8);
    return targets.map((target, index) => {
      const distractors = shuffle(wordsFor(level).filter(w => w.id !== target.id), seed + index + 1)
        .sort((a,b)=> Number(b.category === target.category) - Number(a.category === target.category)).slice(0,3);
      return { target, options: shuffle([target, ...distractors], seed + index + 20) };
    });
  }, [level, seed]);

  const [step, setStep] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [best, setBest] = useState(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const q = questions[step];

  const handlePick = (opt: HanziWord) => {
    if (pickedId || done) return;
    setPickedId(opt.id);

    if (opt.id === q.target.id) {
      playSuccessSound();
      speakChinese(q.target.hanzi);
      const nc = combo + 1;
      setCombo(nc);
      setBest(Math.max(best,nc));
      setScore((s) => s + 15 + nc * 2);
    } else {
      playErrorSound();
      setCombo(0);
      setHearts((h) => Math.max(0, h - 1));
    }

    setTimeout(() => {
      setPickedId(null);
      if (hearts <= (opt.id === q.target.id ? 0 : 1) || step + 1 >= questions.length) {
        setDone(true);
        if (hearts > 1 || opt.id === q.target.id) confetti({ disableForReducedMotion: true, particleCount: 55, spread: 70, origin: { y: 0.6 } });
      } else {
        setStep((s) => s + 1);
      }
    }, 1650);
  };

  const coins = Math.round(score * 0.65);
  const xp = Math.round(score * 0.5);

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

          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="text-stone-400">
              Câu {Math.min(step + 1, questions.length)}/{questions.length}
            </span>
            {combo > 1 && (
              <span className="inline-flex items-center gap-1 text-orange-400">
                <Flame className="w-3.5 h-3.5" /> x{combo}
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              {Array.from({ length: 3 }).map((_, i) => (
                <Heart
                  key={i}
                  className={`w-4 h-4 ${i < hearts ? "fill-rose-500 text-rose-500" : "text-stone-700"}`}
                />
              ))}
            </span>
          </div>
        </div>

        {!done ? (
          <div className="space-y-6 max-w-xl mx-auto">
            <div className="text-center p-6 rounded-2xl bg-gradient-to-b from-amber-500/15 to-transparent border border-amber-400/30 space-y-2">
              <p className="text-xs uppercase tracking-widest text-amber-300 font-bold">
                Chọn nghĩa đúng
              </p>
              <div className="flex items-center justify-center gap-3">
                <p className="font-hanzi text-5xl font-black text-white">{q.target.hanzi}</p>
                <button
                  aria-label="Nghe phát âm" onClick={() => speakChinese(q.target.hanzi)}
                  className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
              <p role="status" className="text-xs text-stone-400">{pickedId ? (pickedId === q.target.id ? "Đúng! " : "Đáp án đúng · ")+q.target.pinyin+" · "+q.target.meaning : "Chọn một trong bốn đáp án."}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {q.options.map((opt) => {
                const isSelected = pickedId === opt.id;
                const isCorrect = opt.id === q.target.id;
                let cls = "bg-white/[0.04] hover:bg-white/[0.09] border-white/10 text-white";
                if (pickedId) {
                  if (isCorrect) cls = "bg-emerald-500/25 border-emerald-400 text-emerald-200";
                  else if (isSelected) cls = "bg-rose-500/25 border-rose-400 text-rose-200";
                }
                return (
                  <button
                    key={opt.id}
                    disabled={!!pickedId}
                    onClick={() => handlePick(opt)}
                    className={`p-4 rounded-2xl border text-left transition ${cls}`}
                  >
                    <p className="font-bold text-sm">{opt.meaning}</p>
                    <p className="text-xs font-mono mt-0.5">{opt.pinyin}</p>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="py-10 text-center space-y-4">
            <Orbit className="mx-auto text-amber-300" size={44} />
            <h3 className="text-2xl font-extrabold text-white">{hearts ? "Hoàn thành lượt chơi!" : "Đã hết tim"}</h3>
            <p className="text-sm text-stone-300">
              Điểm số: <strong className="text-amber-300">{score}</strong> • Nhận{" "}
              <strong className="text-amber-300">+{coins} Xu</strong> &{" "}
              <strong className="text-emerald-300">+{xp} XP</strong>
            </p>
            <button
              onClick={() => {
                playCoinSound();
                onFinish(coins, xp, best);
              }}
              className="px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-sm inline-flex items-center gap-2"
            >
              <Coins className="w-4 h-4" /> Nhận Xu & Quay Lại
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
