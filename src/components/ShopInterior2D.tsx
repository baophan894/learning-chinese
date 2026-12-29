"use client";

import React, { useEffect, useState, useCallback } from "react";
import confetti from "canvas-confetti";
import { Volume2, Eye, Play, RefreshCw } from "lucide-react";
import { UserProfile, getShopTier } from "@/lib/store";
import { playCoinSound, playErrorSound, playSuccessSound, speakChinese } from "@/lib/sound";
import { DishArt2D } from "./assets/DishArt2D";
import { ChefPandaSprite, CustomerSprite2D } from "./assets/CharacterSprite2D";

export interface ShelfItem {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  price: number;
  measureWord: string;
  shelf: "hot" | "new" | "cold";
}

export const SHOP_SHELF_ITEMS: ShelfItem[] = [
  { id: "pingguo", hanzi: "苹果", pinyin: "píngguǒ", meaning: "Táo", price: 15, measureWord: "个", shelf: "hot" },
  { id: "xigua", hanzi: "西瓜", pinyin: "xīguā", meaning: "Dưa hấu", price: 25, measureWord: "个", shelf: "hot" },
  { id: "chengzi", hanzi: "橙子", pinyin: "chéngzi", meaning: "Cam", price: 18, measureWord: "个", shelf: "hot" },
  { id: "baozi", hanzi: "包子", pinyin: "bāozi", meaning: "Bánh bao", price: 20, measureWord: "个", shelf: "hot" },

  { id: "cha", hanzi: "茶", pinyin: "chá", meaning: "Trà hộp", price: 30, measureWord: "盒", shelf: "new" },
  { id: "xiangjiao", hanzi: "香蕉", pinyin: "xiāngjiāo", meaning: "Chuối", price: 16, measureWord: "根", shelf: "new" },
  { id: "miantiao", hanzi: "牛肉面", pinyin: "niúròumiàn", meaning: "Mì bò", price: 45, measureWord: "碗", shelf: "new" },

  { id: "shui", hanzi: "水", pinyin: "shuǐ", meaning: "Nước suối", price: 10, measureWord: "瓶", shelf: "cold" },
  { id: "kafei", hanzi: "咖啡", pinyin: "kāfēi", meaning: "Cà phê", price: 28, measureWord: "杯", shelf: "cold" },
  { id: "niunai", hanzi: "牛奶", pinyin: "niúnǎi", meaning: "Sữa bò", price: 22, measureWord: "盒", shelf: "cold" },
  { id: "naicha", hanzi: "奶茶", pinyin: "nǎichá", meaning: "Trà sữa", price: 35, measureWord: "杯", shelf: "cold" },
];

interface CustomerOrder {
  scenarioId: string;
  name: string;
  isVip: boolean;
  item: ShelfItem;
  qty: number;
  hanziLine: string;
  pinyinLine: string;
  meaningLine: string;
}

const CUSTOMER_NAMES = [
  { id: "c1", name: "小雨", isVip: false },
  { id: "c2", name: "马老师", isVip: false },
  { id: "c3", name: "老陈", isVip: false },
  { id: "c4", name: "小美", isVip: true },
  { id: "c5", name: "张先生", isVip: true },
];

interface ShopInterior2DProps {
  user: UserProfile;
  onUpdateUser: (updater: (prev: UserProfile) => UserProfile) => void;
  onOpenUpgrades: () => void;
  onExit?: () => void;
}

