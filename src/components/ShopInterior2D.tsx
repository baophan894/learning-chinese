"use client";

import { useEffect, useMemo, useState } from "react";
import { Eye, RefreshCw, TrendingUp, Volume2 } from "lucide-react";
import { MENU_DISHES } from "@/data/shopData";
import { SHOP_SHELF_ITEMS, orderLines, saleReward, type ShelfItem } from "@/data/shelf";
import type { UserProfile } from "@/lib/store";
import { playCoinSound, playErrorSound, speakChinese } from "@/lib/sound";
import { DishArt2D } from "./assets/DishArt2D";
import { CustomerSprite2D } from "./assets/CharacterSprite2D";

const names = ["小雨","马老师","老陈","小美","张先生"];
type Item = ShelfItem & { xp?: number; art?: string };

function newOrder(items: Item[], vipBonus: boolean) {
  const vip = Math.random() < (vipBonus ? .65 : .4);
  const guest = vip ? 3 + Math.floor(Math.random()*2) : Math.floor(Math.random()*3);
  const item = items[Math.floor(Math.random()*items.length)];
  const qty = Math.random() < .65 ? 1 : 2;
  return { guest, vip, item, qty, ...orderLines(item,qty) };
}

export default function ShopInterior2D({user,onUpdateUser,onOpenUpgrades}:{
  user:UserProfile;
  onUpdateUser:(fn:(p:UserProfile)=>UserProfile)=>void;
  onOpenUpgrades:()=>void;
}) {
  const items = useMemo<Item[]>(() => [
    ...SHOP_SHELF_ITEMS,
    ...MENU_DISHES.filter(d => user.unlockedDishes.includes(d.id)).map(d => ({
      ...d, id: "dish:"+d.id, art: d.id === "cha" ? "hotTea" : d.id, xp: d.xpReward,
      measureWord: d.id === "cha" ? "杯" : d.id === "miantiao" ? "碗" : "份", shelf: "hot" as const,
    })),
  ],[user.unlockedDishes]);
  const [open,setOpen] = useState(true);
  const vipBonus = user.purchasedUpgrades.includes("neon_sign");
  const [order,setOrder] = useState(() => newOrder(items,vipBonus));
  const [hint,setHint] = useState(false);
  const [message,setMessage] = useState("");
  const [finished,setFinished] = useState(false);
  const stock = user.stock ?? {};
  const available = (item: Item) => stock[item.id] ?? 3;
  const short = available(order.item) < order.qty;
  useEffect(() => {
    if (open) speakChinese(order.hanzi);
  },[order,open]);
  useEffect(() => {
    if (!finished || !open) return;
    const id = setTimeout(() => {
      setOrder(newOrder(items,vipBonus));
      setFinished(false); setMessage(""); setHint(false);
    },1600);
    return () => clearTimeout(id);
  },[finished,open,items,vipBonus]);

  function serve(item: Item) {
    if (!open || finished) return;
    if (item.id !== order.item.id || short) {
      playErrorSound();
      setMessage(short ? "Chưa đủ hàng. Hãy nhập đầy kệ hoặc bỏ qua đơn." : `Bạn chọn ${item.hanzi}. Khách cần ${order.item.hanzi}, thử lại nhé!`);
      return;
    }
    const gain = saleReward(item.price,order.qty,user.purchasedUpgrades,order.vip,hint,item.xp);
    playCoinSound();
    setMessage(`谢谢！ +¥${gain.coins} · +${gain.xp} XP · +${gain.reputation} uy tín`);
    setFinished(true);
    onUpdateUser(p => ({
      ...p, coins: p.coins + gain.coins, xp: p.xp + gain.xp, reputation: p.reputation + gain.reputation,
      stock: {...p.stock,[item.id]:(p.stock?.[item.id] ?? 3)-order.qty},
      stats: {...p.stats,customersServed:p.stats.customersServed+1,coinsEarned:p.stats.coinsEarned+gain.coins},
    }));
  }
  return <section className="store-interior paper-card">
    <header>
      <h2>{user.shopName}</h2>
      <button onClick={()=>setOpen(!open)}>{open ? "Đóng cửa" : "Mở cửa"}</button>
      <button disabled={finished} onClick={()=>{
        onUpdateUser(p=>({...p,stock:{}})); setMessage("Đã nhập đầy kệ."); playCoinSound();
      }}><RefreshCw size={16}/>Nhập đầy kệ</button>
      <button onClick={onOpenUpgrades}><TrendingUp size={16}/>Nâng cấp</button>
    </header>
    {open ? <>
      <div className="order">
        <CustomerSprite2D scenarioId={"c"+(order.guest+1)} isVip={order.vip} className="customer"/>
        <div>
          <b>{names[order.guest]} {order.vip && "· VIP"} · {order.item.art ? "Đơn đặc biệt" : "Chọn hàng trên kệ"}</b>
          <h3 lang="zh-CN">{order.hanzi}</h3>
          <p>{order.pinyin}</p>
          {hint && <p>{order.meaning} (Không nhận tiền boa)</p>}
        </div>
        <div className="order-tools">
          <button onClick={()=>speakChinese(order.hanzi)}><Volume2 size={17}/>Nghe</button>
          <button disabled={finished} onClick={()=>setHint(true)}><Eye size={17}/>Xem nghĩa</button>
          {short && !finished && <button onClick={()=>{setMessage("Đã bỏ qua đơn.");setFinished(true);}}>Hết hàng</button>}
        </div>
      </div>
      <p role="status" className="sale-message">{message || (short ? "Thiếu hàng. Nhập đầy kệ để tiếp tục." : "Chạm đúng món để giao đủ số lượng cho khách.")}</p>
      {["Kệ hàng","Món đặc biệt"].map((label,index)=><section key={label} className="shelf">
        <h3>{label}</h3>
        <div>{items.filter(i=>Boolean(i.art)===Boolean(index)).map(item =>
          <button key={item.id} disabled={finished} onClick={()=>serve(item)} title={item.meaning}>
            <DishArt2D dishId={item.art ?? item.id}/>
            <span lang="zh-CN">{item.hanzi}</span><small>×{available(item)}</small>
          </button>)}</div>
      </section>)}
    </> : <div className="store-rest"><p>Tiệm đang nghỉ.</p><button className="game-button" onClick={()=>setOpen(true)}>Mở cửa đón khách</button></div>}
  </section>;
}
