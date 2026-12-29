import type { Metadata } from "next";
import "@fontsource-variable/nunito";
import "@fontsource-variable/baloo-2";
import "./globals.css";
import "./town.css";

export const metadata: Metadata = {
  title: "Phố Tàu Làm Giàu · Học tiếng Trung",
  description: "Mở tiệm, đi chợ, trò chuyện cùng cư dân Phố Tàu và luyện từ vựng HSK 1–3 qua trò chơi tiếng Trung.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="vi" className="h-full antialiased">
    <body className="h-full overflow-hidden select-none">{children}</body>
  </html>;
}
