"use client";

import React from "react";

interface DishArtProps {
  dishId: string;
  className?: string;
}

export function DishArt2D({ dishId, className = "w-12 h-12" }: DishArtProps) {
  switch (dishId) {
    case "pingguo": // 苹果 Táo
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path d="M32 15C32 10 36 7 39 7" stroke="#4A2E22" strokeWidth="3" strokeLinecap="round" />
          <path d="M33 13C38 9 44 11 43 16C39 17 35 16 33 13Z" fill="#00BB86" stroke="#4A2E22" strokeWidth="2.2" />
          <path
            d="M32 19C23 16 14 23 14 35C14 47 22 55 29 54C31 54 33 54 35 54C42 55 50 47 50 35C50 23 41 16 32 19Z"
            fill="#E03B3B"
            stroke="#4A2E22"
            strokeWidth="2.8"
          />
          <ellipse cx="23" cy="28" rx="3" ry="5" transform="rotate(-20 23 28)" fill="#FCA5A5" opacity="0.7" />
        </svg>
      );
    case "xigua": // 西瓜 Dưa hấu
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path d="M10 26C10 43 20 52 32 52C44 52 54 43 54 26H10Z" fill="#00BB86" stroke="#4A2E22" strokeWidth="2.8" />
          <path d="M14 26C14 40 22 47 32 47C42 47 50 40 50 26H14Z" fill="#FCE7C3" />
          <path d="M17 26C17 38 24 44 32 44C40 44 47 38 47 26H17Z" fill="#E03B3B" stroke="#4A2E22" strokeWidth="2" />
          <circle cx="25" cy="33" r="1.8" fill="#4A2E22" />
          <circle cx="32" cy="36" r="1.8" fill="#4A2E22" />
          <circle cx="39" cy="33" r="1.8" fill="#4A2E22" />
        </svg>
      );
    case "chengzi": // 橙子 Cam
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <circle cx="32" cy="35" r="19" fill="#FF8C1A" stroke="#4A2E22" strokeWidth="2.8" />
          <path d="M32 16C35 10 42 10 42 15C38 18 34 18 32 16Z" fill="#00BB86" stroke="#4A2E22" strokeWidth="2.2" />
          <circle cx="25" cy="28" r="2" fill="#FDE68A" />
        </svg>
      );
    case "xiangjiao": // 香蕉 Chuối
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path
            d="M14 42C24 48 44 42 50 18C52 14 48 12 45 15C39 33 25 38 15 36C11 35 10 40 14 42Z"
            fill="#F2C14E"
            stroke="#4A2E22"
            strokeWidth="2.8"
          />
          <rect x="46" y="11" width="5" height="5" rx="1" fill="#6B4A3A" stroke="#4A2E22" strokeWidth="2" />
        </svg>
      );
    case "shui": // 水 Nước suối
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <rect x="25" y="9" width="14" height="6" rx="2" fill="#38BDF8" stroke="#4A2E22" strokeWidth="2.4" />
          <path
            d="M24 15H40L43 24V52C43 54 41 56 39 56H25C23 56 21 54 21 52V24L24 15Z"
            fill="#E0F2FE"
            stroke="#4A2E22"
            strokeWidth="2.6"
          />
          <rect x="22" y="30" width="20" height="12" fill="#38BDF8" stroke="#4A2E22" strokeWidth="2" />
          <text x="32" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">水</text>
        </svg>
      );
    case "kafei": // 咖啡 Cà phê
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path d="M44 29H49C53 29 54 38 49 39H43" stroke="#4A2E22" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M18 25H44V42C44 48 39 52 31 52C23 52 18 48 18 42V25Z" fill="#FFF8EA" stroke="#4A2E22" strokeWidth="2.8" />
          <ellipse cx="31" cy="25" rx="13" ry="3.5" fill="#6B4A3A" stroke="#4A2E22" strokeWidth="2" />
          <path d="M25 17C24 14 27 12 25 9" stroke="#6B4A3A" strokeWidth="2" strokeLinecap="round" />
          <path d="M35 17C34 14 37 12 35 9" stroke="#6B4A3A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "niunai": // 牛奶 Sữa bò
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path d="M21 22L26 12H38L43 22V53H21V22Z" fill="#FFFFFF" stroke="#4A2E22" strokeWidth="2.6" />
          <path d="M21 22H43" stroke="#4A2E22" strokeWidth="2.4" />
          <rect x="24" y="30" width="16" height="12" rx="2" fill="#00BB86" stroke="#4A2E22" strokeWidth="1.8" />
          <text x="32" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">牛奶</text>
        </svg>
      );
    case "cha": // 茶 Hộp trà
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <rect x="19" y="16" width="26" height="36" rx="4" fill="#00875F" stroke="#4A2E22" strokeWidth="2.6" />
          <rect x="22" y="12" width="20" height="6" rx="2" fill="#F2C14E" stroke="#4A2E22" strokeWidth="2.4" />
          <circle cx="32" cy="35" r="9" fill="#FFF8EA" stroke="#4A2E22" strokeWidth="2" />
          <text x="32" y="39" textAnchor="middle" fill="#00875F" fontSize="11" fontWeight="bold">茶</text>
        </svg>
      );
    case "baozi": // 包子 Bánh bao
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <ellipse cx="32" cy="49" rx="22" ry="6" fill="#C98B55" stroke="#4A2E22" strokeWidth="2.4" />
          <path d="M16 44C16 30 24 22 32 22C40 22 48 30 48 44C48 47 16 47 16 44Z" fill="#FFF8EA" stroke="#4A2E22" strokeWidth="2.8" />
          <path d="M27 24L31 30M32 23L32 30M37 24L33 30" stroke="#4A2E22" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "miantiao": // 牛肉面 Mì bò
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path d="M11 31H53C53 45 44 53 32 53C20 53 11 45 11 31Z" fill="#D83232" stroke="#4A2E22" strokeWidth="2.8" />
          <ellipse cx="32" cy="31" rx="21" ry="6" fill="#F2C14E" stroke="#4A2E22" strokeWidth="2.4" />
          <path d="M18 31C23 27 28 34 33 30C38 27 43 33 46 30" stroke="#8A5A3B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M38 13L52 24" stroke="#4A2E22" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M43 10L55 20" stroke="#4A2E22" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case "naicha": // 奶茶 Trà sữa
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <path d="M36 9L32 22" stroke="#D83232" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M20 22H44L40 53H24L20 22Z" fill="#FCE7C3" stroke="#4A2E22" strokeWidth="2.6" />
          <ellipse cx="32" cy="22" rx="13" ry="3.5" fill="#FFF8EA" stroke="#4A2E22" strokeWidth="2.4" />
          <circle cx="28" cy="48" r="2.2" fill="#4A2E22" />
          <circle cx="33" cy="49" r="2.2" fill="#4A2E22" />
          <circle cx="37" cy="47" r="2.2" fill="#4A2E22" />
        </svg>
      );
    case "kaoya": // 烤鸭 Vịt quay
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none">
          <ellipse cx="32" cy="47" rx="23" ry="8" fill="#FFF8EA" stroke="#4A2E22" strokeWidth="2.5" />
          <ellipse cx="31" cy="39" rx="15" ry="9" fill="#C98B55" stroke="#4A2E22" strokeWidth="2.6" />
          <path d="M45 36L53 30" stroke="#FFF8EA" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
  }
}

export function LanternSVG({ className = "w-9 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 64" className={className} fill="none">
      <line x1="24" y1="0" x2="24" y2="9" stroke="#4A2E22" strokeWidth="2.5" />
      <rect x="16" y="8" width="16" height="4" rx="1.5" fill="#F2C14E" stroke="#4A2E22" strokeWidth="2" />
      <ellipse cx="24" cy="27" rx="16" ry="15" fill="#D83232" stroke="#4A2E22" strokeWidth="2.5" />
      <ellipse cx="24" cy="27" rx="8" ry="15" stroke="#9E1F1F" strokeWidth="1.5" />
      <rect x="16" y="41" width="16" height="4" rx="1.5" fill="#F2C14E" stroke="#4A2E22" strokeWidth="2" />
      <line x1="24" y1="45" x2="24" y2="60" stroke="#D83232" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
