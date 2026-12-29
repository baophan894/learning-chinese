"use client";

import { useEffect, useState } from "react";

// A seeded shuffle keeps React renders repeatable for the same game round.
export function shuffled<T>(items: readonly T[], seed: number): T[] {
  const result = [...items];
  let state = seed >>> 0;
  for (let i = result.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = Math.floor(state / 4294967296 * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function useGameSeed() {
  const [seed, setSeed] = useState(1);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setSeed(crypto.getRandomValues(new Uint32Array(1))[0]));
    return () => cancelAnimationFrame(frame);
  }, []);
  return seed;
}

export function textSeed(text: string) {
  return [...text].reduce((n, ch) => (Math.imul(n, 31) + ch.charCodeAt(0)) >>> 0, 1);
}
