import type { Metadata } from "next";
import NotFoundView from "@/components/catalog/NotFoundView";
import { DICT } from "@/lib/dict";
import { withBrand } from "@/lib/seo";

export const metadata: Metadata = {
  title: DICT.ar.catalog.notFound.title,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <NotFoundView
      titles={{
        ar: withBrand(DICT.ar.catalog.notFound.title),
        en: withBrand(DICT.en.catalog.notFound.title),
      }}
    />
  );
}
