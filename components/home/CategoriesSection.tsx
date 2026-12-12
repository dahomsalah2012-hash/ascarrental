"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, Briefcase, User, X } from "lucide-react";
import type { Category } from "@/data/categories";
import type { Car } from "@/data/cars";
import Photo from "@/components/ui/Photo";
import SectionTitle from "@/components/ui/SectionTitle";
import CarGrid from "@/components/catalog/CarGrid";
import { pick } from "@/lib/dict";
import { categoryPath } from "@/lib/routes";
import { useI18n } from "@/components/layout/LangProvider";
import { useBooking } from "@/components/booking/BookingProvider";

type Props = {
  categories: Category[];
  cars: Car[];
};

export default function CategoriesSection({ categories, cars: allCars }: Props) {
  const { lang, t } = useI18n();
  const c18 = t.categories;
  const { category: selected, setCategory: setSelected, searchTick } = useBooking();
  const outletRef = useRef<HTMLDivElement>(null);

  // لو الرابط فيه ?category=... افتح الفئة دي
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("category");
    if (fromUrl) setSelected(fromUrl);
  }, [setSelected]);

  const isAll = selected === "all";
  const category = categories.find((c) => c.slug === selected);
  const cars = isAll ? allCars : allCars.filter((c) => c.category === selected);
  const showOutlet = isAll || !!category;

  useEffect(() => {
    if (showOutlet) outletRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selected, showOutlet, searchTick]);

  return (
    <section id="categories" className="container-x scroll-mt-24 py-14">
      <div className="flex items-end justify-between">
        <SectionTitle title={c18.title} />
        <button onClick={() => setSelected("all")}
          className="flex items-center gap-1 text-sm font-semibold text-navy hover:underline">
          {c18.viewAll} <ArrowLeft size={16} className="ltr:rotate-180" />
        </button>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => {
          const active = c.slug === selected;
          const name = pick(lang, c.name, c.name_en);
          return (
            <article key={c.slug}
              className={`overflow-hidden rounded-2xl bg-white/60 pb-5 text-center shadow-sm ring-1 transition-shadow hover:shadow-md ${active ? "ring-2 ring-brand" : "ring-black/5"}`}>
              {/* رابط حقيقي لصفحة الفئة (مهم للـ SEO)، وزرار "استعرض" تحت بيفتح السيارات في نفس الصفحة زي ما هو */}
              <Link href={categoryPath(c.slug)} className="group block">
                <Photo src={c.image} alt={name} className="h-36 w-full" sizes="(min-width:1024px) 25vw, 50vw" />
                <h3 className="mt-4 text-lg font-extrabold transition-colors group-hover:text-brand-ink">{name}</h3>
              </Link>
              <p className="mt-2 flex items-center justify-center gap-4 text-xs text-slate-600">
                <span className="flex items-center gap-1"><User size={14} /> {c.seats} {c18.seats}</span>
                <span className="flex items-center gap-1"><Briefcase size={14} /> {c.bags} {c18.bags}</span>
              </p>
              <div className="px-5">
                {/* رابط حقيقي عشان جوجل، بس الضغطة العادية بتفتح السيارات في نفس الصفحة */}
                <Link href={categoryPath(c.slug)} aria-current={active ? "true" : undefined}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // فتح في تاب جديد
                    e.preventDefault();
                    setSelected(c.slug);
                  }}
                  className={`mt-4 inline-block w-full rounded-xl border border-brand px-5 py-2.5 text-sm font-bold transition-colors ${active ? "bg-brand text-navy-deep" : "text-navy hover:bg-brand hover:text-navy-deep"}`}>
                  {c18.browse}
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* الـ outlet */}
      <div ref={outletRef} className="scroll-mt-24">
        {showOutlet && (
          <div className="mt-10 rounded-3xl bg-emerald-50 p-6 md:p-8">
            <div className="flex items-center justify-between">
              <h3 className="border-b-[3px] border-brand pb-1 text-2xl font-extrabold">
                {isAll ? c18.all : category ? pick(lang, category.name, category.name_en) : ""}
              </h3>
              <div className="flex items-center gap-1">
                {category && (
                  <Link href={categoryPath(category.slug)}
                    className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-semibold text-navy hover:bg-white">
                    {t.catalog.viewCategory} <ArrowLeft size={16} className="ltr:rotate-180" />
                  </Link>
                )}
                <button onClick={() => setSelected(null)}
                  className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-semibold text-navy hover:bg-white">
                  <X size={16} /> {c18.close}
                </button>
              </div>
            </div>

            {cars.length === 0 ? (
              <p className="mt-6 text-slate-600">{c18.empty}</p>
            ) : (
              <CarGrid cars={cars} className="mt-6" />
            )}
          </div>
        )}
      </div>
    </section>
  );
}