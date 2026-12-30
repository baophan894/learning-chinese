import type { ReactNode } from "react";

const teaBox = <><rect x="9" y="6" width="30" height="38" rx="3" fill="#256959"/><path d="M9 6 H39 V13 H9Z" fill="#f3bc50"/><circle cx="24" cy="28" r="11" fill="#fff2d1"/><text x="24" y="33" textAnchor="middle" fontWeight="900" stroke="none" fill="#316455" fontSize="14">茶</text></>;
const roll = <><path d="M5 31 Q3 20 14 16 L24 10 L34 16 Q45 20 43 31 Q42 38 24 38 Q6 38 5 31Z" fill="#fffae6"/><path d="M16 24 Q16 18 24 11 L31 22 M7 31 Q24 38 41 31" stroke="#cc9659" fill="none"/></>;
const cup = <><path d="M35 22 Q47 19 44 28 Q44 33 34 34" fill="#fff"/><path d="M5 18 L7 30 Q8 42 21 42 Q35 42 36 29 L37 18Z" fill="#fff"/><ellipse cx="21" cy="18" rx="16" ry="4" fill="#774023"/></>;
const milkTea = <><path d="M27 15 L34 2" strokeWidth="4"/><path d="M9 14 H39 L35 44 H13Z" fill="#e0a25f"/><rect x="7" y="11" width="34" height="6" rx="2" fill="#fff7ea"/><path d="M16 23 H32" stroke="#fff"/>{[18,24,30].map(x=><circle key={x} cx={x} cy="38" r="2" fill="#502f26"/>)}</>;
const noodles = <><path d="M23 24 L38 3 M27 24 L45 7" fill="none"/><ellipse cx="24" cy="25" rx="20" ry="7" fill="#f8ca55"/><path d="M4 25 Q24 32 44 25 Q41 42 24 42 Q7 42 4 25Z" fill="#eaf5fe"/><path d="M8 32 Q24 39 40 32" fill="none" stroke="#397999"/><path d="M12 24 L16 18 L22 23 M27 23 L32 18 L36 23" fill="#b05e34"/></>;
const steam = <path d="M12 13 Q16 10 12 6 M21 11 Q24 7 21 3" stroke="#a45127" fill="none"/>;
const ice = <><rect x="13" y="18" width="9" height="9" rx="2" fill="#c0f2ff"/><rect x="25" y="23" width="8" height="8" rx="2" fill="#c0f2ff"/></>;
const leaf = <><path d="M23 16 Q24 6 29 4" fill="none"/><path d="M26 10 Q34 2 39 8 Q33 14 26 10Z" fill="#78b553"/></>;
const goods:Record<string, ReactNode> = {
  pingguo:<>{leaf}<path d="M24 15 C9 5 0 23 9 37 Q15 48 24 43 Q33 48 39 37 C48 23 39 5 24 15Z" fill="#e95746"/><path d="M12 25 Q12 19 18 19" fill="none" stroke="#fff9df"/></>,
  xigua:<><path d="M2 15 H46 A22 22 0 0 1 2 15Z" fill="#72b965"/><path d="M8 15 H40 A16 16 0 0 1 8 15Z" fill="#f56154"/><path d="M16 19 V21 M24 23 V25 M32 19 V21"/></>,
  chengzi:<>{leaf}<circle cx="24" cy="28" r="17" fill="#ff9221"/><path d="M13 25 Q14 20 19 19" stroke="#fff9da" fill="none"/></>,
  xiangjiao:<><path d="M6 10 L12 8 Q18 34 41 34 L43 38 Q16 45 6 10Z" fill="#f6c142"/><path d="M5 7 L10 5 L13 11 L7 13Z" fill="#bc804c"/></>,
  cha:teaBox, baozi:roll, miantiao:noodles,
  shui:<><path d="M18 9 H30 V15 L34 20 V41 Q34 44 31 44 H17 Q14 44 14 41 V20 L18 15Z" fill="#cff5ff"/><path d="M14 24 H34 V35 H14Z" fill="#56bbd0"/><rect x="17" y="5" width="14" height="6" rx="1" fill="#58bdd5"/></>,
  kafei:<>{cup}{steam}</>,
  niunai:<><path d="M11 16 L17 5 H32 L38 16 V44 H11Z" fill="#fff"/><path d="M11 16 H38 M17 5 L24 16"/><path d="M11 24 H38 V37 H11Z" fill="#138861"/><text x="24" y="34" fill="white" stroke="none" fontSize="10" textAnchor="middle">牛奶</text></>,
  naicha:milkTea,
  "dish:baozi":<>{roll}<path d="M5 31 Q24 38 43 31 V40 Q24 49 5 40Z" fill="#dea55e"/>{steam}</>,
  "dish:cha":<>{cup}<ellipse cx="21" cy="18" rx="16" ry="4" fill="#92b855"/>{steam}</>,
  "dish:miantiao":<>{noodles}{steam}<path d="M8 32 Q24 39 40 32" fill="none" stroke="#cb3c2c"/></>,
  "dish:naicha":<>{milkTea}{ice}</>,
  "dish:jiaozi":<><path d="M3 36 Q6 24 10 23 L11 18 L16 17 L20 12 L25 15 L31 14 L34 19 L39 20 L45 35 Q38 41 25 36 Q12 41 3 36Z" fill="#fff7d9"/><path d="M10 23 L15 29 M21 15 L22 24 M32 17 L30 26" fill="none"/></>,
  "dish:kaoya":<><ellipse cx="24" cy="37" rx="21" ry="5" fill="#fff6cb"/><path d="M29 26 Q28 9 35 6 Q43 4 44 12 H39 L38 29" fill="#ce612a"/><ellipse cx="22" cy="28" rx="16" ry="10" fill="#e47d38"/><path d="M11 24 Q18 32 24 28" fill="none"/></>,
  "dish:huoguo":<><path d="M4 22 L1 16 M44 22 L47 16 M13 42 H35"/><path d="M4 22 H44 Q44 39 24 39 Q4 39 4 22Z" fill="#d64533"/><ellipse cx="24" cy="21" rx="20" ry="6" fill="#ffab46"/>{steam}<path d="M12 20 L19 23 M26 22 L34 19" stroke="#a43423"/></>,
};

export function ShopGoods({id}: {id:string}) {
  return <svg viewBox="0 0 48 48" stroke="#4a3023" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    {goods[id]}
  </svg>;
}
