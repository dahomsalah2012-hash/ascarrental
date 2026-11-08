/**
 * Structured data للـ SEO.
 * بنحوّل "<" لـ < عشان أي نص جاي من الداتا (زي اسم سيارة فيه </script>) ما يقدرش يكسر الـ script ويعمل XSS.
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
