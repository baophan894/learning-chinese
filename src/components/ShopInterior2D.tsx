"use client";

import { useCallback, useEffect, useMemo, useState, type CSSProperties } from "react";
import { Eye, RefreshCw, Store, TrendingUp, Volume2 } from "lucide-react";
import { MENU_DISHES } from "@/data/shopData";
import { shopInventory, orderLines, saleReward, type Item } from "@/data/shelf";
import type { UserProfile } from "@/lib/store";
import { playClickSound, playCoinSound, playErrorSound, speakChinese } from "@/lib/sound";
import { DishArt2D } from "./assets/DishArt2D";
import { PlayerArt, type Appearance } from "./assets/CityArt";
import "./shop.css";

const names = ["小雨","马老师","老陈","小美","张先生"];
const guests: Appearance[] = [
  {gender:"female",skin:0,hair:0,style:4,outfit:0,accessory:0},
  {gender:"female",skin:2,hair:1,style:0,outfit:2,accessory:1},
  {gender:"male",skin:2,hair:5,style:2,outfit:1,accessory:0},
  {gender:"female",skin:1,hair:2,style:1,outfit:3,accessory:3},
  {gender:"male",skin:1,hair:1,style:1,outfit:4,accessory:0},
];
const furniture = {
  cabinet: "18 112 740 752",
  counter: "760 310 740 258",
  sign: "750 638 755 192",
};

function Furniture({piece}: {piece: keyof typeof furniture}) {
  return <svg className="shop-wood" viewBox={furniture[piece]} preserveAspectRatio="none" overflow="hidden" aria-hidden="true">
    <image href="/art/shop-furniture.webp" width="1536" height="1024"/>
  </svg>;
}

function StockArt({id}: {id:string}) {
  return <DishArt2D dishId={id === "dish:cha" ? "hotTea" : id.replace("dish:", "")} className="stock-art"/>;
}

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

function Shopper({index,className}: {index:number;className:string}) {
  return <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
    <PlayerArt appearance={guests[index]}/>
    {index === 2 && <g stroke="#503122" strokeWidth="2" strokeLinejoin="round">
      <path d="M10 30 L50 4 L90 30Z" fill="#f1c173"/>
      <path d="M26 21 H74 M38 13 H62" stroke="#be843f" />
    </g>}
    {index === 4 && <g stroke="#503122" strokeWidth="2">
      <path d="M19 29 Q24 7 50 7 Q76 7 81 29Z" fill="#30344a"/>
      <path d="M50 8 V29 M44 9 Q36 16 36 29 M56 9 Q64 16 64 29" stroke="#666579" fill="none"/>
      <circle cx="50" cy="7" r="4" fill="#cb3732"/>
    </g>}
  </svg>;
}

function ShiftClock({open,speed}: {open:boolean;speed:number}) {
  const [minutes,setMinutes] = useState(9*60);
  useEffect(() => {
    if (!open) return;
    const timer = window.setInterval(()=>setMinutes(m=>(m+1)%(24*60)),3000/speed);
    return ()=>window.clearInterval(timer);
  },[open,speed]);
  return <time>{Math.floor(minutes/60)}:{String(minutes%60).padStart(2,"0")}</time>;
}

