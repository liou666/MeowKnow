import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://meowknow.app"),
  title: "MeowKnow - Every cat you meet, learn who they are",
  description: "Identify cat breeds with photos, build your personal cat collection. Syncs via iCloud.",
  keywords: ["cat breed recognition", "cat breeds", "identify cat", "cat collection", "MeowKnow"],
  authors: [{ name: "MeowKnow" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://meowknow.app",
    siteName: "MeowKnow",
    title: "MeowKnow - Every cat you meet, learn who they are",
    description: "Identify cat breeds with photos, build your personal cat collection.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MeowKnow - Every cat you meet, learn who they are",
    description: "Identify cat breeds with photos, build your personal cat collection.",
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>
        {children}
        <Analytics />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
