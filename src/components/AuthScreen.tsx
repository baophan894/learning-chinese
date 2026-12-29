"use client";

import React, { useState } from "react";
import { UserCheck, Lock, User, Play } from "lucide-react";
import { loginDemoUser, loginUser, registerUser, UserProfile } from "@/lib/store";
import { playClickSound, playSuccessSound } from "@/lib/sound";
import { ChefPandaSprite } from "./assets/CharacterSprite2D";
import { LanternSVG } from "./assets/DishArt2D";

interface AuthScreenProps {
  onLogin: (user: UserProfile) => void;
}

export default function AuthScreen({ onLogin }: AuthScreenProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [shopName, setShopName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    playClickSound();

    if (mode === "login") {
      const res = loginUser(username, password);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      playSuccessSound();
      onLogin(res.user);
    } else {
      const res = registerUser(username, displayName, shopName, password);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      playSuccessSound();
      onLogin(res.user);
    }
  };

  const handleDemo = () => {
    playSuccessSound();
    onLogin(loginDemoUser());
  };

  return (
    <div className="min-h-[100dvh] flex items-center justify-center p-4 sm:p-8 bg-gradient-to-b from-[#FCE7C3] via-[#F3DFB8] to-[#D9B88C] relative overflow-hidden">
      {/* Decorative Chinatown Lanterns */}
      <div className="pointer-events-none absolute top-0 left-8 animate-float-slow">
        <LanternSVG className="w-12 h-16" />
      </div>
      <div className="pointer-events-none absolute top-0 right-8 animate-float-slow" style={{ animationDelay: "0.8s" }}>
        <LanternSVG className="w-12 h-16" />
      </div>

      {/* Centered Paper & Ink Modal with Red-Gold Calligraphy Signboard */}
      <div className="relative w-full max-w-4xl pt-6">
        {/* Top Calligraphy Signboard */}
        <div className="mx-auto w-max px-8 py-2 rounded-2xl signboard-red text-center relative z-20 -mb-5">
          <p className="font-hanzi text-2xl sm:text-3xl font-black tracking-widest">
            唐人街小卖部
          </p>
        </div>

        <div className="paper-card p-6 sm:p-10 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Mascot & Pitch */}
          <div className="lg:col-span-5 flex flex-col items-center text-center space-y-4">
            <div className="w-44 h-44 rounded-3xl bg-[#FCE7C3] border-[2.5px] border-[#4A2E22] flex flex-col items-center justify-center relative shadow-[0_4px_0_#4A2E22]">
              <div className="animate-float-slow">
                <ChefPandaSprite mood="happy" className="w-32 h-32" />
              </div>
              <span className="absolute -bottom-3 right-3 text-3xl">🐱</span>
            </div>

            <div className="space-y-1.5">
              <span className="inline-block px-3 py-1 rounded-full bg-[#CDEFE2] border-2 border-[#4A2E22] text-[11px] font-extrabold text-[#00875F]">
                GAME HỌC TIẾNG TRUNG 2D
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-[#4A2E22] leading-tight">
                Phố Tàu Làm Giàu
              </h1>
              <p className="text-xs sm:text-sm text-[#6B4A3A] font-medium">
                Mở tiệm tạp hoá & quán ăn ở Phố Tàu, bán hàng cho khách bằng chữ Hán và luyện 5 minigame!
              </p>
            </div>
          </div>

          {/* Right: Login / Register Form */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#FCE7C3] border-2 border-[#4A2E22]">
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setMode("login");
                  setError("");
                }}
                className={`py-2 rounded-xl text-xs font-extrabold transition ${
                  mode === "login"
                    ? "bg-[#D83232] text-white border-2 border-[#4A2E22] shadow-[0_2px_0_#4A2E22]"
                    : "text-[#6B4A3A]"
                }`}
              >
                Đã có tiệm? Đăng nhập
              </button>
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setMode("register");
                  setError("");
                }}
                className={`py-2 rounded-xl text-xs font-extrabold transition ${
                  mode === "register"
                    ? "bg-[#D83232] text-white border-2 border-[#4A2E22] shadow-[0_2px_0_#4A2E22]"
                    : "text-[#6B4A3A]"
                }`}
              >
                Mở tiệm mới (Đăng ký)
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="relative">
                <User className="w-4 h-4 text-[#6B4A3A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Tên đăng nhập (vd: tieulong)"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border-2 border-[#4A2E22] text-sm font-semibold text-[#4A2E22] placeholder:text-[#6B4A3A]/60 focus:outline-none focus:ring-2 focus:ring-[#00BB86]"
                />
              </div>

              {mode === "register" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Tên chủ quán (vd: Minh Anh)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#4A2E22] text-sm font-semibold text-[#4A2E22] placeholder:text-[#6B4A3A]/60 focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder="Tên tiệm (vd: Tiệm Bánh Bao)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#4A2E22] text-sm font-semibold text-[#4A2E22] placeholder:text-[#6B4A3A]/60 focus:outline-none"
                  />
                </div>
              )}

              <div className="relative">
                <Lock className="w-4 h-4 text-[#6B4A3A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mật khẩu"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border-2 border-[#4A2E22] text-sm font-semibold text-[#4A2E22] placeholder:text-[#6B4A3A]/60 focus:outline-none focus:ring-2 focus:ring-[#00BB86]"
                />
              </div>

              {error && (
                <div className="rounded-xl bg-[#FEE2E2] border-2 border-[#D83232] px-3 py-2 text-xs font-bold text-[#9E1F1F]">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="ink-btn-mint w-full py-3 rounded-full font-extrabold text-sm flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{mode === "login" ? "Vào Tiệm Ngay" : "Khai Trương & Nhận ¥120"}</span>
              </button>
            </form>

            <button
              type="button"
              onClick={handleDemo}
              className="ink-btn-cream w-full py-2.5 rounded-full font-extrabold text-xs flex items-center justify-center gap-2"
            >
              <UserCheck className="w-4 h-4 text-[#00875F]" />
              <span>Chơi Thử Ngay (Tài khoản Demo — Có sẵn ¥260)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
