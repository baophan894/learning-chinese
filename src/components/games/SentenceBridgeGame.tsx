"use client";

import React, { useMemo, useState } from "react";
import confetti from "canvas-confetti";
import { ArrowLeft, Languages, Coins, RotateCcw, CheckCircle2, Volume2 } from "lucide-react";
import { shuffled, useGameSeed } from "@/lib/shuffle";
import { type Level, SENTENCE_PUZZLES } from "@/data/hanziData";
import { playClickSound, playCoinSound, playErrorSound, playSuccessSound, speakChinese } from "@/lib/sound";

interface SentenceBridgeGameProps {
  level: Level;
  onExit: () => void;
  onFinish: (coins: number, xp: number, combo?: number) => void;
}

export default function SentenceBridgeGame({ level, onExit, onFinish }: SentenceBridgeGameProps) {
  const seed = useGameSeed();
  const puzzles = useMemo(() => shuffled(SENTENCE_PUZZLES.filter(s => level === "all" || s.hsk === level), seed).slice(0, 4), [level, seed]);
  const [idx, setIdx] = useState(0);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [status, setStatus] = useState<"playing" | "correct" | "wrong" | "finished">("playing");

  const current = puzzles[idx];
  const scrambled = useMemo(() => {
    const tokens = shuffled(current.hanziTokens.map((text, origIdx) => ({ text, origIdx })), seed + idx + 1);
    if (tokens.every((item,i) => i === item.origIdx)) tokens.reverse();
    return tokens;
  }, [current, seed, idx]);

  const builtSentence = selectedIndices.map((i) => scrambled[i].text);

  const toggleToken = (sIdx: number) => {
    if (status !== "playing") return;
    playClickSound();
    if (selectedIndices.includes(sIdx)) {
      setSelectedIndices((prev) => prev.filter((x) => x !== sIdx));
    } else {
      setSelectedIndices((prev) => [...prev, sIdx]);
    }
  };

  const checkBridge = () => {
    const attempt = builtSentence.join("");
    const target = current.hanziTokens.join("");
    if (attempt === target) {
      playSuccessSound();
      speakChinese(target);
      setStatus("correct");
      setTimeout(() => {
        if (idx + 1 >= puzzles.length) {
          confetti({ disableForReducedMotion: true, particleCount: 65, spread: 75, origin: { y: 0.6 } });
          setStatus("finished");
        } else {
          setIdx((i) => i + 1);
          setSelectedIndices([]);
          setStatus("playing");
        }
      }, 1300);
    } else {
      playErrorSound();
      setStatus("wrong");
      setTimeout(() => setStatus("playing"), 800);
    }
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
          <span className="text-xs font-bold text-amber-300">
            Câu {idx + 1} / {puzzles.length}
          </span>
        </div>

        {status !== "finished" ? (
          <div className="max-w-xl mx-auto space-y-6">
            <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2 text-center">
              <p className="text-lg font-extrabold text-white">&ldquo;{current.meaning}&rdquo;</p>
              <p className="text-xs text-stone-400">{status === "correct" ? current.pinyin : status === "wrong" ? "Chưa đúng, hãy đổi thứ tự các thẻ." : current.context}</p>
            </div>

            {/* Bridge Planks Slot */}
            <div
              className={`min-h-[76px] p-4 rounded-2xl border-2 border-dashed flex flex-wrap items-center justify-center gap-2 transition ${
                status === "correct"
                  ? "border-emerald-400 bg-emerald-500/15"
                  : status === "wrong"
                  ? "border-rose-400 bg-rose-500/15 animate-shake"
                  : "border-amber-400/35 bg-black/30"
              }`}
            >
              {builtSentence.length === 0 ? (
                <span className="text-xs text-stone-500">
                  Chạm các thẻ để ghép câu. Chạm lại để gỡ từ.
                </span>
              ) : (
                selectedIndices.map((sIdx) => (
                  <button
                    key={sIdx}
                    onClick={() => toggleToken(sIdx)}
                    className="px-3.5 py-2 rounded-xl bg-amber-400 text-stone-950 font-hanzi text-lg font-extrabold shadow-sm hover:brightness-105"
                  >
                    {scrambled[sIdx].text}
                  </button>
                ))
              )}
            </div>

            {/* Available Tiles */}
            <div className="flex flex-wrap justify-center gap-2.5">
              {scrambled.map((item, sIdx) => {
                const used = selectedIndices.includes(sIdx);
                return (
                  <button
                    key={sIdx}
                    disabled={used}
                    onClick={() => toggleToken(sIdx)}
                    className={`px-4 py-2.5 rounded-xl border font-hanzi text-lg font-bold transition ${
                      used
                        ? "opacity-25 bg-white/[0.02] border-white/5 text-stone-500"
                        : "bg-white/[0.06] hover:bg-white/[0.12] border-white/15 text-white"
                    }`}
                  >
                    {item.text}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button
                disabled={status !== "playing"} onClick={() => setSelectedIndices([])}
                className="px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-bold text-stone-300 inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Xếp lại
              </button>
              <button
                disabled={status !== "playing" || selectedIndices.length !== current.hanziTokens.length}
                onClick={checkBridge}
                className="px-3 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 disabled:opacity-40 text-stone-950 text-xs font-extrabold inline-flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Kiểm tra
              </button>
              <button
                aria-label="Nghe phát âm" onClick={() => speakChinese(current.hanziTokens.join(""))}
                className="p-2.5 rounded-xl bg-amber-500/15 text-amber-300"
                title="Nghe gợi ý"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="py-10 text-center space-y-4">
            <Languages className="mx-auto text-amber-300" size={44} />
            <h3 className="text-2xl font-extrabold text-white">Ghép câu thành công!</h3>
            <p className="text-sm text-stone-300">
              Bạn đã ghép chuẩn {puzzles.length} câu giao tiếp Phố Tàu! Nhận{" "}
              <strong className="text-amber-300">+85 Xu</strong> &{" "}
              <strong className="text-emerald-300">+50 XP</strong>
            </p>
            <button
              onClick={() => {
                playCoinSound();
                onFinish(85, 50);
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
