import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import SiteChrome from "@/components/layout/SiteChrome";
import { LangProvider } from "@/components/layout/LangProvider";
import { BookingProvider } from "@/components/booking/BookingProvider";
import JsonLd from "@/components/seo/JsonLd";
import { SEO } from "@/data/seo";
import { SITE_URL } from "@/lib/site";
import { BUSINESS_ID, DEFAULT_OG_IMAGE, WEBSITE_ID } from "@/lib/seo";
import { FACEBOOK_URL, INSTAGRAM_URL, PHONE_TEL, TIKTOK_URL } from "@/data/contact";
import "./globals.css";
import { GoogleTagManager } from "@next/third-parties/google";
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap" });

// الإعدادات العامة لكل الصفحات. الـ canonical بيتحدد في كل صفحة لوحدها (مش هنا)
// عشان أي صفحة ما تورثش canonical الرئيسية بالغلط.
// الأيقونات من app/icon.png و app/apple-icon.png (نسخ خفيفة من اللوجو)
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SEO.ar.title, template: `%s | ${SEO.ar.siteName}` },
  description: SEO.ar.description,
  keywords: [...SEO.ar.keywords, ...SEO.en.keywords],
  applicationName: SEO.ar.siteName,
  openGraph: {
    type: "website",
    siteName: SEO.ar.siteName,
    title: SEO.ar.title,
    description: SEO.ar.description,
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.ar.title,
    description: SEO.ar.description,
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0b3b2e" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoRental",
      "@id": BUSINESS_ID,
      name: SEO.ar.siteName,
      alternateName: SEO.en.siteName,
      url: SITE_URL,
      image: `${SITE_URL}/images/Logo.png`,
      logo: `${SITE_URL}/images/Logo.png`,
      telephone: PHONE_TEL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sheikh Zayed City",
        addressRegion: "Giza",
        addressCountry: "EG",
      },
      areaServed: ["Cairo", "Giza", "Alexandria", "Sharm El Sheikh", "Hurghada"],
      sameAs: [FACEBOOK_URL, INSTAGRAM_URL, TIKTOK_URL].filter((url) => url !== "#"),
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: SEO.ar.siteName,
      alternateName: SEO.en.siteName,
      inLanguage: ["ar", "en"],
      publisher: { "@id": BUSINESS_ID },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <GoogleTagManager gtmId="GTM-P89KGBP2" />
      <body className="font-sans antialiased">
        <JsonLd data={jsonLd} />
        <LangProvider>
          <BookingProvider>
            <SiteChrome>{children}</SiteChrome>
          </BookingProvider>
        </LangProvider>
      </body>
    </html>
  );
}