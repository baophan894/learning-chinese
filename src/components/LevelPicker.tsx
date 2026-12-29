import type { Level } from "@/data/hanziData";

export function LevelPicker({level, onChange}: { level: Level; onChange: (l: Level) => void }) {
  return <div className="levels" role="group" aria-label="Cấp độ">
    {([1,2,3,"all"] as const).map(l =>
      <button key={l} aria-pressed={level === l} onClick={() => onChange(l)}>
        {l === "all" ? "Tất cả" : "HSK "+l}
      </button>)}
  </div>;
}
