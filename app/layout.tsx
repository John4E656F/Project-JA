import type { Metadata, Viewport } from "next";
import { wedding } from "@/lib/wedding";
import "./globals.css";

export const metadata: Metadata = {
  title: `${wedding.shortNames} · ${wedding.dateShort}`,
  description: "You're invited to our wedding. Tap to open.",
  openGraph: {
    title: `${wedding.shortNames} · ${wedding.dateShort}`,
    description: "You're invited to our wedding. Tap to open.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#6e1f33",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Great+Vibes&display=swap"
        />
      </head>
      <body className="locked">{children}</body>
    </html>
  );
}
