import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "주식회사 네오정보 - 소프트웨어 개발 및 공급",
  description: "네오정보는 영업관리, 물류관리, WMS 등 다양한 비즈니스 솔루션을 제공하는 소프트웨어 개발 전문 기업입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
