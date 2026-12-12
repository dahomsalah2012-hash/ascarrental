import type { Car } from "@/data/cars";
import CarCard from "./CarCard";

type Props = { cars: Car[]; className?: string };

/**
 * شبكة كروت السيارات بنظام masonry: كل كارت طوله على حسب نسبة صورته،
 * فالكروت مش متساوية والصورة بتملا مكانها من غير فراغات.
 */
export default function CarGrid({ cars, className = "" }: Props) {
  return (
    <div className={`gap-5 sm:columns-2 lg:columns-3 ${className}`}>
      {cars.map((car) => (
        <div key={car.id} className="mb-5 break-inside-avoid">
          <CarCard car={car} />
        </div>
      ))}
    </div>
  );
}
