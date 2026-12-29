"use client";

import { SHOP_TIERS } from "@/data/shopData";
import type { Appearance } from "@/components/assets/CityArt";

export interface UserProfile {
  username: string;
  displayName: string;
  shopName: string;
  avatar: string;
  appearance?: Appearance;
  tutorialComplete?: boolean;
  cityWords?: string[];
  stock?: Record<string,number>;
  stockedIds?: string[];
  reviewed?: string[];
  dailyStart?: { customersServed: number; gamesPlayed: number; coinsEarned: number };
  dailyWords?: string[];
  passwordHash: string;
  coins: number;
  gems: number;
  xp: number;
  reputation: number;
  streak: number;
  lastActiveDate: string;
  unlockedDishes: string[];
  purchasedUpgrades: string[];
  masteredWords: string[];
  claimedQuests: string[];
  stats: {
    customersServed: number;
    gamesPlayed: number;
    coinsEarned: number;
    bestCombo: number;
  };
}

const ACCOUNTS_KEY = "photau_accounts_v1";
const SESSION_KEY = "photau_current_user_v1";
const GUEST_KEY = "photau_last_guest_v1";

function todayStr(): string {
  const date = new Date();
  return new Date(date.getTime() - date.getTimezoneOffset()*60000).toISOString().slice(0, 10);
}

export function createInitialProfile(
  username: string,
  displayName: string,
  shopName: string,
  password: string
): UserProfile {
  return {
    username: username.trim().toLowerCase(),
    displayName: displayName.trim() || "Chủ Quán Mới",
    shopName: shopName.trim() || "Quán Bánh Bao Phố Tàu",
    avatar: "🐼",
    passwordHash: btoa(unescape(encodeURIComponent(password))),
    coins: 120,
    gems: 15,
    xp: 40,
    reputation: 25,
    streak: 1,
    lastActiveDate: todayStr(),
    unlockedDishes: ["baozi", "cha"],
    purchasedUpgrades: [],
    masteredWords: ["baozi", "nihao"],
    claimedQuests: [],
    dailyStart: { customersServed: 0, gamesPlayed: 0, coinsEarned: 120 },
    stats: {
      customersServed: 0,
      gamesPlayed: 0,
      coinsEarned: 120,
      bestCombo: 0,
    },
  };
}

export function getShopTier(reputation: number) {
  let current = SHOP_TIERS[0];
  for (const tier of SHOP_TIERS) {
    if (reputation >= tier.minRep) {
      current = tier;
    }
  }
  const next = SHOP_TIERS.find((t) => t.level === current.level + 1) || null;
  return { current, next };
}

export function loadAllAccounts(): Record<string, UserProfile> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveAccount(profile: UserProfile) {
  if (typeof window === "undefined") return;
  const accounts = loadAllAccounts();
  accounts[profile.username] = profile;
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

export function getCurrentSessionUser(): UserProfile | null {
  if (typeof window === "undefined") return null;
  const username = localStorage.getItem(SESSION_KEY);
  if (!username) return null;
  const accounts = loadAllAccounts();
  const user = accounts[username];
  if (!Object.hasOwn(accounts, username) || !user) return null;

  return startDay(user);
}

export function startDay(user: UserProfile): UserProfile {
  const today = todayStr();
  if (user.lastActiveDate === today) return user;
  const days = (Date.parse(today)-Date.parse(user.lastActiveDate))/86400000;
  return {
    ...user, streak: days === 1 ? user.streak+1 : 1, lastActiveDate: today,
    claimedQuests: [], dailyStart: { ...user.stats }, dailyWords: [],
  };
}

export function loginUser(
  username: string,
  password: string
): { ok: true; user: UserProfile } | { ok: false; error: string } {
  const key = username.trim().toLowerCase();
  const accounts = loadAllAccounts();
  const user = accounts[key];
  if (!Object.hasOwn(accounts,key) || !user) {
    return { ok: false, error: "Tài khoản chưa tồn tại. Hãy đăng ký hoặc dùng Chơi Thử!" };
  }
  const hash = btoa(unescape(encodeURIComponent(password)));
  if (user.passwordHash !== hash) {
    return { ok: false, error: "Mật khẩu không chính xác." };
  }
  localStorage.setItem(SESSION_KEY, key);
  return { ok: true, user: getCurrentSessionUser() || user };
}

export function registerUser(
  username: string,
  displayName: string,
  shopName: string,
  password: string
): { ok: true; user: UserProfile } | { ok: false; error: string } {
  const key = username.trim().toLowerCase();
  if (key.length < 3) {
    return { ok: false, error: "Tên đăng nhập phải có ít nhất 3 ký tự." };
  }
  if (password.length < 4) {
    return { ok: false, error: "Mật khẩu phải có ít nhất 4 ký tự." };
  }
  const accounts = loadAllAccounts();
  if (accounts[key]) {
    return { ok: false, error: "Tên đăng nhập đã được sử dụng." };
  }
  const profile = createInitialProfile(key, displayName, shopName, password);
  saveAccount(profile);
  localStorage.setItem(SESSION_KEY, key);
  return { ok: true, user: profile };
}

export function loginDemoUser(): UserProfile {
  const demoKey = "demo_chuquan";
  const accounts = loadAllAccounts();
  if (!accounts[demoKey]) {
    const demo = createInitialProfile(
      demoKey,
      "Tiểu Long",
      "Lẩu & Bánh Bao Phố Tàu",
      "demo1234"
    );
    demo.coins = 260;
    demo.gems = 25;
    demo.xp = 180;
    demo.reputation = 140;
    demo.streak = 5;
    demo.unlockedDishes = ["baozi", "cha", "miantiao"];
    demo.purchasedUpgrades = ["lanterns"];
    demo.stats = {
      customersServed: 3,
      gamesPlayed: 1,
      coinsEarned: 260,
      bestCombo: 4,
    };
    saveAccount(demo);
  }
  localStorage.setItem(SESSION_KEY, demoKey);
  return getCurrentSessionUser()!;
}

export function logoutUser() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(SESSION_KEY);
}

export function startNewGame(displayName: string, appearance: Appearance): UserProfile {
  const key = `guest_${crypto.randomUUID()}`;
  const profile = createInitialProfile(key, displayName, "Tiệm của bạn", crypto.randomUUID());
  profile.appearance = appearance;
  profile.tutorialComplete = false;
  profile.coins = 0;
  profile.gems = 0;
  profile.xp = 0;
  profile.reputation = 0;
  profile.masteredWords = [];
  profile.stats.coinsEarned = 0;
  profile.dailyStart = { ...profile.stats };
  saveAccount(profile);
  localStorage.setItem(SESSION_KEY, key);
  localStorage.setItem(GUEST_KEY, key);
  return profile;
}

export function resumeGuestGame(): UserProfile | null {
  if (typeof window === "undefined") return null;
  const key = localStorage.getItem(GUEST_KEY);
  if (!key || !loadAllAccounts()[key]) return null;
  localStorage.setItem(SESSION_KEY, key);
  return getCurrentSessionUser();
}

export function hasGuestGame(): boolean {
  if (typeof window === "undefined") return false;
  const key = localStorage.getItem(GUEST_KEY);
  return !!key && !!loadAllAccounts()[key];
}
