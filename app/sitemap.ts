import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getCatalog } from "@/lib/catalog";
import { carPath, categoryPath } from "@/lib/routes";
import { absUrl } from "@/lib/seo";
import type { Car } from "@/data/cars";

// بيتجدد كل ساعة عشان أي فئة أو سيارة جديدة تدخل الـ sitemap
export const revalidate = 3600;

const images = (list: string[]) => {
  const urls = list.filter(Boolean).map(absUrl);
  return urls.length ? { images: urls } : {};
};

// تاريخ أحدث سيارة اتضافت: تاريخ حقيقي من الداتابيز. مش بنستخدم وقت التوليد (new Date())
// لأن جوجل بيتجاهل lastmod لو بيتغيّر من غير ما الصفحة تتغيّر فعلًا.
const lastAdded = (cars: Car[]) => {
  const times = cars.map((c) => Date.parse(c.createdAt ?? "")).filter(Number.isFinite);
  return times.length ? { lastModified: new Date(Math.max(...times)) } : {};
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { categories, cars } = await getCatalog();

  return [
    { url: SITE_URL, ...lastAdded(cars), changeFrequency: "weekly", priority: 1 },
    ...categories.map((c) => ({
      url: absUrl(categoryPath(c.slug)),
      ...lastAdded(cars.filter((car) => car.category === c.slug)),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      ...images([c.image]),
    })),
    ...cars.map((car) => ({
      url: absUrl(carPath(car)),
      ...lastAdded([car]),
      changeFrequency: "weekly" as const,
      priority: 0.7,
      ...images(car.images),
    })),
  ];
}
