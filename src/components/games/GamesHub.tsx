"use client";

import React, { useState } from "react";
import { Gamepad2, Keyboard, Zap, Grid3X3, Flame, GitCommitHorizontal } from "lucide-react";
import { UserProfile } from "@/lib/store";
import { playClickSound } from "@/lib/sound";
import HanziRainGame from "./HanziRainGame";
import SpeedMatchGame from "./SpeedMatchGame";
import WordlePinyinGame from "./WordlePinyinGame";
import MeteorQuizGame from "./MeteorQuizGame";
import SentenceBridgeGame from "./SentenceBridgeGame";

type ActiveGame = null | "rain" | "match" | "wordle" | "meteor" | "bridge";

interface GamesHubProps {
  user: UserProfile;
  onUpdateUser: (updater: (prev: UserProfile) => UserProfile) => void;
}

const GAMES_LIST = [
  {
    id: "rain" as const,
    title: "Mưa Chữ Hán (Gõ Pinyin)",
    hanzi: "汉字雨",
    desc: "Chữ Hán rơi từ trên xuống — gõ nhanh Pinyin để bắn hạ trước khi chạm đất!",
    reward: "20 - 120 Xu",
    icon: Keyboard,
    badge: "Phản xạ gõ phím",
    accent: "from-amber-500/20 to-orange-600/10",
  },
  {
    id: "match" as const,
    title: "Nối Cặp Siêu Tốc",
    hanzi: "极速配对",
    desc: "Chạm ghép nhanh Chữ Hán với nghĩa tiếng Việt tương ứng để dọn sạch bảng.",
    reward: "30 - 95 Xu",
    icon: Zap,
    badge: "Quizlet / Baolingo",
    accent: "from-emerald-500/20 to-teal-600/10",
  },
  {
    id: "wordle" as const,
    title: "Đoán Pinyin 6 Lượt",
    hanzi: "猜拼音",
    desc: "Nhìn mặt chữ Hán và nghĩa, đánh vần chuẩn Pinyin trong 6 lượt đoán!",
    reward: "20 - 75 Xu",
    icon: Grid3X3,
    badge: "Wordle Hán tự",
    accent: "from-purple-500/20 to-indigo-600/10",
  },
  {
    id: "meteor" as const,
    title: "Thiên Thạch Trắc Nghiệm",
    hanzi: "陨石测验",
    desc: "Chọn nghĩa đúng thật nhanh để phá hủy thiên thạch bảo vệ quán ăn!",
    reward: "25 - 110 Xu",
    icon: Flame,
    badge: "Duolingo Speed",
    accent: "from-rose-500/20 to-red-600/10",
  },
  {
    id: "bridge" as const,
    title: "Xây Cầu Ghép Câu",
    hanzi: "造桥组句",
    desc: "Sắp xếp các thẻ chữ Hán theo đúng ngữ pháp giao tiếp để bắc cầu qua sông.",
    reward: "+85 Xu",
    icon: GitCommitHorizontal,
    badge: "Ngữ pháp thực chiến",
    accent: "from-sky-500/20 to-cyan-600/10",
  },
];

export default function GamesHub({ onUpdateUser }: GamesHubProps) {
  const [active, setActive] = useState<ActiveGame>(null);

  const handleGameFinish = (coins: number, xp: number) => {
    onUpdateUser((prev) => ({
      ...prev,
      coins: prev.coins + coins,
      xp: prev.xp + xp,
      reputation: prev.reputation + 10,
      stats: {
        ...prev.stats,
        gamesPlayed: prev.stats.gamesPlayed + 1,
        coinsEarned: prev.stats.coinsEarned + coins,
      },
    }));
    setActive(null);
  };

  if (active === "rain") {
    return <HanziRainGame onExit={() => setActive(null)} onFinish={handleGameFinish} />;
  }
  if (active === "match") {
    return <SpeedMatchGame onExit={() => setActive(null)} onFinish={handleGameFinish} />;
  }
  if (active === "wordle") {
    return <WordlePinyinGame onExit={() => setActive(null)} onFinish={handleGameFinish} />;
  }
  if (active === "meteor") {
    return <MeteorQuizGame onExit={() => setActive(null)} onFinish={handleGameFinish} />;
  }
  if (active === "bridge") {
    return <SentenceBridgeGame onExit={() => setActive(null)} onFinish={handleGameFinish} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#4A2E22] flex items-center gap-2">
            <Gamepad2 className="w-5 h-5 text-[#00875F]" />
            Khu Trò Chơi Luyện Nhớ Chữ Hán
          </h2>
          <p className="text-xs text-[#6B4A3A] mt-0.5">
            Chơi minigame để ghi nhớ mặt chữ Hán, Pinyin và kiếm thêm Xu nâng cấp quán!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {GAMES_LIST.map((g) => {
          const Icon = g.icon;
          return (
            <div key={g.id} className="bezel-outer group">
              <div
                className={`bezel-inner p-6 h-full flex flex-col justify-between space-y-5 bg-gradient-to-br ${g.accent}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-white/[0.08] border border-white/10 flex items-center justify-center text-amber-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-black/40 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-stone-300">
                      {g.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-white">{g.title}</h3>
                    <p className="font-hanzi text-xs text-amber-300 mt-0.5">{g.hanzi}</p>
                  </div>

                  <p className="text-xs text-stone-300 leading-relaxed">{g.desc}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <span className="text-xs font-bold text-amber-300">🪙 {g.reward}</span>
                  <button
                    onClick={() => {
                      playClickSound();
                      setActive(g.id);
                    }}
                    className="px-4 py-2 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-xs transition active:scale-95"
                  >
                    Chơi Ngay →
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
