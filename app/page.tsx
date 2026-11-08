import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import SearchBar from "@/components/home/SearchBar";
import CategoriesSection from "@/components/home/CategoriesSection";
import HowItWorks from "@/components/home/HowItWorks";
import WhyUs from "@/components/home/WhyUs";
import CtaBanner from "@/components/home/CtaBanner";
import DocTitle from "@/components/seo/DocTitle";
import { getCars, getCategories } from "@/lib/queries";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { SEO } from "@/data/seo";

// الصفحة بتتخزن وتتجدد كل 60 ثانية (أسرع بكتير من force-dynamic)
export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: SEO.ar.title },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SEO.ar.siteName,
    title: SEO.ar.title,
    description: SEO.ar.description,
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function HomePage() {
  const [categories, cars] = await Promise.all([getCategories(), getCars()]);
  return (
    <>
      <DocTitle ar={SEO.ar.title} en={SEO.en.title} />
      <Hero />
      <SearchBar categories={categories} />
      <CategoriesSection categories={categories} cars={cars} />
      <HowItWorks />
      <WhyUs />
      <CtaBanner />
    </>
  );
}
