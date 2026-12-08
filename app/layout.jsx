import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
});

const condensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
});

export const metadata = {
  title: `${site.name} | Ahimsapuram, Madurai`,
  description: `${site.name} — Rated ${site.rating}/5 across ${site.reviewCount} customer reviews. Located at ${site.address}. Strength training, cardio deck, functional conditioning, and personal coaching.`,
  keywords: [
    "Unbeatable Gym",
    "Unbeatable Gym & Fitness Centre",
    "Gym in Ahimsapuram",
    "Gym in Sellur Madurai",
    "Fitness Centre Madurai 625014",
    "50 Feet Road Gym Madurai",
  ],
  openGraph: {
    title: `${site.name} | Madurai`,
    description: `Rated ${site.rating}/5 (${site.reviewCount} reviews) · ${site.address}`,
    type: "website",
    images: [
      {
        url: site.logoPng,
        width: 512,
        height: 512,
        alt: `${site.name} emblem logo`,
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport = {
  themeColor: "#090b0d",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${barlow.variable} ${condensed.variable}`}>
      <body>{children}</body>
    </html>
  );
}
