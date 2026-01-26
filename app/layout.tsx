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
  description: "AI 智能识别猫咪品种，建立专属于你的猫咪图鉴。支持 73+ 品种识别，6 维度养护建议，记录每一次与猫咪的相遇。",
  keywords: ["猫咪品种识别", "AI 识别猫咪", "猫咪图鉴", "猫咪品种大全", "养猫指南", "铲屎官必备", "MeowKnow", "猫知道"],
  authors: [{ name: "猫知道" }],
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://meowknow.app",
    siteName: "猫知道 MeowKnow",
    title: "猫知道 MeowKnow - 遇见每一只猫，认识它是谁",
    description: "AI 智能识别猫咪品种，建立专属于你的猫咪图鉴。",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "猫知道 MeowKnow - 遇见每一只猫，认识它是谁",
    description: "AI 智能识别猫咪品种，建立专属于你的猫咪图鉴。",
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
