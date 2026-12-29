"use client";

import React from "react";
import confetti from "canvas-confetti";
import { Flame, Gift, Trophy, Coins, Gem, CheckCircle2, Crown, Soup, Store, CookingPot } from "lucide-react";
import { DAILY_QUESTS, DailyQuest } from "@/data/shopData";
import { UserProfile } from "@/lib/store";
import { playCoinSound, playSuccessSound } from "@/lib/sound";

interface QuestsAndBadgesProps {
  user: UserProfile;
  onUpdateUser: (updater: (prev: UserProfile) => UserProfile) => void;
}

export default function QuestsAndBadges({ user, onUpdateUser }: QuestsAndBadgesProps) {
  const getMetricValue = (metric: DailyQuest["metric"]) => {
    switch (metric) {
      case "customersServed":
        return user.stats.customersServed - (user.dailyStart?.customersServed ?? 0);
      case "gamesPlayed":
        return user.stats.gamesPlayed - (user.dailyStart?.gamesPlayed ?? 0);
      case "wordsMastered":
        return user.dailyWords?.length ?? 0;
      case "coinsEarned":
        return Math.max(0,user.stats.coinsEarned - (user.dailyStart?.coinsEarned ?? 0));
    }
  };

  const claimQuest = (q: DailyQuest) => {
    if (user.claimedQuests.includes(q.id)) return;
    if (getMetricValue(q.metric) < q.target) return;

    playSuccessSound();
    setTimeout(() => playCoinSound(), 120);
    confetti({ disableForReducedMotion: true, particleCount: 60, spread: 75, origin: { y: 0.6 } });

    onUpdateUser((prev) => ({
      ...prev,
      coins: prev.coins + q.rewardCoins,
      gems: prev.gems + q.rewardGems,
      claimedQuests: [...prev.claimedQuests, q.id],
    }));
  };

  const rivals = [
    { name: "Tửu Lầu Kim Long", owner: "Sư Phụ Trần", xp: 1420, Badge: Crown },
    { name: "Tiệm Dimsum Ngọc Bích", owner: "Tiểu Mai", xp: 890, Badge: Soup },
    { name: user.shopName, owner: `${user.displayName} (Bạn)`, xp: user.xp, Badge: Store, isMe: true },
    { name: "Xe Bánh Bao Phố Cổ", owner: "A Bảo", xp: 120, Badge: CookingPot },
  ].sort((a, b) => b.xp - a.xp);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Daily Quests & Streak */}
      <div className="lg:col-span-7 space-y-6">
        <div className="bezel-outer">
          <div className="bezel-inner p-6 flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-orange-500/15 via-amber-500/10 to-transparent">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-orange-500/20 border border-orange-400/40 flex items-center justify-center text-3xl">
                <Flame size={30} color="#b33219" fill="#ffa92e" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-white">
                  {user.streak} ngày liên tiếp
                </h3>
                <p className="text-xs text-stone-400">
                  Vào phố mỗi ngày để giữ chuỗi ngày chơi.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-black/40 border border-white/10">
              <Flame className="w-4 h-4 text-orange-400" />
              <span className="text-xs font-bold text-amber-200">
                Chuỗi đúng dài nhất: x{user.stats.bestCombo}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-extrabold text-[#4A2E22] flex items-center gap-2">
            <Gift className="w-5 h-5 text-[#D83232]" />
            Nhiệm Vụ Hàng Ngày
          </h3>

          {DAILY_QUESTS.map((q) => {
            const val = getMetricValue(q.metric);
            const pct = Math.min(100, Math.round((val / q.target) * 100));
            const done = val >= q.target;
            const claimed = user.claimedQuests.includes(q.id);

            return (
              <div key={q.id} className="bezel-outer">
                <div className="bezel-inner p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-white text-sm">{q.title}</h4>
                      <span className="text-xs font-mono text-amber-300">
                        {Math.min(val, q.target)} / {q.target}
                      </span>
                    </div>
                    <p className="text-xs text-stone-400">{q.description}</p>
                    <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span className="inline-flex items-center gap-1 text-amber-300">
                        <Coins className="w-3.5 h-3.5" /> +{q.rewardCoins}
                      </span>
                      <span className="inline-flex items-center gap-1 text-sky-300">
                        <Gem className="w-3.5 h-3.5" /> +{q.rewardGems}
                      </span>
                    </div>

                    {claimed ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-300 text-xs font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Đã Nhận
                      </span>
                    ) : (
                      <button
                        disabled={!done}
                        onClick={() => claimQuest(q)}
                        className={`px-4 py-1.5 rounded-xl text-xs font-bold transition ${
                          done
                            ? "bg-amber-400 hover:bg-amber-300 text-stone-950 animate-pulse"
                            : "bg-white/[0.05] text-stone-500 cursor-not-allowed"
                        }`}
                      >
                        {done ? "Nhận Thưởng!" : "Chưa xong"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Chinatown Leaderboard */}
      <div className="lg:col-span-5">
        <div className="bezel-outer">
          <div className="bezel-inner p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                Bảng Xếp Hạng Phố Tàu
              </h3>
              <span className="text-[11px] font-semibold text-stone-400">Đối thủ mô phỏng</span>
            </div>

            <div className="space-y-3">
              {rivals.map((r, i) => (
                <div
                  key={r.isMe ? "player" : r.owner}
                  className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
                    r.isMe
                      ? "bg-amber-500/15 border-amber-400/50"
                      : "bg-white/[0.03] border-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold ${
                        i === 0
                          ? "bg-amber-400 text-stone-950"
                          : i === 1
                          ? "bg-stone-300 text-stone-950"
                          : i === 2
                          ? "bg-orange-400 text-stone-950"
                          : "bg-white/10 text-stone-400"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <r.Badge size={24} className="text-amber-300" />
                    <div>
                      <p className="font-bold text-sm text-white">{r.name}</p>
                      <p className="text-[11px] text-stone-400">{r.owner}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-bold text-sm text-amber-300">{r.xp} XP</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
