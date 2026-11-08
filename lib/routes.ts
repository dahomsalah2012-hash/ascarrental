import type { Car } from "@/data/cars";

/**
 * روابط صفحات الفئات والسيارات (بتستخدم في السيرفر والكلاينت).
 *
 * رابط السيارة: /cars/toyota-corolla-2024-3fa85f64
 *  - الجزء الأول (الاسم الإنجليزي + الموديل) عشان الـ SEO
 *  - آخر 8 حروف = أول 8 حروف من الـ id (ثابتة حتى لو اسم العربية اتغير)
 */

const SHORT_ID_LEN = 8;
const SHORT_ID_RE = /(?:^|-)([0-9a-f]{8})$/;

/** نص إنجليزي ← slug صالح للرابط (حروف صغيرة وأرقام وشرطات بس) */
export function slugify(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
}

export const carShortId = (id: string) => id.slice(0, SHORT_ID_LEN).toLowerCase();

/** الجزء الخاص بالسيارة في الرابط */
export function carParam(car: Pick<Car, "id" | "nameEn" | "year">): string {
  const name = slugify(car.nameEn ?? "") || "car";
  return [name, car.year, carShortId(car.id)].filter(Boolean).join("-");
}

/** يطلّع الـ short id من الرابط، أو null لو الرابط مش بالشكل الصحيح */
export function parseCarParam(param: string): string | null {
  return SHORT_ID_RE.exec(param.toLowerCase())?.[1] ?? null;
}

export const carPath = (car: Pick<Car, "id" | "nameEn" | "year">) => `/cars/${carParam(car)}`;
export const categoryPath = (slug: string) => `/categories/${encodeURIComponent(slug)}`;

/** Next ممكن يبعت الـ param متشفّر، فبنفكّه بأمان */
export function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
