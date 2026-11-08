"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { CarFront, ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n } from "@/components/layout/LangProvider";

const SWIPE_THRESHOLD = 40;

type Props = { images: string[]; alt: string };

/**
 * معرض صور صفحة السيارة: صورة كبيرة + أسهم + سحب باللمس + كيبورد + صور مصغرة.
 * بيحمّل الصورة الحالية واللي جنبها بس، والأولى preload لأنها الـ LCP.
 */
export default function CarGallery({ images, alt }: Props) {
  const { t } = useI18n();
  const g = t.catalog.gallery;
  const list = images.filter(Boolean);
  const count = list.length;

  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);

  function go(i: number) {
    if (count) setIndex(((i % count) + count) % count);
  }
  const isRtl = () => (rootRef.current ? getComputedStyle(rootRef.current).direction === "rtl" : true);

  function onPointerUp(e: React.PointerEvent) {
    const start = startX.current;
    startX.current = null;
    if (start === null || count < 2) return;
    const dx = e.clientX - start;
    if (Math.abs(dx) < SWIPE_THRESHOLD) return;
    const forward = isRtl() ? dx > 0 : dx < 0;
    go(index + (forward ? 1 : -1));
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (count < 2 || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
    e.preventDefault();
    // في RTL السهم الشمال = التالي
    const forward = (e.key === "ArrowLeft") === isRtl();
    go(index + (forward ? 1 : -1));
  }

  if (count === 0) {
    return (
      <div className="flex aspect-[16/10] w-full items-center justify-center rounded-2xl bg-slate-100 text-slate-300">
        <CarFront size={64} strokeWidth={1.2} />
      </div>
    );
  }

  const next = (index + 1) % count;
  const prev = (index - 1 + count) % count;
  const arrow =
    "absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-md ring-1 ring-black/5 transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-brand";

  return (
    <div>
      <div
        ref={rootRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={alt}
        tabIndex={count > 1 ? 0 : undefined}
        onKeyDown={onKeyDown}
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (startX.current = null)}
        className="relative aspect-[16/10] w-full touch-pan-y select-none overflow-hidden rounded-2xl bg-white outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        {list.map((src, i) =>
          (i === index || i === next || i === prev) && !failed[src] ? (
            <Image
              key={`${src}-${i}`}
              src={src}
              alt={count > 1 ? `${alt} - ${g.image(i + 1, count)}` : alt}
              fill
              sizes="(min-width: 1152px) 640px, (min-width: 1024px) 56vw, 100vw"
              preload={i === 0}
              draggable={false}
              onError={() => setFailed((f) => ({ ...f, [src]: true }))}
              aria-hidden={i !== index}
              className={`pointer-events-none object-contain transition-opacity duration-300 ${i === index ? "opacity-100" : "opacity-0"}`}
            />
          ) : null,
        )}

        {count > 1 && (
          <>
            <button type="button" onClick={() => go(index - 1)} aria-label={g.prev}
              onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()}
              className={`${arrow} start-3`}>
              <ChevronRight size={22} className="ltr:rotate-180" />
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label={g.next}
              onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()}
              className={`${arrow} end-3`}>
              <ChevronLeft size={22} className="ltr:rotate-180" />
            </button>
            <span className="absolute bottom-3 start-3 rounded-full bg-navy-deep/80 px-2.5 py-1 text-xs font-bold text-white" aria-live="polite">
              <bdi dir="ltr">{index + 1} / {count}</bdi>
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className="no-scrollbar mt-3 flex gap-2 overflow-x-auto p-0.5">
          {list.map((src, i) => (
            <li key={`${src}-${i}`} className="shrink-0">
              <button type="button" onClick={() => go(i)} aria-label={g.image(i + 1, count)} aria-current={i === index}
                className={`relative block h-16 w-24 overflow-hidden rounded-xl bg-white ring-2 transition-all ${i === index ? "ring-brand" : "opacity-70 ring-transparent hover:opacity-100"}`}>
                {!failed[src] && <Image src={src} alt="" fill sizes="96px" className="object-contain" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
