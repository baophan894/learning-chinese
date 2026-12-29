"use client";

import { HANZI_VOCAB } from "@/data/hanziData";
import { shuffled, useGameSeed } from "@/lib/shuffle";
import { useState } from "react";
import { Volume2 } from "lucide-react";
import { CITY_SHOPS } from "@/lib/city-map";
import { type UserProfile } from "@/lib/store";
import { speakChinese, playSuccessSound, playErrorSound } from "@/lib/sound";
import { Storefront } from "./assets/StreetIllustrations";

const LESSONS = {
  bakery: ["baozi","mianbao","dangao"],
  noodles: ["mian","niurou","tang"],
  tailor: ["yifu","qunzi","maozi"],
  lanterns: ["denglong","hongse","guang"],
};
type SpecialShop = keyof typeof LESSONS;
const vocabulary = new Map(HANZI_VOCAB.map(word => [word.id,word]));

export default function CityShopActivity({ shopId, user, onUpdateUser }: {
  shopId: SpecialShop; user: UserProfile; onUpdateUser: (fn: (p: UserProfile) => UserProfile) => void;
}) {
  const seed = useGameSeed();
  const [index, setIndex] = useState(0);
  const [quiz, setQuiz] = useState(false);
  const [awarded, setAwarded] = useState(false);
  const [result, setResult] = useState<"right" | "wrong" | null>(null);
  const words = LESSONS[shopId].map(id => vocabulary.get(id)!);
  const word = words[index];
  const shop = CITY_SHOPS.find(s => s.id === shopId)!;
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
  return <div className="special-shop-page">
    <section className="special-shop-card">
      <div className="special-shop-heading">
        <span className="font-brush">{shop.cn}</span><h1>{shop.title}</h1>
      </div>
      <div className="special-shop-body">
        <div className="special-shop-art">
          <Storefront shop={shop}/>
        </div>
        <div>
          <p className="lesson-count">Từ {index+1}/{words.length}</p>
          {!quiz ? <>
            <h2 className="font-hanzi special-word">{word.hanzi}</h2>
            <p>{word.pinyin} · {word.meaning}</p>
            <div className="dialog-actions">
              <button className="game-button secondary" onClick={() => speakChinese(word.hanzi)}><Volume2 size={17} /> Nghe</button>
              <button className="game-button" onClick={() => { setQuiz(true); setResult(null); }}>Thử trả lời</button>
            </div>
          </> : <>
            <h2 className="font-hanzi special-word">{word.hanzi}</h2>
            <p>Chọn nghĩa tiếng Việt</p>
            <div className="quiz-choices">{shuffled([0,1,2],seed + index*1999).map(i => <button key={i} disabled={result === "right"} className="game-button secondary" onClick={() => choose(i)}>{words[i].meaning}</button>)}</div>
            {result && <p role="status" className={result === "right" ? "answer-right" : "answer-wrong"}>
              {result === "right" ? !awarded ? "Chính xác! Từ đã học." : "Chính xác! +¥15 · +18 XP" : "Chưa đúng, thử lại nhé."}</p>}
          </>}
          <button className="text-link next-word" onClick={() => { setIndex((index+1)%words.length); setQuiz(false); setResult(null); }}>{index + 1 === words.length ? "Ôn lại từ đầu" : "Từ tiếp theo →"}</button>
        </div>
      </div>

    </section>
  </div>;
}
