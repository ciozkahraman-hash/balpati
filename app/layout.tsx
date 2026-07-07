import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Balpati Gündüz Bakımevi | Gölhisar Kreş ve Anaokulu",
  description:
    "Balpati Gündüz Bakımevi, Gölhisar'da güvenli, sevgi dolu ve modern eğitim anlayışıyla İngilizce, robotik kodlama ve satranç eğitimleri sunmaktadır.",

  keywords: [
    "Balpati",
    "Gölhisar Kreş",
    "Gölhisar Anaokulu",
    "Gündüz Bakımevi",
    "Burdur Kreş",
    "İngilizce Eğitimi",
    "Robotik Kodlama",
    "Satranç Eğitimi",
  ],

  authors: [{ name: "Balpati Gündüz Bakımevi" }],

  creator: "Balpati Gündüz Bakımevi",

  openGraph: {
    title: "Balpati Gündüz Bakımevi",
    description:
      "Sevgi, güven ve modern eğitim anlayışıyla çocuklarımız geleceğe hazırlanıyor.",
    url: "https://balpati.com",
    siteName: "Balpati Gündüz Bakımevi",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Balpati Gündüz Bakımevi",
      },
    ],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-[#F8FBFF] antialiased">
        {children}
      </body>
    </html>
  );
}