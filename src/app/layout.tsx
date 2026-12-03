import type { Metadata } from "next";
import { COMPANY_CONFIG } from "@/lib/config";
import "./globals.css";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-warm font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
