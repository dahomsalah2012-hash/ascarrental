"use client";
import { useState } from "react";
import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fit?: keyof typeof FIT;
};

const FIT = {
  contain: "object-contain",
  cover: "object-cover", // الصورة تملا المساحة كلها (ممكن الأطراف تتقص)
  // cover على الموبايل والتابلت بس، والقص ناحية المفتاح لأنه أوضح جزء في صورة الهيرو
  "cover-below-lg": "object-cover object-[30%_50%] lg:object-contain lg:object-center",
};

export default function Photo({ src, alt, className = "", sizes = "100vw", priority, fit = "contain" }: Props) {
  const [failed, setFailed] = useState(false);
  const pos = className.includes("absolute") ? "" : "relative";
  return (
    <div className={`${pos} overflow-hidden bg-slate-200 ${className}`}>
      {src && !failed && (
        <Image src={src} alt={alt} fill sizes={sizes} preload={priority}
          onError={() => setFailed(true)} className={FIT[fit]} />
      )}
    </div>
  );
}
