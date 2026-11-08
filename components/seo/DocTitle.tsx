"use client";
import { useEffect } from "react";
import { useI18n } from "@/components/layout/LangProvider";

/**
 * عنوان التاب حسب لغة الزائر.
 * السيرفر دايمًا بيرندر العنوان العربي (هو اللي جوجل بيشوفه)، ولو الزائر مختار إنجليزي بنبدّله هنا.
 * الـ MutationObserver عشان لو Next حدّث الـ <title> بعدنا (metadata streaming) نرجّعه للإنجليزي.
 */
export default function DocTitle({ ar, en }: { ar: string; en: string }) {
  const { lang } = useI18n();

  useEffect(() => {
    const title = lang === "en" ? en : ar;
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    if (lang !== "en") return;

    const observer = new MutationObserver(apply);
    observer.observe(document.head, { subtree: true, childList: true, characterData: true });
    return () => observer.disconnect();
  }, [lang, ar, en]);

  return null;
}
