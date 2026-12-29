"use client";

import React, { useEffect, useState } from "react";
import { Sparkles, Trophy, LogOut, ArrowLeft, Settings, BookOpen, HelpCircle } from "lucide-react";
import GameWelcome, { SoundButton } from "@/components/GameWelcome";
import StreetGuide from "@/components/StreetGuide";
import CityShopActivity, { isSpecialShop } from "@/components/CityShopActivity";
import { HOME_X, type Point } from "@/lib/city-map";
import ChinatownStreet2D, { BuildingId } from "@/components/ChinatownStreet2D";
import ShopInterior2D from "@/components/ShopInterior2D";
import WholesaleMarket2D from "@/components/WholesaleMarket2D";
import ShopUpgradePanel from "@/components/ShopUpgradePanel";
import GamesHub from "@/components/games/GamesHub";
import FlashcardsSRS from "@/components/FlashcardsSRS";
import QuestsAndBadges from "@/components/QuestsAndBadges";
import { getCurrentSessionUser, logoutUser, saveAccount, UserProfile } from "@/lib/store";
import { playClickSound } from "@/lib/sound";

type SceneId = "street" | BuildingId | "upgrades" | "quests";

export default function HomePage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [scene, setScene] = useState<SceneId>("street");
  const [streetPoint, setStreetPoint] = useState<Point>({ x: HOME_X, y: 680 });
  const [menuOpen, setMenuOpen] = useState(false);
  const [guideStep, setGuideStep] = useState<number | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setUser(getCurrentSessionUser());
      setHydrated(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const updateUser = (updater: (prev: UserProfile) => UserProfile) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = updater(prev);
      saveAccount(next);
      return next;
    });
  };

  const handleLogout = () => {
    playClickSound();
    logoutUser();
    setUser(null);
  };

  if (!hydrated) {
    return (
      <div className="h-[100dvh] flex items-center justify-center bg-[#FCE7C3] text-[#4A2E22] text-sm font-extrabold">
        🏮 Đang mở cổng Phố Tàu...
      </div>
    );
  }

  if (!user) {
    return <GameWelcome onLogin={(u) => {
      setUser(u);
      setScene("street");
      setStreetPoint({ x: HOME_X, y: 680 });
      if (u.tutorialComplete === false) setGuideStep(0);
    }} />;
  }

  const exitToStreet = () => {
    playClickSound();
    setScene("street");
  };

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden bg-[#2B1D16]">
      <header className="game-hud">
        <div className="hud-stats">
          <div className="hud-pill"><span className="hud-icon coin font-hanzi">元</span> ¥{user.coins}</div>
          <div className="hud-pill font-hanzi">第{user.streak}天</div>
          <button className="hud-pill" onClick={() => { playClickSound(); setScene("library"); }} title="Mở sổ từ">
            <span className="hud-icon word font-hanzi">学</span> {user.masteredWords.length} từ
          </button>
          <div className="hud-pill"><span className="hud-star">★</span> {(user.reputation / 10 + 3).toFixed(1)}</div>
        </div>
        <div className="hud-actions">
          {scene !== "street" && <button className="hud-back" onClick={exitToStreet}><ArrowLeft size={16} /> Ra phố</button>}
          <SoundButton />
          <button className="sound-button" aria-label="Cài đặt" aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}><Settings size={22} /></button>
        </div>
        {menuOpen && <div className="game-menu">
          <strong>Cài đặt</strong>
          <button onClick={() => { setScene("upgrades"); setMenuOpen(false); }}><Sparkles size={18} /> Nâng cấp tiệm</button>
          <button onClick={() => { setScene("quests"); setMenuOpen(false); }}><Trophy size={18} /> Nhiệm vụ</button>
          <button onClick={() => { setScene("library"); setMenuOpen(false); }}><BookOpen size={18} /> Sổ từ</button>
          <button onClick={() => { setScene("street"); setGuideStep(0); setMenuOpen(false); }}><HelpCircle size={18} /> Hướng dẫn</button>
          <button onClick={() => { setMenuOpen(false); handleLogout(); }}><LogOut size={18} /> Đăng xuất</button>
        </div>}
      </header>

      {/* Active 2D Scene */}
      {scene === "street" && (
        <ChinatownStreet2D
          user={user}
          initialPoint={streetPoint}
          paused={guideStep !== null || menuOpen}
          onOpenUpgrades={() => setScene("upgrades")}
          onEnterBuilding={(id, x) => {
            setStreetPoint(x);
            setScene(id);
          }}
        />
      )}

      {guideStep !== null && <StreetGuide step={guideStep} onNext={() => setGuideStep(s => s === null ? null : s + 1)}
        onClose={() => { setGuideStep(null); updateUser(p => ({ ...p, tutorialComplete: true })); }} />}

      {isSpecialShop(scene) && <CityShopActivity shopId={scene} user={user} onUpdateUser={updateUser} onExit={exitToStreet} />}

      {scene === "my_shop" && (
        <div className="h-full overflow-y-auto bg-[#D9B88C] pt-16 pb-16 px-3 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <ShopInterior2D
              user={user}
              onUpdateUser={updateUser}
              onOpenUpgrades={() => setScene("upgrades")}
              onExit={exitToStreet}
            />
          </div>
        </div>
      )}

      {scene === "wholesale" && (
        <WholesaleMarket2D user={user} onUpdateUser={updateUser} onExit={exitToStreet} />
      )}

      {scene === "tea_games" && (
        <div className="h-full overflow-y-auto bg-[#F3DFB8] pt-16 pb-20 px-4 sm:px-8">
          <div className="max-w-6xl mx-auto paper-card p-6 bg-[#FFF8EA]">
            <GamesHub user={user} onUpdateUser={updateUser} />
          </div>
          <button
            onClick={exitToStreet}
            className="fixed bottom-4 left-4 z-30 ink-btn-mint px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-hanzi">出口</span> Ra phố
          </button>
        </div>
      )}

      {scene === "library" && (
        <div className="h-full overflow-y-auto bg-[#F3DFB8] pt-16 pb-20 px-4 sm:px-8">
          <div className="max-w-5xl mx-auto paper-card p-6 bg-[#FFF8EA]">
            <FlashcardsSRS user={user} onUpdateUser={updateUser} />
          </div>
          <button
            onClick={exitToStreet}
            className="fixed bottom-4 left-4 z-30 ink-btn-mint px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-hanzi">出口</span> Ra phố
          </button>
        </div>
      )}

      {scene === "upgrades" && (
        <div className="h-full overflow-y-auto bg-[#F3DFB8] pt-16 pb-20 px-4 sm:px-8">
          <div className="max-w-6xl mx-auto paper-card p-6 bg-[#FFF8EA]">
            <ShopUpgradePanel user={user} onUpdateUser={updateUser} />
          </div>
          <button
            onClick={exitToStreet}
            className="fixed bottom-4 left-4 z-30 ink-btn-mint px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-hanzi">出口</span> Ra phố
          </button>
        </div>
      )}

      {scene === "quests" && (
        <div className="h-full overflow-y-auto bg-[#F3DFB8] pt-16 pb-20 px-4 sm:px-8">
          <div className="max-w-6xl mx-auto paper-card p-6 bg-[#FFF8EA]">
            <QuestsAndBadges user={user} onUpdateUser={updateUser} />
          </div>
          <button
            onClick={exitToStreet}
            className="fixed bottom-4 left-4 z-30 ink-btn-mint px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-hanzi">出口</span> Ra phố
          </button>
        </div>
      )}
    </div>
  );
}
