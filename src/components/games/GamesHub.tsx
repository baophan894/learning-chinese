"use client";

import { Shopkeeper, ShopName } from "../StreetVenue";
import "../study.css";
import { LevelPicker } from "../LevelPicker";
import { useState } from "react";
import { ChevronRight, Keyboard, Zap, Grid3X3, Flame, Languages } from "lucide-react";
import type { UserProfile } from "@/lib/store";
import { type Level, wordsFor, SENTENCE_PUZZLES } from "@/data/hanziData";
import { playClickSound } from "@/lib/sound";
import HanziRainGame from "./HanziRainGame";
import SpeedMatchGame from "./SpeedMatchGame";
import WordlePinyinGame from "./WordlePinyinGame";
import MeteorQuizGame from "./MeteorQuizGame";
import SentenceBridgeGame from "./SentenceBridgeGame";

const games = [
  { name: "Chọn nghĩa", desc: "Đọc chữ Hán và chọn nghĩa tiếng Việt trong 8 câu.", icon: Flame, play: MeteorQuizGame },
  { name: "Nối cặp", desc: "Ghép 6 từ với nghĩa tương ứng.", icon: Zap, play: SpeedMatchGame },
  { name: "Ghép câu", desc: "Sắp xếp từ thành 4 câu hoàn chỉnh.", icon: Languages, play: SentenceBridgeGame },
  { name: "Đoán pinyin", desc: "Tìm cách viết đúng trong 6 lượt.", icon: Grid3X3, play: WordlePinyinGame },
  { name: "Mưa chữ Hán", desc: "Gõ pinyin trước khi chữ chạm đất.", icon: Keyboard, play: HanziRainGame },
];

export default function GamesHub({ onUpdateUser }: {
  onUpdateUser: (fn: (prev: UserProfile) => UserProfile) => void;
}) {
  const [active, setActive] = useState<number | null>(null);
  const [level,setLevel] = useState<Level>(1);
  const [reward,setReward] = useState("");
  const selectGame = (game: number | null) => {
    document.querySelector(".room")?.scrollTo(0,0);
    setActive(game);
  };
  const finish = (coins: number, xp: number, combo = 0) => {
    onUpdateUser(prev => ({
      ...prev, coins: prev.coins + coins, xp: prev.xp + xp, reputation: prev.reputation + (coins ? 10 : 0),
      stats: { ...prev.stats, gamesPlayed: prev.stats.gamesPlayed + 1, coinsEarned: prev.stats.coinsEarned + coins,
        bestCombo: Math.max(prev.stats.bestCombo, combo) },
    }));
    setReward(coins ? `+¥${coins} · +${xp} XP · +10 uy tín` : "Thử lại để kiếm xu nhé!");
    selectGame(null);
  };
  if (active !== null) {
    const Game = games[active].play;
    return <Game level={level} onExit={() => selectGame(null)} onFinish={finish}/>;
  }
  return <div className="venue tea-room">
    <ShopName venue="tea_games"/>
    <div className="tea-host">
      <Shopkeeper venue="tea_games"/>
      <div className="tea-levels">
        <LevelPicker level={level} onChange={setLevel}/>
        <p>{wordsFor(level).length} từ · {SENTENCE_PUZZLES.filter(s => level === "all" || s.hsk === level).length} câu · {level === "all" ? "Gồm cả từ vựng trong phố" : "Theo HSK 3.0"}</p>
        {reward && <p role="status" className="answer-right">{reward}</p>}
      </div>
    </div>
    <div className="game-list">{games.map(({name,desc,icon:Icon},i) =>
      <button key={name} onClick={() => {playClickSound(); setReward(""); selectGame(i);}}>
        <Icon/><span><strong>{name}</strong>{desc}</span><ChevronRight/>
      </button>)}</div>
  </div>;
}
