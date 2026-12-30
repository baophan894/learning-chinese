import type { MenuDish } from "./shopData";

export interface ShelfItem {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  price: number;
  measureWord: string;
  shelf: "left" | "right";
}

export const SHOP_SHELF_ITEMS: ShelfItem[] = [
  { id: "pingguo", hanzi: "苹果", pinyin: "píngguǒ", meaning: "Táo", price: 15, measureWord: "个", shelf: "left" },
  { id: "xigua", hanzi: "西瓜", pinyin: "xīguā", meaning: "Dưa hấu", price: 25, measureWord: "个", shelf: "left" },
  { id: "chengzi", hanzi: "橙子", pinyin: "chéngzi", meaning: "Cam", price: 18, measureWord: "个", shelf: "left" },
  { id: "baozi", hanzi: "包子", pinyin: "bāozi", meaning: "Bánh bao", price: 20, measureWord: "个", shelf: "left" },

  { id: "cha", hanzi: "茶", pinyin: "chá", meaning: "Trà", price: 30, measureWord: "盒", shelf: "right" },
  { id: "xiangjiao", hanzi: "香蕉", pinyin: "xiāngjiāo", meaning: "Chuối", price: 16, measureWord: "根", shelf: "left" },
  { id: "miantiao", hanzi: "牛肉面", pinyin: "niúròu miàn", meaning: "Mì bò", price: 45, measureWord: "碗", shelf: "left" },

  { id: "shui", hanzi: "水", pinyin: "shuǐ", meaning: "Nước", price: 10, measureWord: "瓶", shelf: "right" },
  { id: "kafei", hanzi: "咖啡", pinyin: "kāfēi", meaning: "Cà phê", price: 28, measureWord: "杯", shelf: "right" },
  { id: "niunai", hanzi: "牛奶", pinyin: "niúnǎi", meaning: "Sữa bò", price: 22, measureWord: "盒", shelf: "right" },
  { id: "naicha", hanzi: "奶茶", pinyin: "nǎichá", meaning: "Trà sữa", price: 35, measureWord: "杯", shelf: "right" },
];

export type Item = ShelfItem & { xp?: number; special?: boolean };

export function shopInventory(specials: MenuDish[]): Item[] {
  return [...SHOP_SHELF_ITEMS, ...specials.map((dish): Item => ({
    ...dish,
    id: "dish:" + dish.id,
    special: true,
    xp: dish.xpReward,
    measureWord: ["cha", "naicha"].includes(dish.id) ? "杯" : dish.id === "miantiao" ? "碗" : "份",
    shelf: ["baozi", "miantiao", "jiaozi"].includes(dish.id) ? "left" : "right",
  }))];
}

const measures: Record<string,[string,string]> = {
  个: ["ge","cái"], 盒: ["hé","hộp"], 根: ["gēn","quả"], 碗: ["wǎn","bát"],
  瓶: ["píng","chai"], 杯: ["bēi","ly"], 份: ["fèn","phần"],
};

export function orderLines(item: ShelfItem, qty: number) {
  const [sound,unit] = measures[item.measureWord];
  const one = ["个","份"].includes(item.measureWord) ? "yí" : "yì";
  const counter = ["pingguo","chengzi","xigua"].includes(item.id) ? "quả" : unit;
  return {
    hanzi: `我要${qty === 1 ? "一" : "两"}${item.measureWord}${item.hanzi}。`,
    pinyin: `Wǒ yào ${qty === 1 ? one : "liǎng"} ${sound} ${item.pinyin}.`,
    meaning: `Tôi muốn ${qty} ${counter} ${item.meaning.toLowerCase()}.`,
  };
}

export function saleReward(price: number, qty: number, upgrades: string[], vip: boolean, hint: boolean, baseXp = 15) {
  const has = (id:string) => upgrades.includes(id);
  const bonus = (has("lanterns") ? 15 : 0) + (has("tea_table") ? 25 : 0) + (has("master_wok") ? 20 : 0);
  const tip = hint ? 0 : (vip ? 20 : 8) + (has("steamer") ? 5 : 0);
  return {
    coins: Math.round(price * qty * (100+bonus)/100) + tip,
    xp: Math.round((baseXp + (hint ? 0 : 8)) * (has("master_wok") ? 1.35 : 1)),
    reputation: (hint ? 6 : 12) + (has("tea_table") ? 10 : 0),
  };
}
