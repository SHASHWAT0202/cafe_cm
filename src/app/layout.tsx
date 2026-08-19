import type { Metadata, Viewport } from "next";
import { Fraunces, Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { restaurant } from "@/data/restaurant";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  weight: ["300", "400", "500", "600"],
});

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
  weight: ["300", "400", "500"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono-jb",
  weight: ["300", "400"],
});

/**
 * Absolute base for OG/Twitter image URLs.
 * Vercel supplies the deployment host automatically; NEXT_PUBLIC_SITE_URL
 * overrides it once a custom domain is attached. Falls back to localhost in dev.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: `${restaurant.name} — ${restaurant.tagline}`,
  description:
    "A wood-fired kitchen and coffee room in a former pottery works. Breakfast through to a fire-led dinner menu, seven days. Reserve a table.",
  openGraph: {
    title: restaurant.name,
    description: restaurant.tagline,
    type: "website",
    siteName: restaurant.name,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title: restaurant.name, description: restaurant.tagline },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#14100d",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${archivo.variable} ${jetbrains.variable}`}
      style={{ ["--grain-url" as string]: "url(/grain.png)" }}
    >
      <body className="bg-ink text-cream antialiased">
        {/* Without JS the reveal animations never run — keep the words visible. */}
        <noscript>
          <style>{`.invisible{visibility:visible!important}[data-fade],[data-line-inner]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
