import type { NextConfig } from "next";

// هيدرز أمان لكل الصفحات. مفيش CSP على السكريبتات عشان ما نكسرش Google Tag Manager
// وأي tags بتتضاف منه، بس بنقفل الحاجات الخطيرة (iframe / object / base / forms).
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  {
    key: "Content-Security-Policy",
    value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // صور Supabase بتترفع باسم عشوائي جديد كل مرة، فينفع نخزّن النسخة المضغوطة مدة طويلة
    minimumCacheTTL: 2678400, // 31 يوم
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
    ],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/admin", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  async redirects() {
    // /cars و /categories من غير اسم بيروحوا لقسم الفئات في الرئيسية بدل 404
    return [
      { source: "/cars", destination: "/#categories", permanent: false },
      { source: "/categories", destination: "/#categories", permanent: false },
    ];
  },
};

export default nextConfig;