export default function ShopInterior2D({
  user,
  onUpdateUser,
  onOpenUpgrades,
  onExit,
}: ShopInterior2DProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [stock, setStock] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    for (const item of SHOP_SHELF_ITEMS) init[item.id] = 3;
    return init;
  });
  const [order, setOrder] = useState<CustomerOrder | null>(null);
  const [showMeaning, setShowMeaning] = useState(false);
  const [chefMood, setChefMood] = useState<"idle" | "happy" | "sad">("idle");
  const [soldToday, setSoldToday] = useState(0);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  const { current: tier } = getShopTier(user.reputation);

  const spawnOrder = useCallback(() => {
    const cust = CUSTOMER_NAMES[Math.floor(Math.random() * CUSTOMER_NAMES.length)];
    const item = SHOP_SHELF_ITEMS[Math.floor(Math.random() * SHOP_SHELF_ITEMS.length)];
    const qty = Math.random() < 0.65 ? 1 : 2;
    const numZh = qty === 1 ? "一" : "两";
    const hanziLine = `我要${numZh}${item.measureWord}${item.hanzi}。`;
    const pinyinLine = `Wǒ yào ${qty === 1 ? "yī" : "liǎng"} ${item.measureWord} ${item.pinyin}.`;
    const meaningLine = `Tôi muốn ${qty} ${item.meaning.toLowerCase()}.`;

    setOrder({
      scenarioId: cust.id,
      name: cust.name,
      isVip: cust.isVip,
      item,
      qty,
      hanziLine,
      pinyinLine,
      meaningLine,
    });
    setShowMeaning(false);
    setChefMood("idle");
    setToast(null);
    speakChinese(hanziLine, 0.92);
  }, []);

  useEffect(() => {
    if (isOpen && !order) {
      const frame = requestAnimationFrame(spawnOrder);
      return () => cancelAnimationFrame(frame);
    }
  }, [isOpen, order, spawnOrder]);

  const handleShelfClick = (item: ShelfItem) => {
    if (!isOpen || !order || toast) return;

    if (item.id === order.item.id) {
      const currentQty = stock[item.id] ?? 0;
      if (currentQty <= 0) {
        playErrorSound();
        setToast({ type: "err", msg: `Hết ${item.hanzi} rồi! Hãy bấm "Nhập thêm hàng" hoặc "没有了 · Hết hàng".` });
        return;
      }

      playSuccessSound();
      setTimeout(() => playCoinSound(), 120);
      setChefMood("happy");
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });

      const tip = showMeaning ? 0 : order.isVip ? 20 : 8;
      const earned = item.price * order.qty + tip;
      const earnedXp = 15 + (showMeaning ? 0 : 8);

      setStock((prev) => ({ ...prev, [item.id]: Math.max(0, (prev[item.id] ?? 0) - 1) }));
      setSoldToday((s) => s + 1);
      setToast({
        type: "ok",
        msg: `谢谢! Bán ${order.qty} ${item.hanzi} (+¥${earned}${tip > 0 ? ` gồm tip ¥${tip}` : ""})`,
      });

      onUpdateUser((prev) => ({
        ...prev,
        coins: prev.coins + earned,
        xp: prev.xp + earnedXp,
        reputation: prev.reputation + (showMeaning ? 6 : 12),
        stats: {
          ...prev.stats,
          customersServed: prev.stats.customersServed + 1,
          coinsEarned: prev.stats.coinsEarned + earned,
        },
      }));

      setTimeout(() => spawnOrder(), 1400);
    } else {
      playErrorSound();
      setChefMood("sad");
      setToast({
        type: "err",
        msg: `Khách gọi "${order.item.hanzi}" mà bạn chạm nhầm "${item.hanzi}" rồi!`,
      });
      setTimeout(() => {
        setToast(null);
        setChefMood("idle");
      }, 1200);
    }
  };

  const handleOutOfStock = () => {
    if (!order || toast) return;
    playErrorSound();
    setToast({ type: "err", msg: `Khách ${order.name} đành đi tiệm khác...` });
    setTimeout(() => spawnOrder(), 1100);
  };

  const restockAll = () => {
    playCoinSound();
    const next: Record<string, number> = {};
    for (const item of SHOP_SHELF_ITEMS) next[item.id] = 3;
    setStock(next);
    setToast({ type: "ok", msg: "Đã nhập đầy hàng lên kệ và tủ lạnh!" });
    setTimeout(() => setToast(null), 1300);
  };

  const hotItems = SHOP_SHELF_ITEMS.filter((i) => i.shelf === "hot");
  const newItems = SHOP_SHELF_ITEMS.filter((i) => i.shelf === "new");
  const coldItems = SHOP_SHELF_ITEMS.filter((i) => i.shelf === "cold");

  return (
    <div className="space-y-4">
      {/* Main 2D Shop Interior Stage (Matches photaulamgiau.prepedu.com) */}
      <div className="paper-card overflow-hidden relative bg-[#F3DFB8]">
        {/* Top Action Strip inside shop */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#E8CFA0] border-b-2 border-[#4A2E22]">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsOpen((o) => !o)}
              className="paper-pill px-3 py-1 text-xs font-extrabold flex items-center gap-1.5 hover:bg-[#FCE7C3]"
            >
              <span className="text-[#D83232] font-hanzi">打烊</span>
              <span>{isOpen ? "Đóng cửa" : "Mở cửa"}</span>
            </button>
            <button
              onClick={restockAll}
              className="ink-btn-mint px-3 py-1 rounded-full text-xs font-extrabold flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Nhập đầy kệ
            </button>
            <button
              onClick={onOpenUpgrades}
              className="ink-btn-cream px-3 py-1 rounded-full text-xs font-extrabold"
            >
              🏮 Nâng cấp ({tier.name})
            </button>
          </div>

          <div className="paper-pill px-3.5 py-1 text-xs font-extrabold">
            9:00 • Đã bán <span className="text-[#00875F]">{soldToday}/14</span>
          </div>
        </div>

        {/* Wooden Wall + Bunting + Fu Charm */}
        <div className="relative pt-8 pb-6 px-3 sm:px-6 bg-gradient-to-b from-[#F5E4C3] to-[#ECD3A5]">
          {/* Hanging string & Fu diamond */}
          <div className="hidden sm:block absolute top-2 right-10">
            <div className="w-12 h-8 bg-[#D83232] border-2 border-[#4A2E22] rotate-45 flex items-center justify-center shadow-sm">
              <span className="-rotate-45 font-hanzi text-xs font-bold text-[#F2C14E]">福</span>
            </div>
          </div>

          {/* 3 Display Units + Checkout Counter */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            {/* Shelf 1: 热卖 · Bán chạy */}
            <div className="lg:col-span-3 relative pt-3">
              <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 z-10 signboard-red px-3 py-0.5 rounded-full text-[11px] font-extrabold whitespace-nowrap">
                <span className="font-hanzi">热卖</span> · Bán chạy
              </div>
              <div className="bg-[#C98B55] border-[2.5px] border-[#4A2E22] rounded-xl p-2.5 pt-5 shadow-[0_4px_0_#4A2E22]">
                <div className="grid grid-cols-2 gap-2 bg-[#8A5A3B] p-2 rounded-lg border-2 border-[#4A2E22]">
                  {hotItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleShelfClick(item)}
                      className="group relative bg-[#FFF8EA]/10 hover:bg-[#FFF8EA]/30 rounded-lg p-1.5 flex flex-col items-center transition active:scale-95"
                      title={`Chọn ${item.hanzi} (${item.meaning})`}
                    >
                      <span className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-[#FFF8EA] border-[1.5px] border-[#4A2E22] text-[10px] font-extrabold flex items-center justify-center">
                        {stock[item.id] ?? 0}
                      </span>
                      <DishArt2D dishId={item.id} className="w-11 h-11 group-hover:scale-110 transition-transform" />
                      <span className="mt-1 px-1.5 py-0.5 rounded bg-[#FFF8EA] border border-[#4A2E22] font-hanzi text-[11px] font-bold text-[#4A2E22]">
                        {item.hanzi}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Shelf 2: 新货 · Hàng mới */}
            <div className="lg:col-span-3 relative pt-3">
              <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 z-10 bg-[#00875F] border-2 border-[#4A2E22] shadow-[0_2px_0_#4A2E22] text-white px-3 py-0.5 rounded-full text-[11px] font-extrabold whitespace-nowrap">
                <span className="font-hanzi">新货</span> · Hàng mới
              </div>
              <div className="bg-[#C98B55] border-[2.5px] border-[#4A2E22] rounded-xl p-2.5 pt-5 shadow-[0_4px_0_#4A2E22]">
                <div className="grid grid-cols-2 gap-2 bg-[#8A5A3B] p-2 rounded-lg border-2 border-[#4A2E22] min-h-[172px]">
                  {newItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleShelfClick(item)}
                      className="group relative bg-[#FFF8EA]/10 hover:bg-[#FFF8EA]/30 rounded-lg p-1.5 flex flex-col items-center justify-center transition active:scale-95"
                    >
                      <span className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-[#FFF8EA] border-[1.5px] border-[#4A2E22] text-[10px] font-extrabold flex items-center justify-center">
                        {stock[item.id] ?? 0}
                      </span>
                      <DishArt2D dishId={item.id} className="w-11 h-11 group-hover:scale-110 transition-transform" />
                      <span className="mt-1 px-1.5 py-0.5 rounded bg-[#FFF8EA] border border-[#4A2E22] font-hanzi text-[11px] font-bold text-[#4A2E22]">
                        {item.hanzi}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Drink Cooler: 冷饮 · Đồ lạnh */}
            <div className="lg:col-span-3 relative pt-3">
              <div className="bg-[#E0F2FE] border-[2.5px] border-[#4A2E22] rounded-xl p-2.5 shadow-[0_4px_0_#4A2E22]">
                <div className="bg-[#0284C7] border-2 border-[#4A2E22] rounded-lg py-0.5 text-center text-[11px] font-extrabold text-white mb-2">
                  <span className="font-hanzi">冷饮</span> · Đồ lạnh
                </div>
                <div className="grid grid-cols-2 gap-2 bg-[#BAE6FD]/60 p-2 rounded-lg border-2 border-[#4A2E22]">
                  {coldItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleShelfClick(item)}
                      className="group relative bg-white/40 hover:bg-white/80 rounded-lg p-1.5 flex flex-col items-center transition active:scale-95"
                    >
                      <span className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-[#FFF8EA] border-[1.5px] border-[#4A2E22] text-[10px] font-extrabold flex items-center justify-center">
                        {stock[item.id] ?? 0}
                      </span>
                      <DishArt2D dishId={item.id} className="w-10 h-10 group-hover:scale-110 transition-transform" />
                      <span className="mt-1 px-1.5 py-0.5 rounded bg-[#FFF8EA] border border-[#4A2E22] font-hanzi text-[11px] font-bold text-[#4A2E22]">
                        {item.hanzi}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Checkout Counter + Shopkeeper */}
            <div className="lg:col-span-3 flex flex-col items-center">
              <div className="-mb-3 z-10 animate-float-slow">
                <ChefPandaSprite mood={chefMood} className="w-24 h-24" />
              </div>
              <div className="w-full bg-[#C98B55] border-[2.5px] border-[#4A2E22] rounded-xl p-3 shadow-[0_4px_0_#4A2E22] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  {/* Cash register */}
                  <div className="bg-[#64748B] border-2 border-[#4A2E22] rounded-lg px-2.5 py-1.5 text-center">
                    <div className="bg-[#0F172A] text-[#34D399] font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                      ¥ {user.coins}
                    </div>
                  </div>
                  <div className="text-xs font-extrabold text-[#FFF8EA] bg-[#8A5A3B] px-2.5 py-1 rounded-lg border border-[#4A2E22] truncate">
                    {user.shopName}
                  </div>
                </div>
                <div className="bg-[#FFF8EA] border-2 border-[#4A2E22] rounded-lg py-1 text-center text-xs font-extrabold text-[#4A2E22]">
                  Tiệm của {user.displayName}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tiled Floor & Active Customer Order Bar */}
        <div className="bg-[#D9B88C] border-t-[2.5px] border-[#4A2E22] p-4 sm:p-5">
          {!isOpen ? (
            <div className="text-center py-4 space-y-3">
              <p className="text-sm font-bold text-[#4A2E22]">Quán đang tạm đóng cửa nghỉ ngơi.</p>
              <button
                onClick={() => setIsOpen(true)}
                className="ink-btn-mint px-6 py-2.5 rounded-full text-sm font-extrabold inline-flex items-center gap-2"
              >
                <Play className="w-4 h-4 fill-current" /> Mở Cửa Đón Khách
              </button>
            </div>
          ) : order ? (
            <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* Customer Avatar */}
              <div className="flex flex-col items-center shrink-0">
                <div className="animate-float-slow">
                  <CustomerSprite2D
                    scenarioId={order.scenarioId}
                    isVip={order.isVip}
                    className="w-20 h-20"
                  />
                </div>
                <span className="paper-pill px-2.5 py-0.5 text-[11px] font-extrabold -mt-1">
                  {order.name} {order.isVip ? "👑" : ""}
                </span>
              </div>

              {/* Order Card (Matches screenshot!) */}
              <div className="paper-card p-4 flex-1 w-full space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#00875F]">{order.name} gọi món:</p>
                    <p className="font-hanzi text-2xl sm:text-3xl font-black text-[#4A2E22] mt-0.5">
                      {order.hanziLine}
                    </p>
                    <p className="text-xs font-mono font-bold text-[#00875F] mt-0.5">
                      {order.pinyinLine}
                    </p>
                    {showMeaning && (
                      <p className="text-xs font-bold text-[#D83232] mt-1">
                        👉 {order.meaningLine} (không có tip)
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => speakChinese(order.hanziLine)}
                    className="w-10 h-10 rounded-xl bg-[#CDEFE2] border-2 border-[#4A2E22] flex items-center justify-center text-[#00875F] shrink-0 active:scale-95"
                    title="Nghe lại"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    onClick={handleOutOfStock}
                    className="ink-btn-cream px-3 py-1.5 rounded-xl text-xs font-extrabold"
                  >
                    <span className="font-hanzi">没有了</span> · Hết hàng
                  </button>
                  <button
                    onClick={() => setShowMeaning(true)}
                    className="paper-pill px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1 hover:bg-[#FCE7C3]"
                  >
                    <Eye className="w-3.5 h-3.5" /> Xem nghĩa
                  </button>
                  <span className="text-[11px] font-bold text-[#6B4A3A] ml-auto">
                    👆 Chạm vào món khách gọi trên kệ hoặc tủ lạnh!
                  </span>
                </div>

                {toast && (
                  <div
                    className={`rounded-xl px-3 py-2 border-2 border-[#4A2E22] text-xs font-extrabold ${
                      toast.type === "ok"
                        ? "bg-[#CDEFE2] text-[#00875F]"
                        : "bg-[#FEE2E2] text-[#D83232] animate-shake"
                    }`}
                  >
                    {toast.msg}
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {onExit && (
        <button
          onClick={onExit}
          className="fixed bottom-4 left-4 z-30 ink-btn-mint px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5"
        >
          ← <span className="font-hanzi">出口</span> Ra phố
        </button>
      )}
    </div>
  );
}
