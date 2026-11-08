"use client";
import Link from "next/link";
import { Briefcase, CarFront, Phone, User } from "lucide-react";
import type { Category } from "@/data/categories";
import type { Car } from "@/data/cars";
import BookButton from "@/components/booking/BookButton";
import Photo from "@/components/ui/Photo";
import SectionTitle from "@/components/ui/SectionTitle";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import HowItWorks from "@/components/home/HowItWorks";
import CtaBanner from "@/components/home/CtaBanner";
import Breadcrumbs from "./Breadcrumbs";
import CarCard from "./CarCard";
import { useI18n } from "@/components/layout/LangProvider";
import { pick } from "@/lib/dict";
import { categoryPath } from "@/lib/routes";
import { PHONE_TEL, whatsappUrl } from "@/data/contact";

type Props = { category: Category; categories: Category[]; cars: Car[] };

const CHIP = "flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold ring-1 ring-white/15";

export default function CategoryView({ category, categories, cars }: Props) {
  const { lang, t } = useI18n();
  const c = t.catalog;
  const name = pick(lang, category.name, category.name_en);

  return (
    <>
      {/* الهيدر */}
      <section className="hero-glow relative isolate overflow-hidden bg-navy-deep pb-24 pt-8 text-white md:pb-28 md:pt-10">
        <div className="container-x">
          <Breadcrumbs items={[{ label: name }]} />

          <div className="mt-8 grid items-center gap-10 md:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="text-sm font-bold text-brand">{c.eyebrow}</p>
              <h1 className="mt-2 text-4xl font-extrabold leading-tight md:text-5xl">{name}</h1>
              <p className="mt-4 max-w-xl leading-relaxed text-white/80">
                {c.categoryIntro(name, category.seats, category.bags)}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2.5">
                <li className={CHIP}><User size={16} className="text-brand" /> {c.upToSeats(category.seats)}</li>
                <li className={CHIP}><Briefcase size={16} className="text-brand" /> {c.bagsCount(category.bags)}</li>
                {cars.length > 0 && (
                  <li className={CHIP}><CarFront size={16} className="text-brand" /> {c.carsCount(cars.length)}</li>
                )}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <BookButton className="h-12 !px-7 !text-base">{t.bookNow}</BookButton>
                <a href={whatsappUrl(c.categoryMsg(name))} target="_blank" rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-xl px-5 text-sm font-bold text-white ring-1 ring-white/30 transition-colors hover:bg-white/10">
                  <WhatsAppIcon size={20} /> {c.askWhatsapp}
                </a>
              </div>
            </div>

            <div className="rounded-3xl bg-white/5 p-2 ring-1 ring-white/10">
              <Photo src={category.image} alt={name} priority
                className="aspect-[16/10] w-full rounded-2xl !bg-white"
                sizes="(min-width: 1152px) 520px, (min-width: 768px) 45vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

      {/* التنقل بين الفئات (فوق الهيدر زي شريط البحث في الرئيسية) */}
      {categories.length > 1 && (
        <nav aria-label={c.otherCategories} className="container-x relative z-10 -mt-9">
          <ul className="no-scrollbar flex gap-2 overflow-x-auto rounded-2xl bg-white p-2.5 shadow-xl ring-1 ring-black/5">
            {categories.map((cat) => {
              const active = cat.slug === category.slug;
              return (
                <li key={cat.slug} className="shrink-0">
                  <Link href={categoryPath(cat.slug)} aria-current={active ? "page" : undefined}
                    className={`block whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-bold transition-colors ${active ? "bg-brand text-navy-deep" : "bg-emerald-50 text-navy hover:bg-brand/20"}`}>
                    {pick(lang, cat.name, cat.name_en)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      {/* السيارات */}
      <section className="container-x py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionTitle title={c.availableCars} />
          {cars.length > 0 && (
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-navy">{c.carsCount(cars.length)}</span>
          )}
        </div>

        {cars.length === 0 ? (
          <div className="mt-8 rounded-3xl bg-emerald-50 p-8 text-center md:p-12">
            <span className="mx-auto flex size-16 items-center justify-center rounded-full border-2 border-brand text-brand-ink">
              <CarFront size={30} strokeWidth={1.6} />
            </span>
            <h3 className="mt-4 text-xl font-extrabold">{c.emptyTitle}</h3>
            <p className="mt-2 text-slate-600">{c.emptyText}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={whatsappUrl(c.categoryMsg(name))} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90">
                <WhatsAppIcon size={20} /> {c.askWhatsapp}
              </a>
              <a href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-navy-deep transition-colors hover:bg-brand-dark">
                <Phone size={18} /> {c.callUs}
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cars.map((car) => <CarCard key={car.id} car={car} />)}
          </div>
        )}
      </section>

      <HowItWorks />
      <CtaBanner overlap={false} />
    </>
  );
}
