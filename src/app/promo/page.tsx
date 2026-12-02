import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarClock, Sparkles } from "lucide-react";
import { PROMOS, SITE_INFO } from "@/data/autoservice";

export const metadata: Metadata = {
  title: `Акции и спецпредложения — ${SITE_INFO.brandName} (Демо)`,
  description: "Демонстрационная страница акций автосервиса в Люберцах.",
};

export default function PromoPage() {
  return (
    <section className="px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#4B525C] hover:text-[#D42A20]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>На главную</span>
        </Link>

        <h1 className="font-display mt-3 text-4xl font-medium text-[#0F1114] sm:text-6xl">
          Акции сервиса (демо-примеры)
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4B525C] sm:text-base">
          Готовый блок под сезонные предложения и первый визит без надуманных таймеров обратного отсчёта.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {PROMOS.map((promo) => (
            <article key={promo.id} className="paper-card flex flex-col justify-between rounded-3xl p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D42A20]/10 px-3 py-1 text-xs font-semibold text-[#D42A20]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{promo.badge}</span>
                </span>
                <h2 className="mt-3 text-xl font-bold text-[#0F1114]">{promo.title}</h2>
                <p className="font-display mt-2 text-3xl font-semibold text-[#D42A20]">{promo.benefit}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#4B525C]">{promo.details}</p>
              </div>

              <div className="mt-5 border-t border-black/10 pt-4">
                <p className="text-xs text-[#4B525C]">{promo.validLabel}</p>
                <Link
                  href="/#booking"
                  className="btn-press mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#101215] px-4 text-sm font-semibold text-white hover:bg-[#D42A20]"
                >
                  <CalendarClock className="h-4 w-4" aria-hidden="true" />
                  <span>Записаться по акции</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
