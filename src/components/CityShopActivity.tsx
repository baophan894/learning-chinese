"use client";

import { useState } from "react";
import { ArrowLeft, Volume2 } from "lucide-react";
import { CITY_SHOPS } from "@/lib/city-map";
import { type UserProfile } from "@/lib/store";
import { speakChinese, playSuccessSound, playErrorSound } from "@/lib/sound";
import { ShopObject } from "./assets/StreetIllustrations";

const LESSONS = {
  bakery: [
    ["包子","bāozi","Bánh bao"], ["面包","miànbāo","Bánh mì"], ["蛋糕","dàngāo","Bánh kem"],
  ],
  noodles: [
    ["面条","miàntiáo","Mì sợi"], ["牛肉","niúròu","Thịt bò"], ["汤","tāng","Canh"],
  ],
  tailor: [
    ["衣服","yīfu","Quần áo"], ["裙子","qúnzi","Váy"], ["帽子","màozi","Mũ"],
  ],
  lanterns: [
    ["灯笼","dēnglong","Đèn lồng"], ["红色","hóngsè","Màu đỏ"], ["光","guāng","Ánh sáng"],
  ],
} as const;
type SpecialShop = keyof typeof LESSONS;
export function isSpecialShop(id: string): id is SpecialShop { return Object.hasOwn(LESSONS, id); }

export default function CityShopActivity({ shopId, user, onUpdateUser, onExit }: {
  shopId: SpecialShop; user: UserProfile; onUpdateUser: (fn: (p: UserProfile) => UserProfile) => void; onExit: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [quiz, setQuiz] = useState(false);
  const [awarded, setAwarded] = useState(false);
  const [result, setResult] = useState<"right" | "wrong" | null>(null);
  const words = LESSONS[shopId];
  const word = words[index];
  const shop = CITY_SHOPS.find(s => s.id === shopId)!;
  const key = `city:${shopId}:${index}`;
  const learned = (user.cityWords ?? []).includes(key);
  const choose = (i: number) => {
    if (result === "right") return;
    if (i !== index) { setResult("wrong"); playErrorSound(); return; }
    setAwarded(!learned); setResult("right"); playSuccessSound();
    onUpdateUser(p => (p.cityWords ?? []).includes(key) ? p : ({
      ...p, cityWords: [...(p.cityWords ?? []), key], coins: p.coins+15, xp: p.xp+18,
      stats: { ...p.stats, coinsEarned: p.stats.coinsEarned+15 },
    }));
  };
  return <main className="special-shop-page">
    <section className="special-shop-card">
      <div className="special-shop-heading" style={{ background: shop.color }}>
        <span className="font-brush">{shop.cn}</span><h1>{shop.title}</h1>
      </div>
      <div className="special-shop-body">
        <div className="special-shop-art">
          <svg viewBox="-60 -60 120 120" aria-hidden="true"><ShopObject kind={shop.kind} x={0} y={0} scale={1.9} /></svg>
        </div>
        <div>
          <p className="eyebrow">HỌC CÙNG CHỦ TIỆM · {index+1}/{words.length}</p>
          {!quiz ? <>
            <h2 className="font-hanzi special-word">{word[0]}</h2>
            <p>{word[1]} · {word[2]}</p>
            <div className="dialog-actions">
              <button className="game-button secondary" onClick={() => speakChinese(word[0])}><Volume2 size={17} /> Nghe</button>
              <button className="game-button" onClick={() => { setQuiz(true); setResult(null); }}>Thử trả lời</button>
            </div>
          </> : <>
            <h2 className="font-hanzi special-word">{word[0]}</h2>
            <p>Chọn nghĩa tiếng Việt</p>
            <div className="quiz-choices">{[1,2,0].map(i => (i+index)%3).map(i => <button key={i} className="game-button secondary" onClick={() => choose(i)}>{words[i][2]}</button>)}</div>
            {result && <p className={result === "right" ? "answer-right" : "answer-wrong"}>
              {result === "right" ? !awarded ? "Chính xác! Từ đã học." : "Chính xác! +¥15 · +18 XP" : "Chưa đúng, thử lại nhé."}</p>}
          </>}
          <button className="text-link next-word" onClick={() => { setIndex((index+1)%words.length); setQuiz(false); setResult(null); }}>Từ tiếp theo →</button>
        </div>
      </div>
      <button className="game-button secondary shop-exit" onClick={onExit}><ArrowLeft size={16} /> Ra phố</button>
    </section>
  </main>;
}
