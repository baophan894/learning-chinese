import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono, Noto_Sans_SC, Ma_Shan_Zheng } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const notoSansSC = Noto_Sans_SC({
  variable: "--font-hanzi",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const maShanZheng = Ma_Shan_Zheng({
  variable: "--font-brush",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Phố Tàu Làm Giàu — Game 2D Học Tiếng Trung",
  description:
    "Đi dạo Phố Tàu 2D, vào Chợ Sỉ nhập hàng, mở Tiệm bán cho khách bằng chữ Hán và chinh phục các minigame.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnam.variable} ${jetbrainsMono.variable} ${notoSansSC.variable} ${maShanZheng.variable} h-full antialiased`}
    >
      <body className="h-full overflow-hidden bg-[#2B1D16] text-[#4A2E22] select-none">
        {children}
      </body>
    </html>
  );
}