export default function ShopInterior2D({user,onUpdateUser,onOpenUpgrades}:{
  user:UserProfile;
  onUpdateUser:(fn:(p:UserProfile)=>UserProfile)=>void;
  onOpenUpgrades:()=>void;
}) {
  const items = useMemo(() => shopInventory(MENU_DISHES.filter(d => user.unlockedDishes.includes(d.id))), [user.unlockedDishes]);
  const [speed,setSpeed] = useState(1);
  const sold = user.stats.customersServed - (user.dailyStart?.customersServed ?? 0);
  const target = Math.max(1,Math.ceil(sold / 14))*14;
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
    const id = setTimeout(advance,1900/speed);
    return () => clearTimeout(id);
  },[receipt,advance,speed]);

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
  return <section className="store-interior" aria-label={user.shopName} style={{"--pace":speed} as CSSProperties}>
    <div className="shop-sign">
      <Furniture piece="sign"/>
      <h2 title={user.shopName}>{user.shopName}</h2>
    </div>
    <div className="shelf">
      {(["left","right"] as const).map(side=>
        <section className={`rack ${side}`} key={side} aria-label={side==="left" ? "Kệ trái" : "Kệ phải"}>
          <Furniture piece="cabinet"/>
          <div className="rack-stock">
            {items.filter(item=>item.shelf===side).map(item=>{
              const count = available(item) - (!receipt && item.id===order.item.id ? packed : 0);
              return <button key={item.id} data-empty={!count} disabled={!open || !!receipt || !!ready || short || !count}
                title={item.meaning} onClick={()=>pick(item)}>
                <span className="goods">
                  <StockArt id={item.id}/>
                  {["dish:baozi","dish:cha","dish:miantiao","dish:huoguo"].includes(item.id) &&
                    <svg className="steam" viewBox="0 0 24 16" aria-hidden="true">
                      <path d="M5 15C-2 8 9 7 4 2M13 13C6 7 17 6 12 1M20 15C13 9 24 8 19 3" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round"/>
                    </svg>}
                  <small>×{count}</small>
                </span>
                <span className="shelf-label" data-special={item.special} lang="zh-CN">{item.hanzi}</span>
              </button>;
            })}
          </div>
        </section>)}
    </div>
    <div className="checkout">
      <svg className="cashier" viewBox="0 0 100 100" aria-label="Chủ tiệm" role="img"><PlayerArt appearance={user.appearance}/></svg>
      <Furniture piece="counter"/>
      <div className="shift">
        <ShiftClock open={open} speed={speed}/>
        <span>Đã bán {sold}/{target}</span>
        <button onClick={()=>setSpeed(speed===3?1:speed+1)} title="Tốc độ ca bán hàng" aria-label={`Tốc độ ×${speed}`}>×{speed}</button>
      </div>
      <button className="register" disabled={!ready || !open} onClick={checkout}
        aria-label={ready && open ? `Tính tiền · Thu ¥${gain.coins}` : "Tính tiền"}>
        <span>{receipt ? "Đã thu" : ready && open ? `Thu ¥${gain.coins}` : "Tính tiền"}</span>
      </button>
      <div className="tray" role="group" aria-label={`Khay hàng, đã lấy ${packed} trên ${order.qty}`}>
        {open && !receipt && Array.from({length:packed},(_,i)=><StockArt id={order.item.id} key={i}/>)}
        {receipt && <span>元</span>}
      </div>
    </div>
    <div className="shop-actions">
      <button disabled={!!receipt} onClick={()=>setOpen(!open)} aria-label={open ? "Đóng cửa" : "Mở cửa"}>
        <Store/><span>{open ? "Đóng cửa" : "Mở cửa"}</span>
      </button>
      <button aria-label="Nhập đầy kệ" title="Nhập đầy kệ" disabled={!!receipt} onClick={()=>{
        onUpdateUser(p=>({...p,stock:{}})); setMessage("Đã nhập đầy kệ."); playCoinSound();
      }}><RefreshCw/><span>Nhập đầy kệ</span></button>
      <button aria-label="Nâng cấp" title="Nâng cấp" onClick={onOpenUpgrades}><TrendingUp/><span>Nâng cấp</span></button>
    </div>
    {open ? <>
      <Shopper index={order.next} key={`wait-${order.next}`} className="waiting-guest walk-cycle"/>
      <Shopper index={order.guest} key={order.guest} className={`customer walk-cycle${receipt ? " leaving" : ""}`}/>
      <div className="order" key={order.hanzi+order.guest} aria-live="polite">
        <div className="order-main">
          <b><span lang="zh-CN">{names[order.guest]}</span>{order.vip && " · VIP"}{order.item.special && " · Đơn đặc biệt"}</b>
          <h3 lang="zh-CN">{receipt ? "谢谢！" : order.hanzi}</h3>
          <p>{receipt ? "Xièxie! · Cảm ơn!" : order.pinyin}</p>
        </div>
        {!receipt && <div className="order-tools">
          <button onClick={()=>speakChinese(order.hanzi)}><Volume2 size={16}/>Nghe</button>
          {short ? <button onClick={advance}>Bỏ qua đơn</button> :
            <button disabled={hint} onClick={()=>setHint(true)} title="Xem nghĩa sẽ mất tiền boa"><Eye size={16}/>Xem nghĩa</button>}
        </div>}
        <p role="status" className="sale-message">{hint && !receipt && !message && !ready ? order.meaning+" Không có boa." : prompt}</p>
      </div>
    </> : <div className="store-rest"><button className="game-button" onClick={()=>setOpen(true)}>Mở cửa đón khách</button></div>}
  </section>;
}
