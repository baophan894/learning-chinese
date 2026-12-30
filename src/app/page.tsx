"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Trophy, LogOut, ArrowLeft, Settings, BookOpen, HelpCircle, Map, Store, Gamepad2, ShoppingBasket, TrendingUp, Flame, Star, X } from "lucide-react";
import GameWelcome, { SoundButton } from "@/components/GameWelcome";
import StreetGuide from "@/components/StreetGuide";
import { CITY_SHOPS, HOME_X, type CityShopId, type Point } from "@/lib/city-map";
import { getCurrentSessionUser, startDay, logoutUser, saveAccount, type UserProfile } from "@/lib/store";
import { playClickSound } from "@/lib/sound";
import { Storefront } from "@/components/assets/StreetIllustrations";

const loading = () => <div className="loading" role="status">Đang mở cửa…</div>;
const Street = dynamic(() => import("@/components/ChinatownStreet2D"), { loading });
const Lesson = dynamic(() => import("@/components/CityShopActivity"), { loading });
const Shop = dynamic(() => import("@/components/ShopInterior2D"), { loading });
const Market = dynamic(() => import("@/components/WholesaleMarket2D"), { loading });
const Upgrades = dynamic(() => import("@/components/ShopUpgradePanel"), { loading });
const Games = dynamic(() => import("@/components/games/GamesHub"), { loading });
const Library = dynamic(() => import("@/components/FlashcardsSRS"), { loading });
const Quests = dynamic(() => import("@/components/QuestsAndBadges"), { loading });

const rooms = { tea_games: Games, library: Library, upgrades: Upgrades, quests: Quests };
type Scene = "street" | CityShopId | keyof typeof rooms;
const shortcuts = [
  ["my_shop", "Tiệm", Store], ["wholesale", "Chợ sỉ", ShoppingBasket],
  ["tea_games", "Luyện HSK", Gamepad2], ["library", "Sổ từ", BookOpen],
] as const;
const home = { x: HOME_X, y: 680 };

export default function HomePage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [scene, setScene] = useState<Scene>("street");
  const [point, setPoint] = useState<Point>(home);
  const [panel, setPanel] = useState<"menu" | "map" | null>(null);
  const [step, setStep] = useState<number | null>(null);
  const popup = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const session = getCurrentSessionUser();
      if (session?.tutorialComplete === false) setStep(0);
      setUser(session);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (user) saveAccount(user);
  }, [user]);

  useEffect(() => {
    if (panel) popup.current?.showModal();
    else popup.current?.close();
  }, [panel]);

  const username = user?.username;
  useEffect(() => {
    if (!username) return;
    const refreshDay = () => setUser(p => p && startDay(p));
    const timer = window.setInterval(refreshDay, 60000);
    window.addEventListener("focus",refreshDay);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus",refreshDay);
    };
  }, [username]);

  const go = (next: Scene, position?: Point) => {
    playClickSound();
    setPanel(null);
    setScene(next);
    if (position) setPoint(position);
    else {
      const shop = CITY_SHOPS.find(s => s.id === next);
      if (shop) setPoint({ x: shop.x, y: 670 });
    }
  };
  const updateUser = (fn: (previous: UserProfile) => UserProfile) => setUser(prev => prev && fn(prev));

  if (!user) return <GameWelcome onLogin={profile => {
    setPoint(home);
    setScene("street");
    setStep(profile.tutorialComplete === false ? 0 : null);
    setUser(profile);
  }} />;

  const props = { user, onUpdateUser: updateUser };
  const Room = scene === "quests" || scene === "upgrades" || scene === "library" || scene === "tea_games" ? rooms[scene] : null;
  const outside = scene === "street";
  const closeGuide = () => {
    setStep(null);
    updateUser(p => ({ ...p, tutorialComplete: true }));
  };

  return <div className={outside ? "game outside" : "game inside"}>
    <div inert={step !== null}>
      {scene !== "my_shop" && <header className="game-hud">
        <div className="hud-stats">
          {!outside && <button className="hud-back" aria-label="Ra phố" onClick={() => go("street")}><ArrowLeft size={18}/> Ra phố</button>}
          <div className="hud-pill"><span className="hud-icon coin">元</span> ¥{user.coins}</div>
          <div className="hud-pill streak" title="Chuỗi ngày chơi"><Flame size={18} color="#bb3017"/> {user.streak} ngày</div>
          <button className="hud-pill word-count" onClick={() => go("library")}><BookOpen size={17}/> {user.masteredWords.length} từ</button>
          <div className="hud-pill rep" title="Uy tín"><Star size={18} fill="#ffbf24"/> {user.reputation}</div>
        </div>
        <div className="hud-actions">
          <button className="hud-pill quest-link" aria-label="Nhiệm vụ" onClick={() => go("quests")}><Trophy size={19}/><span>Nhiệm vụ</span></button>
          <SoundButton />
          <button className="sound-button" aria-label="Cài đặt" onClick={() => setPanel("menu")}><Settings size={22}/></button>
        </div>
      </header>}
      {outside ? <>
        <Street user={user} initialPoint={point} paused={!!panel || step !== null}
          onOpenUpgrades={() => go("upgrades")} onEnterBuilding={go}/>
        <nav className="dock" aria-label="Đi nhanh">
          <button onClick={() => setPanel("map")}><Map/> Bản đồ</button>
          {shortcuts.map(([id, name, Icon]) => <button key={id} onClick={() => go(id)}><Icon/>{name}</button>)}
        </nav>
      </> : <main className="room" tabIndex={0} key={scene}>
        <div className="room-content">
          {Room && <Room {...props}/>}
          {scene === "my_shop" && <Shop {...props} onOpenUpgrades={() => go("upgrades")}
            onExit={() => go("street")} onLibrary={() => go("library")} onMenu={() => setPanel("menu")}/>}
          {scene === "wholesale" && <Market {...props} onExit={() => go("my_shop")}/>}
          {(scene === "bakery" || scene === "noodles" || scene === "tailor" || scene === "lanterns") &&
            <Lesson {...props} shopId={scene}/>}
        </div>
      </main>}
    </div>
    {step !== null && <StreetGuide step={step} onNext={() => setStep(step+1)} onClose={closeGuide}/>}
    <dialog ref={popup} className={panel === "map" ? "town-map" : "settings-panel"} aria-labelledby="popup-title"
      onCancel={() => setPanel(null)} onClick={e => { if (e.target === e.currentTarget) setPanel(null); }}>
      {panel && <section>
        <button className="dialog-close" aria-label="Đóng" onClick={() => setPanel(null)}><X/></button>
        <h2 id="popup-title">{panel === "map" ? "Bản đồ Phố Tàu" : "Cài đặt"}</h2>
        {panel === "menu" ? <>
          <p>{user.displayName} · {user.xp} XP · {user.gems} ngọc</p>
          <button onClick={() => go("upgrades")}><TrendingUp/> Nâng cấp tiệm</button>
          <button onClick={() => go("quests")}><Trophy/> Nhiệm vụ</button>
          <button onClick={() => setPanel("map")}><Map/> Bản đồ</button>
          <button onClick={() => { go("street"); setStep(0); }}><HelpCircle/> Hướng dẫn</button>
          <button onClick={() => { go("street"); logoutUser(); setUser(null); }}><LogOut/> Đăng xuất</button>
        </> : <div className="destinations">
          {CITY_SHOPS.map(shop => <button key={shop.id} onClick={() => go(shop.id)}>
            <Storefront shop={shop}/>{shop.title}
          </button>)}
        </div>}
      </section>}
    </dialog>
  </div>;
}
