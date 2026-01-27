import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "猫知道 MeowKnow - 遇见每一只猫，了解它是谁",
  description: "拍照识别猫咪品种，收集你的专属猫咪图鉴。支持 iCloud 自动同步。",
  keywords: ["猫咪品种识别", "猫品种", "识猫", "猫咪图鉴", "猫知道", "MeowKnow"],
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://meowknow.app/zh",
    siteName: "猫知道 MeowKnow",
    title: "猫知道 MeowKnow - 遇见每一只猫，了解它是谁",
    description: "拍照识别猫咪品种，收集你的专属猫咪图鉴。",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "猫知道 MeowKnow - 遇见每一只猫，了解它是谁",
    description: "拍照识别猫咪品种，收集你的专属猫咪图鉴。",
  },
};

export default function ZhLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
