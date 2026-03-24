import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "テスト株式会社 | コーポレートサイト",
  description:
    "テスト株式会社の公式サイトです。事業内容やお問い合わせはこちら。",
  openGraph: {
    title: "テスト株式会社 | コーポレートサイト",
    description: "テスト株式会社の公式サイトです。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.className} antialiased`}>{children}</body>
    </html>
  );
}
