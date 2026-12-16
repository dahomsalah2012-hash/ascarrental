"use client";
import Link from "next/link";
import {
  ArrowLeft, Briefcase, CalendarCheck, CalendarDays, Check, Fuel, Headset, LayoutGrid, Phone, Plane,
  Settings2, ShieldCheck, User, UserCheck, type LucideIcon,
} from "lucide-react";
import type { Category } from "@/data/categories";
import type { Car } from "@/data/cars";
import BookButton from "@/components/booking/BookButton";
import SectionTitle from "@/components/ui/SectionTitle";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import CtaBanner from "@/components/home/CtaBanner";
import Breadcrumbs from "./Breadcrumbs";
import CarGrid from "./CarGrid";
import CarGallery from "./CarGallery";
import ShareButton from "./ShareButton";
import { useI18n } from "@/components/layout/LangProvider";
import { pick } from "@/lib/dict";
import { carPath, categoryPath } from "@/lib/routes";
import { PHONE_TEL, whatsappUrl } from "@/data/contact";

type Props = { car: Car; category: Category | null; related: Car[] };

const PERK_ICONS = [ShieldCheck, Plane, Headset];

export default function CarView({ car, category, related }: Props) {
  const { lang, t } = useI18n();
  const c = t.catalog;
  const name = pick(lang, car.name, car.nameEn);
  const otherName = lang === "ar" ? car.nameEn : car.name;
  const catName = category ? pick(lang, category.name, category.name_en) : null;
  const fullName = car.year ? `${name} ${car.year}` : name;

  const specs: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: User, label: c.seats, value: `${car.seats} ${t.categories.seats}` },
    { icon: Settings2, label: c.transmission, value: t.transmission[car.transmission] ?? car.transmission },
    ...(car.fuel ? [{ icon: Fuel, label: c.fuel, value: t.fuels[car.fuel] ?? car.fuel }] : []),
    ...(car.year ? [{ icon: CalendarDays, label: c.model, value: String(car.year) }] : []),
    ...(category ? [{ icon: Briefcase, label: c.bags, value: `${category.bags} ${t.categories.bags}` }] : []),
    ...(catName ? [{ icon: LayoutGrid, label: c.category, value: catName }] : []),
  ];

  return (
    <>
      {/* الهيدر */}
      <section className="hero-glow relative isolate overflow-hidden bg-navy-deep pb-28 pt-8 text-white md:pt-10">
        <div className="container-x">
          <Breadcrumbs
            items={[
              ...(category && catName ? [{ label: catName, href: categoryPath(category.slug) }] : []),
              { label: fullName },
            ]}
          />

          <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              {category && catName && (
                <Link href={categoryPath(category.slug)}
                  className="inline-flex rounded-full bg-brand/15 px-3 py-1 text-xs font-bold text-brand ring-1 ring-brand/30 transition-colors hover:bg-brand/25">
                  {catName}
                </Link>
              )}
              <h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-5xl">
                {name}
                {car.year && <span className="text-brand"> {car.year}</span>}
              </h1>
              {otherName && otherName !== name && (
                <p className="mt-2 text-white/60"><bdi>{otherName}</bdi></p>
              )}
            </div>
            <p className="flex items-center gap-2 text-sm font-semibold text-white/80">
              <span className="size-2.5 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgb(52_211_153/0.2)]" aria-hidden />
              {c.available}
            </p>
          </div>
        </div>
      </section>

      {/* الصور + التفاصيل والحجز */}
      <section className="container-x relative z-10 -mt-20">
        {/* minmax(0): عشان شريط الصور المصغرة يعمل سكرول جوه مكانه وما يفردش الصفحة على الموبايل */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start">
          <div className="rounded-3xl bg-white p-3 shadow-xl ring-1 ring-black/5 md:p-4 lg:sticky lg:top-24">
            <CarGallery images={car.images} alt={fullName} />
          </div>

          <div className="rounded-3xl bg-white p-4 shadow-xl ring-1 ring-black/5 sm:p-6">
            <p className="text-sm leading-relaxed text-slate-600">{c.carIntro(name, car.year)}</p>

            <h2 className="mt-6 text-lg font-extrabold">{c.specs}</h2>
            <dl className="mt-3 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
              {specs.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-2 rounded-2xl bg-emerald-50/70 p-2.5 min-[360px]:odd:last:col-span-2 sm:gap-3 sm:p-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-ink ring-1 ring-brand/30">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs text-slate-500">{label}</dt>
                    <dd className="break-words font-bold leading-snug">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            {car.features.length > 0 && (
              <>
                <h2 className="mt-6 text-lg font-extrabold">{c.features}</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {car.features.map((f) => (
                    <li key={f} className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-navy">
                      <Check size={14} className="text-brand-ink" /> {f}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">
              <BookButton car={car} className="h-12 w-full !text-base">
                <CalendarCheck size={20} /> {c.bookThis}
              </BookButton>
              <div className="grid grid-cols-2 gap-3">
                <a href={whatsappUrl(c.carMsg(name, car.year))} target="_blank" rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 text-sm font-bold text-white transition-opacity hover:opacity-90">
                  <WhatsAppIcon size={18} /> WhatsApp
                </a>
                <a href={`tel:${PHONE_TEL}`}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold text-navy ring-1 ring-navy/15 transition-colors hover:bg-emerald-50">
                  <Phone size={18} /> {c.callUs}
                </a>
              </div>
              <ShareButton path={carPath(car)} title={fullName} text={c.share.text(name, car.year)} />
              <p className="flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-500">
                <UserCheck size={14} /> {c.driverNote}
              </p>
            </div>

            <ul className="mt-6 grid grid-cols-3 gap-2 text-center">
              {c.perks.map((perk, i) => {
                const Icon = PERK_ICONS[i] ?? ShieldCheck;
                return (
                  <li key={perk} className="flex flex-col items-center gap-1.5 text-[11px] font-semibold leading-snug text-slate-600">
                    <Icon size={22} strokeWidth={1.6} className="text-brand-ink" />
                    {perk}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* سيارات مشابهة */}
      {related.length > 0 && (
        <section className="container-x pt-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <SectionTitle title={c.similar} />
            {category && catName && (
              <Link href={categoryPath(category.slug)}
                className="flex items-center gap-1 text-sm font-semibold text-navy hover:underline">
                {catName} <ArrowLeft size={16} className="ltr:rotate-180" />
              </Link>
            )}
          </div>
          <CarGrid cars={related} className="mt-8" />
        </section>
      )}

      <CtaBanner overlap={false} />
    </>
  );
}
