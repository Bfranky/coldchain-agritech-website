import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { COMPANY_CONFIG } from "@/lib/config";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${COMPANY_CONFIG.name} | Solar Cold Storage & Cooling Logistics in Nigeria`,
  description: COMPANY_CONFIG.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-warm font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
