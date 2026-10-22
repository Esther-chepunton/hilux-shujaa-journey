import type { Metadata } from "next";
import {
  Anton,
  Barlow,
  Barlow_Condensed,
  Bebas_Neue,
  Geist,
  Instrument_Serif,
  Racing_Sans_One,
} from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
});

const racing = Racing_Sans_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-racing",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-barlow",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-barlow-condensed",
});

const metadataBase = new URL(
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000",
);

export const metadata: Metadata = {
  metadataBase,
  title: site.title,
  description: site.description,
  applicationName: "Korava Group",
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    locale: "en_KE",
    siteName: "Korava Group",
    images: [
      {
        url: "/images/herobakground.jpg",
        width: 1376,
        height: 768,
        alt: "Concept illustration of a Hilux on a dirt road for an independent Korava Group campaign.",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${display.variable} ${bebas.variable} ${racing.variable} ${anton.variable} ${barlow.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
