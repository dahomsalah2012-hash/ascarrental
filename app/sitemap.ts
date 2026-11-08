import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getCatalog } from "@/lib/catalog";
import { carPath, categoryPath } from "@/lib/routes";
import { absUrl } from "@/lib/seo";

// بيتجدد كل ساعة عشان أي فئة أو سيارة جديدة تدخل الـ sitemap
export const revalidate = 3600;

const images = (list: string[]) => {
  const urls = list.filter(Boolean).map(absUrl);
  return urls.length ? { images: urls } : {};
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { categories, cars } = await getCatalog();

  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    ...categories.map((c) => ({
      url: absUrl(categoryPath(c.slug)),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      ...images([c.image]),
    })),
    ...cars.map((car) => ({
      url: absUrl(carPath(car)),
      changeFrequency: "weekly" as const,
      priority: 0.7,
      ...images(car.images),
    })),
  ];
}
