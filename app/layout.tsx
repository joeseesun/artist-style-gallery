import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Artist Style Gallery",
  description: "同一提示词下的画家风格浏览图库。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
