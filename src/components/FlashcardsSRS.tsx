"use client";

import { useState } from "react";
import { Volume2, RotateCw, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { wordsFor, HANZI_VOCAB, type Level, type HanziWord } from "@/data/hanziData";
import type { UserProfile } from "@/lib/store";
import { playClickSound, playSuccessSound, speakChinese } from "@/lib/sound";
import { ShopName } from "./StreetVenue";
import "./study.css";
import { LevelPicker } from "./LevelPicker";

const categories = { all: "Mọi chủ đề", food: "Ẩm thực", shop: "Mua bán", greeting: "Giao tiếp", numbers: "Số lượng", daily: "Đời sống" };
type Category = "all" | HanziWord["category"];

export default function FlashcardsSRS({user,onUpdateUser}:{
  user: UserProfile;
  onUpdateUser: (fn:(p:UserProfile)=>UserProfile)=>void;
}) {
  const [category,setCategory] = useState<Category>("all");
  const [level,setLevel] = useState<Level>("all");
  const [index,setIndex] = useState(0);
  const [flipped,setFlipped] = useState(false);
  const pool = wordsFor(level);
  const list = category === "all" ? pool : pool.filter(w=>w.category === category);
  const word = list[index];
  const known = user.masteredWords.includes(word.id);
  const reviewed = user.reviewed ?? user.masteredWords;
  function show(i:number) {
    playClickSound(); setFlipped(false); setIndex((i + list.length) % list.length);
  }
  function mark() {
    if (known) playClickSound(); else playSuccessSound();
    onUpdateUser(p=>({
      ...p,
      xp:p.xp + (!known && !reviewed.includes(word.id) ? 10 : 0),
      reviewed: [...new Set([...reviewed,word.id])],
      masteredWords: known ? p.masteredWords.filter(id=>id!==word.id) : [...p.masteredWords,word.id],
      dailyWords: known ? p.dailyWords : [...new Set([...(p.dailyWords ?? []),word.id])],
    }));
  }
  return <section className="venue library">
    <ShopName venue="library"/>
    <div className="notebook">
      <div className="book-tools">
        <LevelPicker level={level} onChange={v=>{setLevel(v);setCategory("all");show(0);}}/>
        <select aria-label="Chủ đề" value={category} onChange={e=>{setCategory(e.target.value as Category);show(0);}}>
          {Object.entries(categories).filter(([id])=>id==="all" || pool.some(w=>w.category===id)).map(([id,name])=>
            <option key={id} value={id}>{name}</option>)}
        </select>
      </div>
      <div className="study-card">
        <div>Thẻ {index+1}/{list.length} · {word.hsk ? "HSK "+word.hsk : "Mở rộng"}</div>
        <button className="listen" aria-label="Nghe phát âm" onClick={()=>speakChinese(word.hanzi)}><Volume2/></button>
        <button className="flip" aria-pressed={flipped} onClick={()=>{
          playClickSound();
          if (!flipped && !user.dailyWords?.includes(word.id)) onUpdateUser(p=>({...p,dailyWords:[...(p.dailyWords ?? []),word.id]}));
          setFlipped(!flipped);
        }}>
          <strong lang="zh-CN">{word.hanzi}</strong>
          {flipped ? <>
            <b>{word.pinyin} · {word.meaning}</b>
            {word.radicals && <span>Gợi nhớ mặt chữ · {word.radicals}</span>}
            <span>{word.mnemonic}</span>
          </> : <span><RotateCw size={17}/> Lật thẻ để xem nghĩa</span>}
        </button>
      </div>
      <footer>
        <button aria-label="Thẻ trước" className="game-button secondary" onClick={()=>show(index-1)}><ChevronLeft/></button>
        <button className="game-button" onClick={mark} aria-pressed={known}><CheckCircle2 size={18}/>
          {known ? "Đã thuộc" : reviewed.includes(word.id) ? "Đánh dấu thuộc" : "Đã nhớ +10 XP"}
        </button>
        <button aria-label="Thẻ sau" className="game-button secondary" onClick={()=>show(index+1)}><ChevronRight/></button>
      </footer>
      <p>Đã thuộc {user.masteredWords.length}/{HANZI_VOCAB.length} từ</p>
    </div>
  </section>;
}
