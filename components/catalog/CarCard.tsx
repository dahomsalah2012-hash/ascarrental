"use client";
import Link from "next/link";
import { Fuel, Settings2, User } from "lucide-react";
import type { Car } from "@/data/cars";
import BookButton from "@/components/booking/BookButton";
import CarSlider from "@/components/ui/CarSlider";
import ShareButton from "./ShareButton";
import { useI18n } from "@/components/layout/LangProvider";
import { pick } from "@/lib/dict";
import { carPath } from "@/lib/routes";

type Props = { car: Car; sizes?: string };

/** كارت السيارة: بيستخدم في الرئيسية وصفحة الفئة و"سيارات قد تعجبك" */
export default function CarCard({ car, sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" }: Props) {
  const { lang, t } = useI18n();
  const c18 = t.categories;
  const name = pick(lang, car.name, car.nameEn);
  const href = carPath(car);
  const fullName = car.year ? `${name} ${car.year}` : name;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md">
      <CarSlider images={car.images} alt={fullName} sizes={sizes} className="aspect-[16/10] w-full" />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-lg font-extrabold">
              <Link href={href} className="transition-colors hover:text-brand-ink">{name}</Link>
            </h3>
            {car.year && <p className="mt-1 text-sm font-bold text-brand-ink">{c18.model} {car.year}</p>}
          </div>
          <ShareButton compact path={href} title={fullName} text={t.catalog.share.text(name, car.year)}
            label={`${t.catalog.share.button} - ${fullName}`} />
        </div>
        <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
          <span className="flex items-center gap-1"><User size={14} /> {car.seats} {c18.seats}</span>
          <span className="flex items-center gap-1"><Settings2 size={14} /> {t.transmission[car.transmission] ?? car.transmission}</span>
          {car.fuel && <span className="flex items-center gap-1"><Fuel size={14} /> {t.fuels[car.fuel] ?? car.fuel}</span>}
        </p>
        {car.features.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {car.features.map((f) => (
              <li key={f} className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-navy">{f}</li>
            ))}
          </ul>
        )}
        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <Link href={href} aria-label={`${t.catalog.details} - ${name}`}
            className="inline-flex items-center justify-center rounded-xl border border-brand px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-brand/10">
            {t.catalog.details}
          </Link>
          <BookButton car={car}>{c18.bookNow}</BookButton>
        </div>
      </div>
    </article>
  );
}
