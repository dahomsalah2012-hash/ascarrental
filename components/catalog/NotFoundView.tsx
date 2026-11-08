"use client";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import CtaBanner from "@/components/home/CtaBanner";
import DocTitle from "@/components/seo/DocTitle";
import { useI18n } from "@/components/layout/LangProvider";

export default function NotFoundView({ titles }: { titles: { ar: string; en: string } }) {
  const { t } = useI18n();
  const nf = t.catalog.notFound;

  return (
    <>
      <DocTitle ar={titles.ar} en={titles.en} />
      <section className="hero-glow relative isolate overflow-hidden bg-navy-deep py-20 text-center text-white md:py-28">
        <div className="container-x">
          <p className="text-7xl font-extrabold text-brand md:text-8xl" aria-hidden>404</p>
          <h1 className="mt-4 text-3xl font-extrabold md:text-4xl">{nf.title}</h1>
          <p className="mx-auto mt-4 max-w-lg leading-relaxed text-white/75">{nf.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-bold text-navy-deep transition-colors hover:bg-brand-dark">
              <Home size={18} /> {nf.home}
            </Link>
            <Link href="/#categories"
              className="inline-flex h-12 items-center gap-2 rounded-xl px-6 text-sm font-bold text-white ring-1 ring-white/30 transition-colors hover:bg-white/10">
              {nf.browse} <ArrowLeft size={16} className="ltr:rotate-180" />
            </Link>
          </div>
        </div>
      </section>
      <CtaBanner overlap={false} />
    </>
  );
}
