"use client";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useI18n } from "@/components/layout/LangProvider";

export type Crumb = { label: string; href?: string };

/** مسار التنقل (الرئيسية › الفئة › السيارة). الـ JSON-LD بتاعه بيتعمل في السيرفر */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const { t } = useI18n();
  const all: Crumb[] = [{ label: t.catalog.home, href: "/" }, ...items];

  return (
    <nav aria-label={t.catalog.breadcrumb} className="text-sm text-white/70">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {all.map((c, i) => {
          const last = i === all.length - 1;
          return (
            <li key={`${i}-${c.label}`} className="flex items-center gap-1.5">
              {i > 0 && <ChevronLeft size={14} aria-hidden className="shrink-0 opacity-60 ltr:rotate-180" />}
              {c.href && !last ? (
                <Link href={c.href} className="transition-colors hover:text-brand">
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-semibold text-white">
                  {c.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
