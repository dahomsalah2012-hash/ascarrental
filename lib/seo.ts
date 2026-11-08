import type { Metadata } from "next";
import type { Category } from "@/data/categories";
import type { Car } from "@/data/cars";
import { SEO } from "@/data/seo";
import { DICT } from "./dict";
import { SITE_URL } from "./site";
import { carPath, categoryPath } from "./routes";

/* ---------- عام ---------- */

export const BRAND = SEO.ar.siteName;
export const withBrand = (title: string) => `${title} | ${BRAND}`;

export const DEFAULT_OG_IMAGE = { url: "/images/og-default.jpg", width: 1200, height: 630, alt: BRAND };

/** أي مسار نسبي ← رابط كامل (مطلوب في JSON-LD والـ sitemap) */
export const absUrl = (path: string) =>
  /^https?:\/\//i.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const AREA_AR = "القاهرة والجيزة والشيخ زايد";
const AREA_SERVED = ["Cairo", "Giza", "Sheikh Zayed City", "Alexandria", "Sharm El Sheikh", "Hurghada"];

type PageMetaInput = {
  /** العنوان من غير اسم البراند (الـ template في الـ layout بيضيفه) */
  title: string;
  description: string;
  path: string;
  images?: string[];
  keywords?: string[];
};

export function pageMetadata({ title, description, path, images = [], keywords }: PageMetaInput): Metadata {
  const full = withBrand(title);
  const ogImages = images.filter(Boolean).slice(0, 4).map((url) => ({ url: absUrl(url), alt: title }));
  const finalImages = ogImages.length ? ogImages : [DEFAULT_OG_IMAGE];
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: BRAND,
      title: full,
      description,
      locale: "ar_EG",
      alternateLocale: ["en_US"],
      images: finalImages,
    },
    twitter: { card: "summary_large_image", title: full, description, images: finalImages.map((i) => i.url) },
  };
}

/* ---------- الفئة ---------- */

export function categoryTitles(c: Category) {
  const ar = `ايجار ${c.name} بسائق وبدون سائق`;
  const en = `Rent ${c.name_en ?? c.name} with or without a driver`;
  return { ar, en, arFull: withBrand(ar), enFull: withBrand(en) };
}

export function categoryDescription(c: Category, cars: Car[]): string {
  const examples = cars.slice(0, 3).map((car) => car.name).join("، ");
  return [
    `ايجار ${c.name} بسائق أو بدون سائق في ${AREA_AR}.`,
    cars.length
      ? `${DICT.ar.catalog.carsCount(cars.length)} ${cars.length === 2 ? "متاحتان" : "متاحة"}${examples ? ` مثل ${examples}` : ""}،`
      : "",
    `تتسع حتى ${c.seats} ركاب و${c.bags} حقائب. أفضل الأسعار وحجز سريع عبر واتساب.`,
  ]
    .filter(Boolean)
    .join(" ");
}

export function categoryKeywords(c: Category, cars: Car[]): string[] {
  const en = c.name_en;
  return [
    `ايجار ${c.name}`,
    `تأجير ${c.name}`,
    `${c.name} للايجار`,
    `ايجار ${c.name} بسائق`,
    `ايجار ${c.name} بدون سائق`,
    `ايجار ${c.name} في القاهرة`,
    `ايجار ${c.name} في الشيخ زايد`,
    ...(en ? [`${en} rental`, `rent ${en} Egypt`, `${en} for rent Cairo`] : []),
    ...cars.slice(0, 6).map((car) => `ايجار ${car.name}`),
  ];
}

/* ---------- السيارة ---------- */

const carYear = (car: Car) => (car.year ? ` ${car.year}` : "");

export function carTitles(car: Car) {
  const ar = `ايجار ${car.name}${carYear(car)}${car.nameEn ? ` - ${car.nameEn}` : ""}`;
  const en = `Rent ${car.nameEn ?? car.name}${carYear(car)} with or without a driver`;
  return { ar, en, arFull: withBrand(ar), enFull: withBrand(en) };
}

