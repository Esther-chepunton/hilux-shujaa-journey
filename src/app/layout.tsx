import type { Metadata } from "next";
import { Anton, Barlow, Barlow_Condensed } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

/* Two families: a heavy condensed display face for the road, and Barlow for reading. */
const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const text = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-text",
});

const condensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-condensed",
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
        alt: "Concept illustration of a Hilux on a dirt road at dawn, for a Korava Group campaign concept.",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${condensed.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
