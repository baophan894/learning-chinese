import type { Appearance } from "@/components/assets/CityArt";

export const CITY_WIDTH = 6260;
export const HOME_X = 1940;
export const GROUND_BACK = 550;
export const GROUND_FRONT = 800;

export const CITY_SHOPS = [
  { id: "tea_games", x: 400, title: "Quán trà", cn: "茶馆", color: "#54857d", accent: "#c54837", kind: "tea" },
  { id: "bakery", x: 1170, title: "Tiệm bánh", cn: "糕饼屋", color: "#a85e43", accent: "#dfad54", kind: "bakery" },
  { id: "my_shop", x: 1940, title: "Tiệm của bạn", cn: "小卖部", color: "#568780", accent: "#c83a32", kind: "shop" },
  { id: "wholesale", x: 2710, title: "Chợ sỉ", cn: "批发市场", color: "#aa694c", accent: "#d79337", kind: "market" },
  { id: "noodles", x: 3480, title: "Quán mì", cn: "面馆", color: "#58777c", accent: "#c83a32", kind: "noodles" },
  { id: "library", x: 4250, title: "Sổ từ", cn: "生词楼", color: "#657d95", accent: "#c99c50", kind: "books" },
  { id: "tailor", x: 5020, title: "Tiệm may", cn: "裁缝铺", color: "#8e6880", accent: "#c94d42", kind: "tailor" },
  { id: "lanterns", x: 5790, title: "Tiệm đèn", cn: "灯笼铺", color: "#8e7450", accent: "#c83a32", kind: "lanterns" },
] as const;
export type CityShopId = typeof CITY_SHOPS[number]["id"];

export const CITY_NPCS = [
  { id: "tea-uncle", name: "Chú Trà", x: 530, y: 594, range: 105, appearance: { gender: "male", skin: 2, hair: 5, style: 3, outfit: 1, accessory: 1 }, line: "请喝茶。", pinyin: "Qǐng hē chá.", meaning: "Mời uống trà." },
  { id: "baker", name: "Cô Bánh", x: 1250, y: 743, range: 100, appearance: { gender: "female", skin: 1, hair: 2, style: 4, outfit: 4, accessory: 2 }, line: "这是包子。", pinyin: "Zhè shì bāozi.", meaning: "Đây là bánh bao." },
  { id: "cat", name: "Mèo Thần Tài", x: 1630, y: 610, range: 65, appearance: { gender: "female", skin: 0, hair: 0, style: 0, outfit: 0, accessory: 0 }, line: "你好！", pinyin: "Nǐ hǎo!", meaning: "Xin chào!" },
  { id: "flower-seller", name: "Bà Hoa", x: 2180, y: 740, range: 78, appearance: { gender: "female", skin: 2, hair: 5, style: 0, outfit: 3, accessory: 1 }, line: "花很漂亮。", pinyin: "Huā hěn piàoliang.", meaning: "Hoa rất đẹp." },
  { id: "student", name: "Bé Linh", x: 1770, y: 582, range: 48, appearance: { gender: "female", skin: 1, hair: 1, style: 4, outfit: 2, accessory: 0 }, line: "你好吗？", pinyin: "Nǐ hǎo ma?", meaning: "Bạn khỏe không?" },
  { id: "merchant", name: "Chú Lão Bàng", x: 2800, y: 620, range: 120, appearance: { gender: "male", skin: 3, hair: 0, style: 3, outfit: 2, accessory: 2 }, line: "欢迎光临。", pinyin: "Huānyíng guānglín.", meaning: "Hoan nghênh quý khách." },
  { id: "cook", name: "Anh Mì", x: 3550, y: 720, range: 95, appearance: { gender: "male", skin: 1, hair: 1, style: 5, outfit: 0, accessory: 0 }, line: "你想吃什么？", pinyin: "Nǐ xiǎng chī shénme?", meaning: "Bạn muốn ăn gì?" },
  { id: "teacher", name: "Cô Minh", x: 4300, y: 592, range: 110, appearance: { gender: "female", skin: 2, hair: 0, style: 2, outfit: 3, accessory: 1 }, line: "一起学习。", pinyin: "Yìqǐ xuéxí.", meaning: "Cùng học nhé." },
  { id: "tailor", name: "Cô Lan", x: 5080, y: 656, range: 100, appearance: { gender: "female", skin: 0, hair: 4, style: 1, outfit: 2, accessory: 3 }, line: "很漂亮。", pinyin: "Hěn piàoliang.", meaning: "Rất đẹp." },
  { id: "lantern-maker", name: "Bác Đèn", x: 5810, y: 605, range: 100, appearance: { gender: "male", skin: 4, hair: 5, style: 3, outfit: 4, accessory: 1 }, line: "灯笼很亮。", pinyin: "Dēnglong hěn liàng.", meaning: "Đèn lồng rất sáng." },
] satisfies { id: string; name: string; x: number; y: number; range: number; appearance: Appearance; line: string; pinyin: string; meaning: string }[];

export type Facing = "left" | "right" | "up" | "down";
export type Point = { x: number; y: number };
export const clampGround = (p: Point): Point => ({
  x: Math.max(40, Math.min(CITY_WIDTH - 40, p.x)),
  y: Math.max(GROUND_BACK + 8, Math.min(GROUND_FRONT, p.y)),
});
export const depthScale = (y: number) => .88 + (y - GROUND_BACK) / (GROUND_FRONT - GROUND_BACK) * .36;

export type Presence = {
  id: string;
  name: string;
  x: number;
  y: number;
  facing: Facing;
  walking: boolean;
  appearance: Appearance;
  waveUntil: number;
};
