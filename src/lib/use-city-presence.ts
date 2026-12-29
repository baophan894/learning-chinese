"use client";

import { useEffect, useRef, useState } from "react";
import type { Appearance } from "@/components/assets/CityArt";
import type { Facing, Point, Presence } from "./city-map";

export type LocalPresence = Point & {
  name: string;
  appearance: Appearance;
  facing: Facing;
  walking: boolean;
  wave: boolean;
};

export function useCityPresence(read: () => LocalPresence) {
  const peers = useRef<Presence[]>([]);
  const [connection, setConnection] = useState<"connecting" | "online" | "offline">("connecting");
  useEffect(() => {
    const id = crypto.randomUUID();
    const token = crypto.randomUUID();
    const controller = new AbortController();
    let busy = false;
    let disposed = false;
    const sync = async () => {
      if (busy || disposed || document.hidden) return;
      busy = true;
      try {
        const response = await fetch("/api/presence", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, token, ...read() }), signal: controller.signal,
        });
        if (!response.ok) throw new Error("Presence unavailable");
        const data: { peers: Presence[] } = await response.json();
        if (!disposed) { peers.current = data.peers; setConnection("online"); }
      } catch {
        if (!disposed) { peers.current = []; setConnection("offline"); }
      } finally { busy = false; }
    };
    void sync();
    const timer = window.setInterval(() => void sync(), 900);
    const leave = () => {
      void fetch(`/api/presence?id=${id}`, {
        method: "DELETE", headers: { "x-presence-token": token }, keepalive: true,
      }).catch(() => {});
    };
    window.addEventListener("pagehide", leave);
    return () => {
      disposed = true;
      controller.abort();
      window.clearInterval(timer);
      window.removeEventListener("pagehide", leave);
      leave();
    };
  }, [read]);
  return { peers, connection };
}
