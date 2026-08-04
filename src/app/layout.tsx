import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Providers } from "@/components/providers";
import { CookieBanner } from "@/components/cookie-banner";
import { JsonLd } from "@/components/json-ld";
import { siteConfig } from "@/data/site-config";

const serif = localFont({ src: "../../public/fonts/zr-serif.ttf", variable: "--font-serif", display: "swap" });
const sans = localFont({ src: "../../public/fonts/zr-sans.ttf", variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url), title: { default: "ZR Gold | Gold, Silver, Jewellery and Refining Services", template: "%s | ZR Gold" },
  description: "Buy, sell and refine gold, silver and jewellery with clear guidance and professional service from ZR Gold in Canada.",
  alternates: { canonical: "/" }, openGraph: { siteName: "ZR Gold", type: "website", locale: "en_CA", images: ["/images/editorial/hero.png"] },
  twitter: { card: "summary_large_image" }, icons: { icon: "/images/brand/zr-gold-logo.png", apple: "/images/brand/zr-gold-logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = { "@context": "https://schema.org", "@type": "Organization", name: siteConfig.name, url: siteConfig.url, telephone: siteConfig.phone, areaServed: siteConfig.country };
  return <html lang="en-CA"><body className={`${serif.variable} ${sans.variable}`}><Providers><Header /><main id="main-content">{children}</main><Footer /><CookieBanner /></Providers><JsonLd data={organization} /></body></html>;
}
