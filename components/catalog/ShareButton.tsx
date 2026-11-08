"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import FacebookIcon from "@/components/ui/FacebookIcon";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { useI18n } from "@/components/layout/LangProvider";

type Props = {
  path: string;
  title: string;
  text: string;
  compact?: boolean; // أيقونة صغيرة للكروت (القايمة بتفتح لفوق عشان حواف الكارد ما تقصهاش)
  label?: string; // اسم الزرار لقارئ الشاشة في وضع الأيقونة
};

const ITEM =
  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-emerald-50";

/**
 * زرار المشاركة: على الموبايل بيفتح قايمة المشاركة بتاعة الجهاز،
 * وعلى الكمبيوتر (أو لو الجهاز مش بيدعمها) بيفتح قايمة واتساب وفيسبوك ونسخ الرابط.
 */
export default function ShareButton({ path, title, text, compact = false, label }: Props) {
  const { t } = useI18n();
  const s = t.catalog.share;
  const [url, setUrl] = useState<string | null>(null); // null = القايمة مقفولة
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function close() {
    clearTimeout(timer.current);
    setUrl(null);
    setCopied(false);
  }

  useEffect(() => {
    if (!url) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [url]);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function onClick() {
    if (url) return close();

    // الرابط بيتحسب وقت الضغط من الدومين الحالي
    const link = `${window.location.origin}${path}`;
    const touch = window.matchMedia("(pointer: coarse)").matches;

    if (touch && navigator.share) {
      try {
        await navigator.share({ title, text, url: link });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return; // الزائر قفل القايمة بنفسه
      }
    }
    setUrl(link);
  }

  async function copy() {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt(s.copy, url); // لو المتصفح منع النسخ، يظهر الرابط ينسخه بنفسه
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(close, 1800);
  }

  return (
    <div ref={rootRef} className={compact ? "relative shrink-0" : "relative"}>
      {compact ? (
        <button ref={triggerRef} type="button" onClick={onClick} aria-expanded={Boolean(url)}
          aria-label={label ?? s.button} title={s.button}
          className="flex size-10 items-center justify-center rounded-full text-navy ring-1 ring-navy/15 transition-colors hover:bg-emerald-50">
          <Share2 size={18} />
        </button>
      ) : (
        <button ref={triggerRef} type="button" onClick={onClick} aria-expanded={Boolean(url)}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold text-navy ring-1 ring-navy/15 transition-colors hover:bg-emerald-50">
          <Share2 size={18} /> {s.button}
        </button>
      )}

      {url && (
        <ul className={`absolute z-20 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-black/10 ${compact ? "bottom-full end-0 mb-2 w-56" : "inset-x-0 top-full mt-2"}`}>
          <li>
            <a href={`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`} target="_blank"
              rel="noopener noreferrer" onClick={close} className={ITEM}>
              <span className="text-[#25D366]"><WhatsAppIcon size={20} /></span> {s.whatsapp}
            </a>
          </li>
          <li>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank"
              rel="noopener noreferrer" onClick={close} className={ITEM}>
              <span className="text-[#1877F2]"><FacebookIcon size={20} /></span> {s.facebook}
            </a>
          </li>
          <li>
            <button type="button" onClick={copy} className={ITEM}>
              {copied ? <Check size={20} className="text-emerald-600" /> : <Link2 size={20} className="text-brand-ink" />}
              <span aria-live="polite">{copied ? s.copied : s.copy}</span>
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}
