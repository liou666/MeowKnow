import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://meowknow.app"),
  title: "猫知道 MeowKnow - 遇见每一只猫，认识它是谁",
  description: "拍照识别猫咪品种，收集你的专属猫咪图鉴。支持 iCloud 自动同步。",
  keywords: ["猫咪品种识别", "猫品种", "识猫", "猫咪图鉴", "猫知道", "MeowKnow"],
  authors: [{ name: "猫知道" }],
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://meowknow.app",
    siteName: "猫知道 MeowKnow",
    title: "猫知道 MeowKnow - 遇见每一只猫，认识它是谁",
    description: "拍照识别猫咪品种，收集你的专属猫咪图鉴。",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "猫知道 MeowKnow - 遇见每一只猫，认识它是谁",
    description: "拍照识别猫咪品种，收集你的专属猫咪图鉴。",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${geistSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
