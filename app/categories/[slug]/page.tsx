import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryView from "@/components/catalog/CategoryView";
import JsonLd from "@/components/seo/JsonLd";
import DocTitle from "@/components/seo/DocTitle";
import { getCatalog, getCategoryPage } from "@/lib/catalog";
import { categoryPath, safeDecode } from "@/lib/routes";
import {
  categoryDescription, categoryJsonLd, categoryKeywords, categoryTitles, pageMetadata,
} from "@/lib/seo";

// زي الرئيسية: الصفحة static وبتتجدد كل 60 ثانية.
// الفئات الموجودة بتتبني وقت الـ build، وأي فئة جديدة بتتبني أول ما حد يفتحها.
export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { categories } = await getCatalog();
  return categories.map((c) => ({ slug: c.slug }));
}

async function load(params: Props["params"]) {
  const { slug } = await params;
  const data = await getCategoryPage(safeDecode(slug));
  if (!data) notFound();
  return data;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, cars } = await load(params);
  return pageMetadata({
    title: categoryTitles(category).ar,
    description: categoryDescription(category, cars),
    path: categoryPath(category.slug),
    images: [category.image, ...cars.slice(0, 3).map((c) => c.image)],
    keywords: categoryKeywords(category, cars),
  });
}

export default async function CategoryPage({ params }: Props) {
  const data = await load(params);
  const titles = categoryTitles(data.category);
  return (
    <>
      <JsonLd data={categoryJsonLd(data)} />
      <DocTitle ar={titles.arFull} en={titles.enFull} />
      <CategoryView category={data.category} categories={data.categories} cars={data.cars} />
    </>
  );
}
