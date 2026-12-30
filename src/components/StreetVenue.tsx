import { CITY_NPCS, CITY_SHOPS, type CityShopId } from "@/lib/city-map";
import { PlayerArt } from "./assets/CityArt";
import "./venues.css";

const hosts = {
  bakery: "baker", noodles: "cook", tailor: "tailor", lanterns: "lantern-maker",
  wholesale: "merchant", tea_games: "tea-uncle", library: "teacher",
};

export function Shopkeeper({venue}: {venue: keyof typeof hosts}) {
  const host = CITY_NPCS.find(n => n.id === hosts[venue])!;
  return <svg className="shopkeeper" role="img" aria-label={host.name} viewBox="0 0 100 100">
    <PlayerArt appearance={host.appearance}/>
  </svg>;
}

export function ShopName({venue}: {venue: CityShopId}) {
  const shop = CITY_SHOPS.find(s => s.id === venue)!;
  return <h1 className="shop-nameplate"><span lang="zh-CN">{shop.cn}</span>{shop.title}</h1>;
}
