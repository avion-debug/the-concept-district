import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://theconceptdistrict.com"),
  title: "The Concept District: Where perspectives meet.",
  description:
    "Independent media for sports, entertainment, AI, culture, everyday life, and geopolitics. Welcome to the District.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "The Concept District",
    description:
      "Independent media for sports, entertainment, AI, culture, everyday life, and geopolitics. Welcome to the District.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "The Concept District",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@theconceptdist",
    creator: "@theconceptdist",
    title: "The Concept District",
    description:
      "Independent media for sports, entertainment, AI, culture, everyday life, and geopolitics. Welcome to the District.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
