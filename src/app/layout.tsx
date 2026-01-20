import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { Header, BottomNav, Footer, EmergencyFab } from "@/components/layout";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "MedGhana - Healthcare at Your Fingertips",
  description:
    "Ghana's unified healthcare platform combining telemedicine, pharmacy delivery, and emergency response services.",
  keywords: [
    "healthcare",
    "telemedicine",
    "pharmacy",
    "Ghana",
    "medical",
    "emergency",
    "doctor",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0D7377",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-background font-body antialiased">
        <Header />
        <main className="pb-20 lg:pb-0">{children}</main>
        <Footer />
        <BottomNav />
        <EmergencyFab />
      </body>
    </html>
  );
}
