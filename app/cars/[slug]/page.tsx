import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import CarView from "@/components/catalog/CarView";
import JsonLd from "@/components/seo/JsonLd";
import DocTitle from "@/components/seo/DocTitle";
import { getCarPage, getCatalog } from "@/lib/catalog";
import { carParam, carPath, safeDecode } from "@/lib/routes";
import { carDescription, carJsonLd, carKeywords, carTitles, pageMetadata } from "@/lib/seo";

// static + بتتجدد كل 60 ثانية. أي سيارة جديدة بتتبني أول ما حد يفتحها،
// والسيارة اللي تتخفي أو تتمسح بتبقى 404 بعد أول تجديد.
export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { cars } = await getCatalog();
  return cars.map((car) => ({ slug: carParam(car) }));
}

async function load(params: Props["params"]) {
  const { slug } = await params;
  const param = safeDecode(slug);
  const data = await getCarPage(param);
  if (!data) notFound();
  return { ...data, param };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { car, category } = await load(params);
  return pageMetadata({
    title: carTitles(car).ar,
    description: carDescription(car, category),
    path: carPath(car),
    images: car.images,
    keywords: carKeywords(car, category),
  });
}

export default async function CarPage({ params }: Props) {
  const { car, category, related, param } = await load(params);

  // لو اسم العربية أو الموديل اتغيّر، الرابط القديم يحوّل للجديد (308) بدل صفحة مكررة
  if (param !== carParam(car)) permanentRedirect(carPath(car));

  const titles = carTitles(car);
  return (
    <>
      <JsonLd data={carJsonLd({ car, category })} />
      <DocTitle ar={titles.arFull} en={titles.enFull} />
      <CarView car={car} category={category} related={related} />
    </>
  );
}
