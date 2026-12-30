"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Eye, RefreshCw, Store, TrendingUp, Volume2 } from "lucide-react";
import { MENU_DISHES } from "@/data/shopData";
import { SHOP_SHELF_ITEMS, orderLines, saleReward, type ShelfItem } from "@/data/shelf";
import type { UserProfile } from "@/lib/store";
import { playClickSound, playCoinSound, playErrorSound, speakChinese } from "@/lib/sound";
import { DishArt2D } from "./assets/DishArt2D";
import "./shop.css";

const names = ["小雨","马老师","老陈","小美","张先生"];
const produce = ["pingguo","xigua","chengzi","xiangjiao"];
type Item = ShelfItem & { xp?: number; art?: string };
type Receipt = ReturnType<typeof saleReward>;

function nextGuest(vipBonus: boolean, previous?: number) {
  const vip = Math.random() < (vipBonus ? .65 : .4);
  const group = (vip ? [3,4] : [0,1,2]).filter(n => n !== previous);
  return group[Math.floor(Math.random()*group.length)];
}

function newOrder(items: Item[], guest: number, vipBonus: boolean) {
  const item = items[Math.floor(Math.random()*items.length)];
  const qty = Math.random() < .65 ? 1 : 2;
  return { guest, vip: guest >= 3, next: nextGuest(vipBonus,guest), item, qty, ...orderLines(item,qty) };
}

// The crop for the upper row stops just before the hats in the lower row.
function ShopSprite({index, className}: {index:number; className:string}) {
  const x = (index % 3)*512;
  const y = index < 3 ? 0 : 500;
  return <svg className={className} viewBox={`${x} ${y} 512 ${index < 3 ? 500 : 524}`} aria-hidden="true">
    <image href="/art/shop-guests.webp" width="1536" height="1024"/>
  </svg>;
}

function StockArt({item, count}: {item:Item; count:number}) {
  const pile = produce.includes(item.id) || item.id === "shui" || item.id === "niunai";
  return <span className="goods">
    {pile && count > 1 && <DishArt2D dishId={item.id} className="extra left"/>}
    {pile && count > 2 && <DishArt2D dishId={item.id} className="extra right"/>}
    <DishArt2D dishId={item.art ?? item.id} className="sample"/>
    {item.art && item.art !== "naicha" && count > 0 && <i className="steam" aria-hidden="true"/>}
    <small>×{count}</small>
  </span>;
}

