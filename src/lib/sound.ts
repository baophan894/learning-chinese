"use client";

let audioCtx: AudioContext | null = null;
let soundEnabled = true;

export function getSoundEnabled() {
  if (typeof window !== "undefined") soundEnabled = localStorage.getItem("photau_sound") !== "off";
  return soundEnabled;
}

export function setSoundEnabled(enabled: boolean) {
  soundEnabled = enabled;
  if (!enabled && typeof window !== "undefined") window.speechSynthesis?.cancel();
  if (typeof window !== "undefined") localStorage.setItem("photau_sound", enabled ? "on" : "off");
}

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(
  freq: number,
  duration = 0.12,
  type: OscillatorType = "sine",
  volume = 0.12
) {
  if (!soundEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore audio errors when blocked
  }
}

export function playSuccessSound() {
  playTone(523.25, 0.1, "triangle", 0.14); // C5
  setTimeout(() => playTone(659.25, 0.1, "triangle", 0.14), 70); // E5
  setTimeout(() => playTone(783.99, 0.18, "triangle", 0.16), 140); // G5
}

export function playCoinSound() {
  playTone(987.77, 0.08, "sine", 0.13); // B5
  setTimeout(() => playTone(1318.51, 0.16, "sine", 0.14), 65); // E6
}

export function playErrorSound() {
  playTone(220, 0.15, "sawtooth", 0.09);
  setTimeout(() => playTone(175, 0.22, "sawtooth", 0.08), 90);
}

export function playClickSound() {
  playTone(620, 0.04, "sine", 0.06);
}

export function speakChinese(text: string, rate = 0.9) {
  if (!soundEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "zh-CN";
    utter.rate = rate;
    utter.pitch = 1.05;
    const voices = window.speechSynthesis.getVoices();
    const zhVoice = voices.find((v) => /^(zh[-_](CN|Hans)|cmn)/i.test(v.lang));
    if (zhVoice) utter.voice = zhVoice;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore speech synthesis errors
  }
}
