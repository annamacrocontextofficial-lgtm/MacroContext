import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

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
  title: "MacroContext — Regime Macro API per Fintech Retail",
  description:
    "L'API che trasforma 15 nodi macro in contesto azionabile via JSON. Latenza <200ms. Free tier disponibile.",
  openGraph: {
    title: "MacroContext — Regime Macro API per Fintech Retail",
    description:
      "Trasforma dati macro grezzi in contesto azionabile per le tue fintech retail.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="it"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>{children}<SpeedInsights /></body>
    </html>
  );
}