export default function ShopInterior2D({user,onUpdateUser,onOpenUpgrades}:{
  user:UserProfile;
  onUpdateUser:(fn:(p:UserProfile)=>UserProfile)=>void;
  onOpenUpgrades:()=>void;
}) {
  const items = useMemo<Item[]>(() => [
    ...SHOP_SHELF_ITEMS.filter(i=>produce.includes(i.id)),
    ...SHOP_SHELF_ITEMS.filter(i=>!produce.includes(i.id)),
    ...MENU_DISHES.filter(d => user.unlockedDishes.includes(d.id)).map(d => ({
      ...d, id: "dish:"+d.id, art: d.id === "cha" ? "hotTea" : d.id, xp: d.xpReward,
      measureWord: d.id === "cha" || d.id === "naicha" ? "杯" : d.id === "miantiao" ? "碗" : "份", shelf: "hot" as const,
    })),
  ],[user.unlockedDishes]);
  const [open,setOpen] = useState(true);
  const vipBonus = user.purchasedUpgrades.includes("neon_sign");
  const [order,setOrder] = useState(() => newOrder(items,nextGuest(vipBonus),vipBonus));
  const [hint,setHint] = useState(false);
  const [message,setMessage] = useState("");
  const [packed,setPacked] = useState(0);
  const [receipt,setReceipt] = useState<Receipt | null>(null);
  const available = (item: Item) => user.stock?.[item.id] ?? 3;
  const short = available(order.item) < order.qty;
  const ready = packed === order.qty && !short && !receipt;
  const gain = saleReward(order.item.price,order.qty,user.purchasedUpgrades,order.vip,hint,order.item.xp);

  useEffect(() => {
    if (open) speakChinese(order.hanzi);
  },[order,open]);

  const advance = useCallback(() => {
    setOrder(newOrder(items,order.next,vipBonus));
    setPacked(0); setReceipt(null); setMessage(""); setHint(false);
  }, [items,order.next,vipBonus]);

  useEffect(() => {
    if (!receipt) return;
    const id = setTimeout(advance,1900);
    return () => clearTimeout(id);
  },[receipt,advance]);

  function pick(item: Item) {
    if (!open || ready || receipt || short) return;
    if (item.id !== order.item.id) {
      playErrorSound();
      setMessage(`Bạn chọn ${item.hanzi}. Thử lại nhé!`);
      return;
    }
    playClickSound();
    setMessage("");
    setPacked(n=>Math.min(n+1,order.qty));
  }

  function checkout() {
    if (!open || !ready) return;
    playCoinSound();
    setReceipt(gain);
    const {item,qty} = order;
    onUpdateUser(p => ({
      ...p, coins: p.coins + gain.coins, xp: p.xp + gain.xp, reputation: p.reputation + gain.reputation,
      stock: {...p.stock,[item.id]:(p.stock?.[item.id] ?? 3)-qty},
      stats: {...p.stats,customersServed:p.stats.customersServed+1,coinsEarned:p.stats.coinsEarned+gain.coins},
    }));
  }

  const prompt = receipt ? `+¥${receipt.coins} · +${receipt.xp} XP · +${receipt.reputation} uy tín`
    : short ? "Không đủ hàng. Nhập đầy kệ nhé!" : ready ? "Bấm máy tính tiền để giao hàng"
    : message || (packed ? "Lấy thêm 1 món nữa" : "Chạm vào món khách gọi");
  return <section className="store-interior" aria-label={user.shopName}>
    <div className="shop-hall">
      <header>
        <button disabled={!!receipt} onClick={()=>setOpen(!open)}><Store size={17}/>{open ? "Đóng cửa" : "Mở cửa"}</button>
        <h2 title={user.shopName}>{user.shopName}</h2>
        <div>
          <button aria-label="Nhập đầy kệ" title="Nhập đầy kệ" disabled={!!receipt} onClick={()=>{
            onUpdateUser(p=>({...p,stock:{}})); setMessage("Đã nhập đầy kệ."); playCoinSound();
          }}><RefreshCw size={17}/><span>Nhập đầy kệ</span></button>
          <button aria-label="Nâng cấp" title="Nâng cấp" onClick={onOpenUpgrades}><TrendingUp size={17}/><span>Nâng cấp</span></button>
        </div>
      </header>
      {open ? <>
        <ShopSprite index={order.next} className="waiting-guest" key={order.next}/>
        <div key={order.guest} className={`customer${receipt ? " leaving" : ""}`}>
          <ShopSprite index={order.guest} className="shopper"/>
        </div>
        <div className="order" key={order.hanzi+order.guest} aria-live="polite">
          <b><span lang="zh-CN">{names[order.guest]}</span>{order.vip && " · VIP"}{order.item.art && " · Đơn đặc biệt"}</b>
          <h3 lang="zh-CN">{receipt ? "谢谢！" : order.hanzi}</h3>
          <p>{receipt ? "Xièxie! · Cảm ơn!" : order.pinyin}</p>
          {!receipt && <div className="order-tools">
            <button onClick={()=>speakChinese(order.hanzi)}><Volume2 size={17}/>Nghe</button>
            {short ? <button onClick={advance}>Bỏ qua đơn</button> :
              <button disabled={hint} onClick={()=>setHint(true)} title="Xem nghĩa sẽ mất tiền boa"><Eye size={17}/>Xem nghĩa</button>}
          </div>}
          {hint && !receipt && <p className="translation">{order.meaning} Không có boa.</p>}
        </div>
      </> : <div className="store-rest"><button className="game-button" onClick={()=>setOpen(true)}>Mở cửa đón khách</button></div>}
    </div>
    <div className="till">
      <div className="tray" role="group" aria-label={`Khay hàng, đã lấy ${packed} trên ${order.qty}`}>
        {open && !receipt && Array.from({length:order.qty},(_,i)=>
          <span className="tray-space" key={i}>{packed>i && <DishArt2D dishId={order.item.art ?? order.item.id} className="packed"/>}</span>)}
        {receipt && <>
          <DishArt2D dishId={order.item.art ?? order.item.id} className="hand-off"/>
          <DishArt2D dishId="gold" className="payment"/>
        </>}
      </div>
      <p role="status" className="sale-message">{open ? prompt : "Tiệm đang nghỉ"}</p>
      <button className="register" disabled={!ready || !open} onClick={checkout} aria-label={ready && open ? `Tính tiền · Thu ¥${gain.coins}` : "Tính tiền"}>
        <ShopSprite index={5} className="machine"/>
        <span>{receipt ? "Đã thu" : ready && open ? `Thu ¥${gain.coins}` : "Tính tiền"}</span>
      </button>
    </div>
    <div className="shelf" role="group" aria-label="Sạp hàng" data-count={items.length}>
      {items.map(item => {
        const count = available(item) - (!receipt && item.id===order.item.id ? packed : 0);
        return <button key={item.id} className={item.art ? "special" : undefined} data-empty={!count}
          disabled={!open || !!receipt || !!ready || short || !count} onClick={()=>pick(item)}
          title={item.meaning}>
          <StockArt item={item} count={count}/>
          <span lang="zh-CN">{item.hanzi}</span>
        </button>;
      })}
    </div>
  </section>;
}
