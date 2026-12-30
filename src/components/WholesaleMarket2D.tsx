"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Volume2 } from "lucide-react";
import { SHOP_SHELF_ITEMS as items, type ShelfItem } from "@/data/shelf";
import { DishArt2D } from "./assets/DishArt2D";
import type { UserProfile } from "@/lib/store";
import { shuffled, textSeed, useGameSeed } from "@/lib/shuffle";
import { playCoinSound, playErrorSound, speakChinese } from "@/lib/sound";

import { Shopkeeper, ShopName } from "./StreetVenue";
import "./bazaar.css";

const produce = ["pingguo", "xigua", "chengzi", "xiangjiao"];
const marketGoods = [...items].sort((a,b) => Number(produce.includes(b.id))-Number(produce.includes(a.id)));

export default function WholesaleMarket2D({user,onUpdateUser,onExit}:{
  user: UserProfile;
  onUpdateUser: (fn:(p:UserProfile)=>UserProfile)=>void;
  onExit:()=>void;
}) {
  const seed = useGameSeed();

  const stocked = user.stockedIds ?? [];
  const [selected,setSelected] = useState(()=>items.find(i=>!stocked.includes(i.id)) ?? items[0]);
  const [step,setStep] = useState<"learn"|"quiz"|"done">("learn");
  const [feedback,setFeedback] = useState("");
  const options = useMemo(()=>{
    const n = textSeed(selected.id)+seed;
    const others = shuffled(items.filter(i=>i!==selected),n).slice(0,3);
    return shuffled([selected,...others],n+7);
  },[selected,seed]);
  function select(item:ShelfItem) {
    setSelected(item); setStep("learn"); setFeedback("");
    speakChinese(item.hanzi);
  }
  function choose(opt:ShelfItem) {
    if (opt !== selected) {
      playErrorSound(); setFeedback(`${opt.hanzi} là ${opt.meaning.toLowerCase()}. Hãy thử lại!`); return;
    }
    const id = opt.id;
    playCoinSound(); setStep("done");
    setFeedback(stocked.includes(id) ? "Đã bổ sung hàng vào kệ." : "Lần đầu nhập món này! +¥15 · +18 XP");
    onUpdateUser(p=>{
      const first = !p.stockedIds?.includes(id);
      const coins = first ? 15 : 0;
      return {
        ...p, coins: p.coins+coins, xp:p.xp+(first ? 18 : 0),
        stock: {...p.stock,[id]:3}, stockedIds: first ? [...(p.stockedIds ?? []),id] : p.stockedIds,
        masteredWords: [...new Set([...p.masteredWords,id])],
        dailyWords: [...new Set([...(p.dailyWords ?? []),id])],
        stats: {...p.stats,coinsEarned:p.stats.coinsEarned+coins},
      };
    });
  }
  return <section className="venue market">
    <ShopName venue="wholesale"/>
    <div className="vendor">
      <Shopkeeper venue="wholesale"/>
      <b>Đã nhập {stocked.length}/{items.length} món</b>
    </div>
    <div className="shopping-list" role="group" aria-label="Các mặt hàng">
      {marketGoods.map(item=><button key={item.id} aria-pressed={item===selected} onClick={()=>select(item)}>
        <DishArt2D dishId={item.id} className="produce"/>
        <span className="ware-tag">{item.meaning}
          {stocked.includes(item.id) && <CheckCircle2 size={16} aria-label="Đã nhập"/>}
        </span>
      </button>)}
    </div>
    <div className="market-study" aria-live="polite">
      {step==="quiz" ? <>
        <p>Chọn tên tiếng Trung của <strong>{selected.meaning.toLowerCase()}</strong>.</p>
        <div className="market-options">{options.map(opt=>
          <button key={opt.id} onClick={()=>choose(opt)}><b lang="zh-CN">{opt.hanzi}</b>{opt.pinyin}</button>)}</div>
        {feedback && <p className="answer-wrong" role="status">{feedback}</p>}
      </> : <>
        <div className="market-word">
          <DishArt2D dishId={selected.id} className="sample"/>
          <div>
            <h3 lang="zh-CN">{selected.hanzi}</h3>
            <p>{selected.pinyin} · {selected.meaning}</p>
          </div>
          <button aria-label="Nghe phát âm" onClick={()=>speakChinese(selected.hanzi)}><Volume2/></button>
        </div>
        {step==="learn" ? <>
          <p><span lang="zh-CN">一{selected.measureWord}{selected.hanzi}</span> · Giá bán ¥{selected.price}</p>
          <button className="game-button" onClick={()=>setStep("quiz")}>Kiểm tra để nhập hàng</button>
        </> : <>
          <p role="status" className="answer-right">{feedback}</p>
          <div className="market-finish">
            <button className="game-button" onClick={()=>select(items.find(i=>!stocked.includes(i.id)) ?? items[(items.indexOf(selected)+1)%items.length])}>Nhập món tiếp theo</button>
            <button className="text-link" onClick={onExit}>Mang hàng về tiệm</button>
          </div>
        </>}
      </>}
    </div>
  </section>;
}
