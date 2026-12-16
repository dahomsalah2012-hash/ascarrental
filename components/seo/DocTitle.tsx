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
    // المتصفح بيشيل المسافات الزيادة من document.title. لو ما شلناهاش هنا كمان (اسم عربية آخره مسافة)
    // المقارنة تحت عمرها ما تتساوى، والـ observer يلف للأبد والصفحة تعلّق.
    const title = (lang === "en" ? en : ar).replace(/\s+/g, " ").trim();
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
