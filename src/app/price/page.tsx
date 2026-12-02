import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FullPriceClient } from "@/components/FullPriceClient";
import { SITE_INFO } from "@/data/autoservice";

export const metadata: Metadata = {
  title: `Полный прайс-лист — ${SITE_INFO.brandName} (${SITE_INFO.district})`,
  description:
    "Открытый прайс-лист автосервиса в Люберцах с фильтром по категориям: ТО, диагностика, ходовая, тормоза, кондиционеры и шиномонтаж (демо).",
};

export default function PricePage() {
  return (
    <section className="px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#4B525C] hover:text-[#D42A20]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>На главную</span>
        </Link>

        <h1 className="font-display mt-3 text-4xl font-medium text-[#0F1114] sm:text-6xl">
          Полный прайс-лист на работы
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4B525C] sm:text-base">
          Цены указаны «от N ₽» для базового класса авто (демо-прайс). Точная стоимость определяется мастером до начала ремонта.
        </p>

        <FullPriceClient />
      </div>
    </section>
  );
}
