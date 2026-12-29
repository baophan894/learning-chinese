"use client";

import React from "react";

export function ChefPandaSprite({
  mood = "idle",
  className = "w-24 h-24",
}: {
  mood?: "idle" | "happy" | "sad";
  className?: string;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      {/* Chef Hat */}
      <path
        d="M32 24C26 24 23 18 27 13C30 9 36 10 38 11C41 7 59 7 62 11C64 10 70 9 73 13C77 18 74 24 68 24V31H32V24Z"
        fill="#FFFFFF"
        stroke="#E2E8F0"
        strokeWidth="2"
      />
      <rect x="32" y="27" width="36" height="6" rx="2" fill="#F59E0B" />

      {/* Panda Ears */}
      <circle cx="29" cy="36" r="8" fill="#1C1917" />
      <circle cx="71" cy="36" r="8" fill="#1C1917" />

      {/* Head */}
      <ellipse cx="50" cy="52" rx="24" ry="21" fill="#FFFBEB" />

      {/* Eye Patches */}
      <ellipse cx="40" cy="50" rx="6.5" ry="5" transform="rotate(-15 40 50)" fill="#1C1917" />
      <ellipse cx="60" cy="50" rx="6.5" ry="5" transform="rotate(15 60 50)" fill="#1C1917" />

      {/* Eyes */}
      {mood === "happy" ? (
        <>
          <path d="M37 50C39 47 42 47 44 50" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M56 50C58 47 61 47 63 50" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="40" cy="49.5" r="2.2" fill="#FFFFFF" />
          <circle cx="60" cy="49.5" r="2.2" fill="#FFFFFF" />
        </>
      )}

      {/* Cheeks */}
      <ellipse cx="32" cy="57" rx="4" ry="2.2" fill="#FDA4AF" opacity="0.8" />
      <ellipse cx="68" cy="57" rx="4" ry="2.2" fill="#FDA4AF" opacity="0.8" />

      {/* Nose & Mouth */}
      <ellipse cx="50" cy="56" rx="3.2" ry="2" fill="#1C1917" />
      {mood === "sad" ? (
        <path d="M45 63C47 60 53 60 55 63" stroke="#1C1917" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M45 60C47.5 63 52.5 63 55 60" stroke="#1C1917" strokeWidth="2" strokeLinecap="round" />
      )}

      {/* Red Chinese Chef Jacket */}
      <path d="M26 73C26 68 37 66 50 66C63 66 74 68 74 73L78 95H22L26 73Z" fill="#DC2626" />
      <path d="M46 66L50 78L54 66" fill="#FDE68A" />
      <line x1="50" y1="74" x2="50" y2="95" stroke="#F59E0B" strokeWidth="2" />
    </svg>
  );
}

export function CustomerSprite2D({
  scenarioId,
  isVip,
  className = "w-24 h-24",
}: {
  scenarioId: string;
  isVip?: boolean;
  className?: string;
}) {
  const palette: Record<string, { shirt: string; hair: string; skin: string; hat?: string }> = {
    c1: { shirt: "#2563EB", hair: "#1C1917", skin: "#FDE68A", hat: "#1E40AF" },
    c2: { shirt: "#059669", hair: "#3F3F46", skin: "#FED7AA" },
    c3: { shirt: "#4F46E5", hair: "#18181B", skin: "#FDE68A" },
    c4: { shirt: "#DB2777", hair: "#7C2D12", skin: "#FFFBEB" },
    c5: { shirt: "#B45309", hair: "#27272A", skin: "#FDE68A" },
    c6: { shirt: "#0D9488", hair: "#1C1917", skin: "#FFFBEB" },
    c7: { shirt: "#7C3AED", hair: "#D4D4D8", skin: "#FED7AA" },
  };
  const p = palette[scenarioId] || palette.c1;

  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      {/* VIP Crown */}
      {isVip && (
        <path
          d="M34 22L38 10L50 17L62 10L66 22H34Z"
          fill="#FBBF24"
          stroke="#F59E0B"
          strokeWidth="1.5"
        />
      )}

      {/* Hair Back */}
      <circle cx="50" cy="44" r="21" fill={p.hair} />

      {/* Face */}
      <ellipse cx="50" cy="48" rx="18" ry="18" fill={p.skin} />

      {/* Bangs */}
      <path d="M32 42C36 33 64 33 68 42C60 38 40 38 32 42Z" fill={p.hair} />

      {/* Eyes */}
      <circle cx="43" cy="49" r="2.4" fill="#1C1917" />
      <circle cx="57" cy="49" r="2.4" fill="#1C1917" />
      <circle cx="43.8" cy="48.2" r="0.8" fill="#FFFFFF" />
      <circle cx="57.8" cy="48.2" r="0.8" fill="#FFFFFF" />

      {/* Smile */}
      <path d="M45 56C47.5 59 52.5 59 55 56" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />

      {/* Outfit */}
      <path d="M26 70C26 65 37 63 50 63C63 63 74 65 74 70L79 95H21L26 70Z" fill={p.shirt} />
      <path d="M44 63L50 72L56 63" fill="#FFFFFF" opacity="0.85" />
    </svg>
  );
}
