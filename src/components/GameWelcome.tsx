"use client";

import React, { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import AuthScreen from "./AuthScreen";
import { LuckyCat, PlayerArt, DEFAULT_APPEARANCE, SKINS, HAIRS, OUTFITS, type Appearance } from "./assets/CityArt";
import { CityWorld } from "./assets/CityWorld";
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
  if (screen === "account") return <div className="account-screen">
    <button className="account-back" onClick={() => setScreen("welcome")}>← Về màn hình đầu</button>
    {hasGuestGame() && <button className="resume-guest game-button" onClick={() => {
      const user = resumeGuestGame();
      if (user) onLogin(user);
    }}>Tiếp tục tiệm chơi trên máy này</button>}
    <AuthScreen onLogin={onLogin} />
  </div>;
  if (screen === "creator") return <main className="creator-screen">
    <div className="creator-layout">
      <section className="creator-preview">
        <h2 className="font-brush">我的样子</h2>
        <svg viewBox="0 0 100 100" className="preview-character" aria-label="Nhân vật của bạn"><PlayerArt appearance={appearance} /></svg>
        <div className="preview-cat"><LuckyCat /></div>
        <p>{appearance.gender === "female" ? "Nữ" : "Nam"} · {OUTFITS.length > appearance.outfit ? "Trang phục phố Tàu" : ""}</p>
        <div className="gender-options">{(["female", "male"] as const).map(g => <button key={g}
          className={appearance.gender === g ? "chosen" : ""} onClick={() => change({ gender: g })}>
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
            <p>KIỂU TÓC</p><div className="style-options">{[["发髻","Búi trâm"],["辫子","Tóc bím"],["马尾","Đuôi ngựa"],["卷发","Tóc xoăn"],["双髻","Hai búi"],["长发","Tóc dài"]].map(([cn,vi],i) =>
              <button key={cn} className={appearance.style === i ? "chosen" : ""} onClick={() => change({style:i})}>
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
        <div className="creator-actions"><button className="game-button secondary" onClick={randomize}>🎲 Ngẫu nhiên</button>
          <button className="game-button" onClick={() => { playClickSound(); onLogin(startNewGame(name.trim() || "Chủ tiệm", appearance)); }}>Xong · ra phố</button></div>
      </section>
    </div>
  </main>;
  return <main className="welcome-screen">
    <div className="welcome-city"><CityWorld /></div>
    <div className="welcome-shade" />
    <SoundButton />
    <div className="welcome-brand"><div className="font-brush">唐人街小卖部</div><p>Học từ vựng tiếng Trung miễn phí</p></div>
    <section className="welcome-card">
      <div className="welcome-illustration" aria-hidden="true">
        <svg viewBox="0 0 220 230">
          <g stroke="#493126" strokeWidth="3.5" strokeLinejoin="round">
            <rect x="32" y="70" width="156" height="123" fill="#fff2dd" />
            <path d="M19 75 L34 45 H185 L201 75Z" fill="#638d88" />
            <rect x="65" y="84" width="92" height="26" rx="4" fill="#cf342e" />
            <text x="111" y="104" fontSize="20" textAnchor="middle" fill="#f4c652" stroke="none" className="font-brush">小卖部</text>
            <rect x="91" y="122" width="40" height="71" fill="#b7dce0" />
          </g>
          <g transform="translate(27 129) scale(.72)"><PlayerArt /></g>
        </svg>
        <div className="welcome-cat"><LuckyCat /></div>
      </div>
      <div className="welcome-copy"><p className="eyebrow">GAME HỌC TIẾNG TRUNG MIỄN PHÍ</p>
        <h1>Mở tiệm tạp hoá ở phố Tàu</h1>
        <p>Mỗi món hàng là một từ tiếng Trung.</p>
        <p className="welcome-note">Chưa biết tiếng Trung? Không sao, chơi là biết!</p>
        <div className="welcome-actions"><button className="text-link" onClick={() => setScreen("account")}>Đã có tiệm? Chơi tiếp</button>
          <button className="game-button" onClick={() => { playClickSound(); setScreen("creator"); }}>Chơi ngay ▶</button></div>
      </div>
    </section>
  </main>;
}
