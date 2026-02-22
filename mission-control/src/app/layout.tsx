import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "🐟 Mission Control - 小鱼科技",
  description: "小鱼科技生产力工具控制台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
