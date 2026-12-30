"use client";

import { useCallback, useEffect, useMemo, useState, type CSSProperties } from "react";
import { ArrowLeft, Eye, RefreshCw, Settings, Star, TrendingUp, Volume2 } from "lucide-react";
import { MENU_DISHES } from "@/data/shopData";
import { SHOP_SHELF_ITEMS, orderLines, saleReward, type ShelfItem } from "@/data/shelf";
import type { UserProfile } from "@/lib/store";
import { playClickSound, playCoinSound, playErrorSound, speakChinese } from "@/lib/sound";
import { ShopGoods } from "./assets/ShopGoods";
import { PlayerArt, type Appearance } from "./assets/CityArt";
import { SoundButton } from "./GameWelcome";
import "./shop.css";

const names = ["小雨","马老师","老陈","小美","张先生"];
const guests: Appearance[] = [
  {gender:"female",skin:0,hair:0,style:4,outfit:0,accessory:0},
  {gender:"female",skin:2,hair:1,style:0,outfit:2,accessory:1},
  {gender:"male",skin:2,hair:5,style:2,outfit:1,accessory:0},
  {gender:"female",skin:1,hair:2,style:1,outfit:3,accessory:3},
  {gender:"male",skin:1,hair:1,style:1,outfit:4,accessory:0},
];
const sections = [
  { key:"hot", cn:"热卖", vi:"Bán chạy" },
  { key:"new", cn:"新货", vi:"Hàng mới" },
  { key:"cold", cn:"冷饮", vi:"Đồ lạnh" },
] as const;
type Item = ShelfItem & { xp?: number; special?: boolean };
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

export default function ShopInterior2D({user,onUpdateUser,onOpenUpgrades,onExit,onLibrary,onMenu}:{
  user:UserProfile;
  onUpdateUser:(fn:(p:UserProfile)=>UserProfile)=>void;
  onOpenUpgrades:()=>void;
  onExit:()=>void;
  onLibrary:()=>void;
  onMenu:()=>void;
}) {
  const items = useMemo<Item[]>(() => {
    const specials = MENU_DISHES.filter(d => user.unlockedDishes.includes(d.id));
    // The third row holds two dishes. Move the melon to the fridge when all three hot dishes are stocked.
    const hotDishes = ["baozi","jiaozi","kaoya"];
    const moveMelon = hotDishes.every(id => user.unlockedDishes.includes(id));
    const stock = SHOP_SHELF_ITEMS.map(i => moveMelon && i.id === "xigua"
      ? {...i, shelf:"cold" as const} : i);
    return [...stock, ...specials.map((d):Item => ({
      ...d, id: "dish:"+d.id, special:true, xp:d.xpReward,
      measureWord:d.id==="cha" || d.id==="naicha" ? "杯" : d.id==="miantiao" ? "碗" : "份",
      shelf:d.id==="naicha" ? "cold" : hotDishes.includes(d.id) ? "hot" : "new",
    }))];
  },[user.unlockedDishes]);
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
    <header className="store-hud">
      <div><span><b>元</b> ¥{user.coins}</span>
        <span title="Chuỗi ngày chơi" lang="zh-CN">第{user.streak}天</span>
        <button onClick={onLibrary}><b lang="zh-CN">学</b>{user.masteredWords.length} từ</button>
        <span title="Uy tín"><Star fill="#eca920" stroke="#99620c" size={17}/>{user.reputation}</span>
      </div>
      <div>
        <span><ShiftClock open={open} speed={speed}/> · Đã bán {sold}/{target}</span>
        <button onClick={()=>setSpeed(speed===3?1:speed+1)} title="Tốc độ ca bán hàng" aria-label={`Tốc độ ×${speed}`}>×{speed}</button>
        <button className="shop-menu" aria-label="Cài đặt" onClick={onMenu}><Settings size={19}/></button>
        <SoundButton/>
      </div>
    </header>
    <div className="shop-stage">
      <div className="shop-actions">
        <button disabled={!!receipt} onClick={()=>setOpen(!open)} aria-label={open ? "打烊 Đóng cửa" : "开店 Mở cửa"}>
          <strong lang="zh-CN">{open ? "打烊" : "开店"}</strong><b>{open ? "Đóng cửa" : "Mở cửa"}</b>
        </button>
        <button aria-label="Nhập đầy kệ" title="Nhập đầy kệ" disabled={!!receipt} onClick={()=>{
          onUpdateUser(p=>({...p,stock:{}})); setMessage("Đã nhập đầy kệ."); playCoinSound();
        }}><RefreshCw size={16}/><span>Nhập đầy kệ</span></button>
        <button aria-label="Nâng cấp" title="Nâng cấp" onClick={onOpenUpgrades}><TrendingUp size={16}/><span>Nâng cấp</span></button>
      </div>
      <svg className="garland" aria-hidden="true" viewBox="0 0 1000 100" preserveAspectRatio="none">
        <path d="M0 15 Q180 60 500 18 Q760 56 1000 12" fill="none" stroke="#59837e" strokeWidth="4"/>
        {[343,897].map(x=><g key={x} stroke="#503223" strokeWidth="3">
          <path d={`M${x} 32 v15`}/><ellipse cx={x} cy="56" rx="11" ry="17" fill="#ffc94d"/>
        </g>)}
      </svg>
      <div className="fu" aria-hidden="true"><span>福</span></div>
      <div className="shop-floor"/>
      <div className="shelf">
        {sections.map(({key,cn,vi})=><section className={`rack ${key}`} key={key} aria-label={vi}>
          <h3><span lang="zh-CN">{cn}</span> · {vi}</h3>
          <div className="rack-stock">
            {items.filter(item=>item.shelf===key).map(item=>{
              const count = available(item) - (!receipt && item.id===order.item.id ? packed : 0);
              return <button key={item.id} data-empty={!count} disabled={!open || !!receipt || !!ready || short || !count}
                title={item.meaning} onClick={()=>pick(item)}>
                <span className="goods">
                  <ShopGoods id={item.id}/>
                  {count>1 && key!=="cold" && <ShopGoods id={item.id}/>}
                  <small>×{count}</small>
                </span>
                <span className="shelf-label" lang="zh-CN">{item.hanzi}</span>
              </button>;
            })}
          </div>
        </section>)}
      </div>
      <div className="checkout">
        <svg className="cashier" viewBox="0 0 100 100" aria-label="Chủ tiệm" role="img"><PlayerArt appearance={user.appearance}/></svg>
        <div className="counter"><h2 title={user.shopName}>{user.shopName}</h2></div>
        <button className="register" disabled={!ready || !open} onClick={checkout}
          aria-label={ready && open ? `Tính tiền · Thu ¥${gain.coins}` : "Tính tiền"}>
          <span>{receipt ? "Đã thu" : ready && open ? `Thu ¥${gain.coins}` : "¥ ----"}</span>
          <i/><i/><i/>
        </button>
        <div className="tray" role="group" aria-label={`Khay hàng, đã lấy ${packed} trên ${order.qty}`}>
          {open && !receipt && Array.from({length:packed},(_,i)=><ShopGoods id={order.item.id} key={i}/>)}
          {receipt && <span>元</span>}
        </div>
      </div>
      <button className="shop-exit hud-back" onClick={onExit} aria-label="出口 Ra phố"><ArrowLeft/><span lang="zh-CN">出口</span></button>
      {open ? <>
        <Shopper index={order.next} key={`wait-${order.next}`} className="waiting-guest"/>
        <Shopper index={order.guest} key={order.guest} className={`customer${receipt ? " leaving" : ""}`}/>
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
    </div>
  </section>;
}
