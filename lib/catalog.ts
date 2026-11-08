import { cache } from "react";
import type { Category } from "@/data/categories";
import type { Car } from "@/data/cars";
import { getCars, getCategories } from "./queries";
import { carShortId, parseCarParam } from "./routes";

/*
 * للسيرفر بس (صفحات الفئات والسيارات والـ sitemap).
 * cache() بيخلي generateMetadata والصفحة نفسها يستخدموا نفس الطلب بدل ما يتكرر.
 */
export const getCatalog = cache(async () => {
  const [categories, cars] = await Promise.all([getCategories(), getCars()]);
  return { categories, cars };
});

export type CategoryPageData = { category: Category; categories: Category[]; cars: Car[] };

export const getCategoryPage = cache(async (slug: string): Promise<CategoryPageData | null> => {
  const { categories, cars } = await getCatalog();
  const category = categories.find((c) => c.slug === slug);
  if (!category) return null;
  return { category, categories, cars: cars.filter((c) => c.category === slug) };
});

export type CarPageData = { car: Car; category: Category | null; related: Car[] };

const RELATED_COUNT = 3;

export const getCarPage = cache(async (param: string): Promise<CarPageData | null> => {
  const shortId = parseCarParam(param);
  if (!shortId) return null;

  const { categories, cars } = await getCatalog();
  const car = cars.find((c) => carShortId(c.id) === shortId);
  if (!car) return null;

  // سيارات من نفس الفئة الأول، ولو مش كفاية نكمّل من باقي الفئات
  const others = cars.filter((c) => c.id !== car.id);
  const related = [
    ...others.filter((c) => c.category === car.category),
    ...others.filter((c) => c.category !== car.category),
  ].slice(0, RELATED_COUNT);

  return { car, category: categories.find((c) => c.slug === car.category) ?? null, related };
});
