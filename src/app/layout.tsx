import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WebVitals from "./components/WebVitals";
import Analytics from "./components/Analytics";
import { ServiceWorkerRegistrar } from "./components/ServiceWorkerRegistrar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://olytavern.com"),
  title: "The Town Tavern | Olympia's Neighborhood Living Room",
  description: "The Town Tavern at 2020 Pacific Ave SE in Olympia, WA. Open daily 10 AM – 2 AM. Pull Tabs Happy Hour, Drink Happy Hour, Wednesday Bar Bingo, Free Pool Sundays, Bar Bites & Baskets, and full bar. 21+.",
  openGraph: {
    title: "The Town Tavern | Olympia's Neighborhood Living Room",
    description: "21+ Olympia neighborhood tavern. Daily Happy Hours, Wednesday Bar Bingo, Free Pool Sundays, Bar Bites & Baskets.",
    url: "https://olytavern.com",
    siteName: "The Town Tavern",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-card.png", width: 1200, height: 630, alt: "The Town Tavern — 2020 Pacific Ave SE, Olympia, WA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Town Tavern | Olympia, WA",
    description: "Open daily 10 AM – 2 AM. Daily Happy Hours, Wednesday Bar Bingo, Free Pool Sundays & Bar Bites & Baskets.",
    images: ["/og-card.png"],
  },
  alternates: { canonical: "https://olytavern.com" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-stone-950 text-stone-100">
        <WebVitals />
        <Analytics />
        <ServiceWorkerRegistrar />
        {children}
      </body>
    </html>
  );
}