export function carDescription(car: Car, category: Category | null): string {
  return [
    `ايجار ${car.name}${car.year ? ` موديل ${car.year}` : ""} بسائق أو بدون سائق في ${AREA_AR}.`,
    `${car.seats} ركاب، ناقل حركة ${car.transmission}${car.fuel ? `، ${car.fuel}` : ""}${category ? `، من فئة ${category.name}` : ""}.`,
    car.features.length ? `المميزات: ${car.features.slice(0, 4).join("، ")}.` : "",
    "احجز الآن عبر واتساب أو اتصل بنا.",
  ]
    .filter(Boolean)
    .join(" ");
}

export function carKeywords(car: Car, category: Category | null): string[] {
  const en = car.nameEn;
  return [
    `ايجار ${car.name}`,
    `تأجير ${car.name}`,
    `${car.name} للايجار`,
    ...(car.year ? [`ايجار ${car.name} ${car.year}`] : []),
    `ايجار ${car.name} بسائق`,
    `ايجار ${car.name} بدون سائق`,
    ...(en ? [`rent ${en}`, `${en} rental Egypt`, `${en} for rent Cairo`] : []),
    ...(category ? [`ايجار ${category.name}`] : []),
  ];
}

/* ---------- JSON-LD ---------- */

type Crumb = { name: string; path: string };

function breadcrumbLd(id: string, crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absUrl(c.path),
    })),
  };
}

export function categoryJsonLd({ category, cars }: { category: Category; cars: Car[] }) {
  const url = absUrl(categoryPath(category.slug));
  const { arFull } = categoryTitles(category);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: arFull,
        description: categoryDescription(category, cars),
        inLanguage: "ar",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": BUSINESS_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        ...(category.image ? { primaryImageOfPage: absUrl(category.image) } : {}),
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: cars.length,
          itemListElement: cars.map((car, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absUrl(carPath(car)),
            name: `${car.name}${carYear(car)}`,
          })),
        },
      },
      breadcrumbLd(`${url}#breadcrumb`, [
        { name: "الرئيسية", path: "/" },
        { name: category.name, path: categoryPath(category.slug) },
      ]),
    ],
  };
}

export function carJsonLd({ car, category }: { car: Car; category: Category | null }) {
  const url = absUrl(carPath(car));
  const { arFull } = carTitles(car);
  const description = carDescription(car, category);
  const images = car.images.filter(Boolean).map(absUrl);
  const en = DICT.en;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Car",
        "@id": `${url}#car`,
        name: `${car.name}${carYear(car)}`,
        ...(car.nameEn ? { alternateName: car.nameEn, model: car.nameEn } : { model: car.name }),
        url,
        description,
        ...(images.length ? { image: images } : {}),
        ...(car.year ? { vehicleModelDate: String(car.year) } : {}),
        seatingCapacity: car.seats,
        vehicleTransmission: en.transmission[car.transmission] ?? car.transmission,
        ...(car.fuel ? { fuelType: en.fuels[car.fuel] ?? car.fuel } : {}),
        ...(category ? { category: category.name } : {}),
        ...(car.features.length ? { additionalProperty: car.features.map((f) => ({ "@type": "PropertyValue", name: f })) } : {}),
        offers: {
          "@type": "Offer",
          url,
          businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
          availability: "https://schema.org/InStock",
          areaServed: AREA_SERVED,
          seller: { "@id": BUSINESS_ID },
        },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: arFull,
        description,
        inLanguage: "ar",
        isPartOf: { "@id": WEBSITE_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#car` },
        ...(images[0] ? { primaryImageOfPage: images[0] } : {}),
      },
      breadcrumbLd(`${url}#breadcrumb`, [
        { name: "الرئيسية", path: "/" },
        ...(category ? [{ name: category.name, path: categoryPath(category.slug) }] : []),
        { name: `${car.name}${carYear(car)}`, path: carPath(car) },
      ]),
    ],
  };
}
