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
    <section className="px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#0A66FF]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>На главную</span>
        </Link>

        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Акции сервиса (демо-примеры)
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          Готовый блок под сезонные предложения и первый визит без надуманных таймеров обратного отсчёта.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {PROMOS.map((promo) => (
            <article key={promo.id} className="ceramic-card flex flex-col justify-between rounded-3xl p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">
                  <Sparkles className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                  <span>{promo.badge}</span>
                </span>
                <h2 className="mt-3 text-xl font-bold text-slate-900">{promo.title}</h2>
                <p className="mt-2 text-lg font-extrabold text-[#0A66FF]">{promo.benefit}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{promo.details}</p>
              </div>

              <div className="mt-5 border-t border-slate-900/8 pt-4">
                <p className="text-xs text-slate-500">{promo.validLabel}</p>
                <Link
                  href="/#booking"
                  className="btn-press mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0A66FF] px-4 text-sm font-semibold text-white hover:bg-[#004ECC]"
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
