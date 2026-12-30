"use client";

import { LuckyCat } from "./assets/CityArt";

const STEPS = [
  "Meo! Chào chủ tiệm mới! Mình là mèo thần tài, sẽ dẫn bạn làm quen phố Tàu.",
  "Chạm đường để đi dạo hoặc chọn Bản đồ để đến thẳng một tiệm. Trên máy tính, bạn có thể đi bằng WASD hoặc phím mũi tên.",
  "Vào tiệm, nghe khách gọi món rồi chạm vào hàng trên sạp. Lấy đủ số lượng và bấm máy tính tiền để nhận xu.",
  "Ghé chợ sỉ để học từ mới. Bạn cũng có thể gặp cư dân và người chơi trên phố.",
  "Chọn Luyện HSK để vào quán trà và chơi theo cấp 1, 2 hoặc 3. Sổ từ giúp bạn ôn lại những từ đã học.",
  "Mở Cài đặt để xem nhiệm vụ, nâng cấp hoặc xem lại hướng dẫn. Chúc bạn buôn may bán đắt!",
];

export default function StreetGuide({ step, onNext, onClose }: { step: number; onNext: () => void; onClose: () => void }) {
  return <div className="guide-shade">
    <section className="guide-dialog" role="dialog" aria-modal="true" aria-label="Hướng dẫn phố Tàu">
      <LuckyCat className="guide-cat" />
      <div className="guide-content"><h2>MÈO THẦN TÀI <span className="font-hanzi">招财猫</span></h2>
        <p aria-live="polite">{STEPS[step]}</p>
        <div className="guide-footer"><div className="guide-dots" role="img" aria-label={`Bước ${step+1} trên ${STEPS.length}`}>
          {STEPS.map((_,i) => <i key={i} className={i === step ? "active" : ""} />)}</div>
          <div className="guide-actions">{step < STEPS.length-1 && <button className="text-link" onClick={onClose}>Bỏ qua</button>}
            <button className="game-button" onClick={step === STEPS.length-1 ? onClose : onNext}>
              {step === STEPS.length-1 ? "Ra phố ▶" : "Tiếp →"}</button></div>
        </div>
      </div>
    </section>
  </div>;
}
