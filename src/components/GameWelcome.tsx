"use client";

import React, { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowLeft, Dices, Play, Store } from "lucide-react";

const AuthScreen = dynamic(() => import("./AuthScreen"));
import { LuckyCat, PlayerArt, DEFAULT_APPEARANCE, SKINS, HAIRS, HAIRSTYLES, OUTFITS, type Appearance } from "./assets/CityArt";

import { UserProfile, startNewGame, hasGuestGame, resumeGuestGame } from "@/lib/store";
import { getSoundEnabled, setSoundEnabled, playClickSound } from "@/lib/sound";

export function SoundButton() {
  const [enabled, setEnabled] = useState(true);
  useEffect(() => { const frame = requestAnimationFrame(() => setEnabled(getSoundEnabled())); return () => cancelAnimationFrame(frame); }, []);
  return <button className="sound-button" aria-label={enabled ? "Tắt âm thanh" : "Bật âm thanh"}
    title={enabled ? "Tắt âm thanh" : "Bật âm thanh"} onClick={() => {
      setSoundEnabled(!enabled); setEnabled(!enabled);
      if (!enabled) playClickSound();
    }}>{enabled ? <Volume2 size={23} /> : <VolumeX size={23} />}</button>;
}

export default function GameWelcome({ onLogin }: { onLogin: (u: UserProfile) => void }) {
  const [screen, setScreen] = useState<"welcome" | "creator" | "account">("welcome");
  const [appearance, setAppearance] = useState<Appearance>(DEFAULT_APPEARANCE);
  const [tab, setTab] = useState<"look" | "outfit" | "accessory">("look");
  const [name, setName] = useState("");
  const change = (patch: Partial<Appearance>) => setAppearance(a => ({ ...a, ...patch }));
  const randomize = () => {
    const rand = (n: number) => Math.floor(Math.random() * n);
    setAppearance({ gender: rand(2) ? "male" : "female", skin: rand(SKINS.length), hair: rand(HAIRS.length),
      style: rand(6), outfit: rand(OUTFITS.length), accessory: rand(4) });
  };
  useEffect(() => {
    if (screen !== "creator") return;
    const preload = new window.Image();
    preload.src = "/art/shops1.webp";
  }, [screen]);

  if (screen === "account") return <div className="account-screen">
    <button className="account-back" onClick={() => setScreen("welcome")}>← Về màn hình đầu</button>
    {hasGuestGame() && <button className="resume-guest game-button" onClick={() => {
      const user = resumeGuestGame();
      if (user) onLogin(user);
    }}>Tiếp tục tiệm chơi trên máy này</button>}
    <AuthScreen onLogin={onLogin} />
  </div>;
  if (screen === "creator") return <main className="creator-screen">
    <button className="account-back" aria-label="Về màn hình đầu" onClick={() => setScreen("welcome")}><ArrowLeft size={21}/></button>
    <div className="creator-layout">
      <section className="creator-preview">
        <h2 className="font-brush">我的样子</h2>
        <svg viewBox="0 0 100 100" className="preview-character" aria-label="Nhân vật của bạn"><PlayerArt appearance={appearance} /></svg>
        <div className="preview-cat"><LuckyCat /></div>
        <p>{appearance.gender === "female" ? "Nữ" : "Nam"} · {OUTFITS.length > appearance.outfit ? "Trang phục phố Tàu" : ""}</p>
        <div className="gender-options">{(["female", "male"] as const).map(g => <button key={g}
          className={appearance.gender === g ? "chosen" : ""} aria-pressed={appearance.gender === g} onClick={() => change({ gender: g })}>
          <b className="font-hanzi">{g === "female" ? "女" : "男"}</b> {g === "female" ? "Nữ" : "Nam"}
        </button>)}</div>
      </section>
      <section className="creator-panel">
        <h1 className="creator-title"><span className="font-brush">创建角色</span> Tạo nhân vật</h1>
        <div className="creator-tabs">{([
          ["look", "外貌", "Ngoại hình"], ["outfit", "服饰", "Trang phục"], ["accessory", "配饰", "Phụ kiện"],
        ] as const).map(([id, cn, vi]) => <button key={id} className={tab === id ? "chosen" : ""}
          onClick={() => setTab(id)}><b className="font-hanzi">{cn}</b> {vi}</button>)}</div>
        <div className="creator-options">
          {tab === "look" && <>
            <p>MÀU DA</p><div className="swatch-row">{SKINS.map((c, i) => <button key={c} aria-label={`Màu da ${i+1}`}
              className={appearance.skin === i ? "selected" : ""} style={{ backgroundColor: c }} onClick={() => change({skin:i})} />)}</div>
            <p>KIỂU TÓC</p><div className="style-options">{HAIRSTYLES[appearance.gender].map(([cn,vi],i) =>
              <button key={cn} aria-pressed={appearance.style === i} className={appearance.style === i ? "chosen" : ""} onClick={() => change({style:i})}>
                <b className="font-hanzi">{cn}</b><small>{vi}</small></button>)}</div>
            <p>MÀU TÓC</p><div className="swatch-row">{HAIRS.map((c,i) => <button key={c} aria-label={`Màu tóc ${i+1}`}
              className={appearance.hair === i ? "selected" : ""} style={{ backgroundColor:c }} onClick={() => change({hair:i})} />)}</div>
          </>}
          {tab === "outfit" && <><p>MÀU TRANG PHỤC</p><div className="swatch-row">{OUTFITS.map((c,i) => <button key={c}
            aria-label={`Trang phục ${i+1}`} className={appearance.outfit === i ? "selected" : ""} style={{backgroundColor:c}} onClick={() => change({outfit:i})} />)}</div></>}
          {tab === "accessory" && <><p>PHỤ KIỆN</p><div className="style-options">{["Không", "Kính", "Băng đô", "Khuyên tai"].map((v,i) =>
            <button key={v} className={appearance.accessory === i ? "chosen" : ""} onClick={() => change({accessory:i})}>{v}</button>)}</div></>}
          <label className="name-field">Tên nhân vật <input value={name} maxLength={24} onChange={e => setName(e.target.value)} placeholder="Chủ tiệm" /></label>
        </div>
        <div className="creator-actions"><button className="game-button secondary" onClick={randomize}><Dices size={18}/> Ngẫu nhiên</button>
          <button className="game-button" onClick={() => { playClickSound(); onLogin(startNewGame(name.trim() || "Chủ tiệm", appearance)); }}>Ra phố</button></div>
      </section>
    </div>
  </main>;
  return <main className="welcome-screen">
    <picture>
      <source media="(max-aspect-ratio: 4/5)" srcSet="/art/portrait.webp" />
      <Image src="/art/cover.webp" alt="" unoptimized loading="eager" fetchPriority="high" fill />
    </picture>
    <SoundButton />
    <div className="title-art">
      <h1><span>Phố Tàu</span> <span>Làm Giàu</span></h1>
      <div className="ribbon"><span lang="zh-CN">唐人街小卖部</span></div>
      <p>Mở tiệm, học tiếng Trung mỗi ngày</p>
    </div>
    <div className="start-actions">
      <button className="game-button start" onClick={() => { playClickSound(); setScreen("creator"); }}>
        <Play size={21} fill="currentColor" /> Chơi ngay
      </button>
      <button className="game-button secondary" onClick={() => setScreen("account")}>
        <Store size={19}/> Đã có tiệm
      </button>
    </div>
  </main>;
}
