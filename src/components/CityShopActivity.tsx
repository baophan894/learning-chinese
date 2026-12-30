"use client";

import { HANZI_VOCAB, CITY_LESSONS } from "@/data/hanziData";
import { shuffled, useGameSeed } from "@/lib/shuffle";
import { useState } from "react";
import { Check, ChevronRight, Volume2 } from "lucide-react";
import { type UserProfile } from "@/lib/store";
import { speakChinese, playSuccessSound, playErrorSound } from "@/lib/sound";
import { Shopkeeper, ShopName } from "./StreetVenue";
import "./workshops.css";

type SpecialShop = keyof typeof CITY_LESSONS;
const vocabulary = new Map(HANZI_VOCAB.map(word => [word.id,word]));

export default function CityShopActivity({ shopId, user, onUpdateUser }: {
  shopId: SpecialShop; user: UserProfile; onUpdateUser: (fn: (p: UserProfile) => UserProfile) => void;
}) {
  const seed = useGameSeed();
  const [index, setIndex] = useState(0);
  const [quiz, setQuiz] = useState(false);
  const [awarded, setAwarded] = useState(false);
  const [result, setResult] = useState<"right" | "wrong" | null>(null);
  const words = CITY_LESSONS[shopId].map(id => vocabulary.get(id)!);
  const word = words[index];
  const key = `city:${shopId}:${index}`;
  const learned = (user.cityWords ?? []).includes(key);
  const choose = (i: number) => {
    if (result === "right") return;
    if (i !== index) { setResult("wrong"); playErrorSound(); return; }
    setAwarded(!learned); setResult("right"); playSuccessSound();
    const id = word.id;
    onUpdateUser(p => ({
      ...p, masteredWords: [...new Set([...p.masteredWords,id])],
      dailyWords: [...new Set([...(p.dailyWords ?? []),id])],
      ...((p.cityWords ?? []).includes(key) ? {} : {
        cityWords: [...(p.cityWords ?? []), key], coins: p.coins+15, xp: p.xp+18,
        stats: { ...p.stats, coinsEarned: p.stats.coinsEarned+15 },
      }),
    }));
  };
  function show(next:number) {
    setIndex(next);
    setQuiz(false);
    setResult(null);
  }
  return <section className={`venue workshop ${shopId}`}>
    <ShopName venue={shopId}/>
    <Shopkeeper venue={shopId}/>
    <div className="wares" role="group" aria-label="Chọn đồ vật để học">
      {words.map((w,i) => {
        const known = user.cityWords?.includes(`city:${shopId}:${i}`);
        return <button key={w.id} aria-pressed={index===i} onClick={() => {
          show(i);
          speakChinese(w.hanzi);
        }}>
          <span className="ware-art" style={{backgroundImage:`url(/art/wares/${w.id}.webp)`}}/>
          <span className="ware-tag" lang="zh-CN">
            {known && <Check size={16} aria-label="Đã học"/>}{w.hanzi}
          </span>
        </button>;
      })}
    </div>
    <div className="lesson" aria-live="polite">
      <div className="lesson-progress">Từ {index+1}/{words.length}{learned && " · Đã học"}</div>
      <div className="lesson-sound">
        <h2 lang="zh-CN">{word.hanzi}</h2>
        <button aria-label="Nghe" title="Nghe phát âm" onClick={() => speakChinese(word.hanzi)}><Volume2/></button>
      </div>
      {!quiz ? <>
        <p>{word.pinyin} · {word.meaning}</p>
        <button className="game-button" onClick={() => setQuiz(true)}>Thử trả lời</button>
      </> : result==="right" ? <>
        <p>{word.pinyin} · {word.meaning}</p>
        <p role="status" className="answer-right">{awarded ? "Chính xác! +¥15 · +18 XP" : "Chính xác! Từ đã học."}</p>
      </> : <>
        <p role="status" className={result==="wrong" ? "answer-wrong" : ""}>
          {result==="wrong" ? "Chưa đúng, thử lại nhé." : "Chọn nghĩa tiếng Việt"}
        </p>
        <div className="quiz-choices">
          {shuffled([0,1,2],seed + index*1999).map(i =>
            <button key={i} className="game-button secondary" onClick={() => choose(i)}>{words[i].meaning}</button>)}
        </div>
      </>}
      <button className={result==="right" ? "game-button" : "next-word"} onClick={() => show((index+1)%words.length)}>
        {index+1===words.length ? "Ôn lại từ đầu" : "Từ tiếp theo"} <ChevronRight size={17}/>
      </button>
    </div>
  </section>;
}
