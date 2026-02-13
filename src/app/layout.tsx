import type { Metadata } from "next";
import { Noto_Sans_JP, Inter } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AIサポートプロ | AI顧客サポートソリューション",
  description:
    "AIサポートプロは、最先端のAI技術で顧客サポートを革新します。24時間365日、高精度なAIチャットボットと電話対応で顧客満足度を向上。",
  openGraph: {
    title: "AIサポートプロ | AI顧客サポートソリューション",
    description: "AIが変える、顧客体験のすべて。",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} ${inter.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
