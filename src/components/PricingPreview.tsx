"use client";

import Link from "next/link";
import { ArrowRight, Calculator, Wrench } from "lucide-react";
import { MAIN_PRICE_HIGHLIGHTS, SERVICES } from "@/data/autoservice";
import { formatRub } from "@/lib/booking";

interface PricingPreviewProps {
  onSelectServiceForBooking: (serviceSlug: string) => void;
}

export function PricingPreview({ onSelectServiceForBooking }: PricingPreviewProps) {
  return (
    <section id="prices" className="scroll-mt-24 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0A66FF]">
              Прозрачная смета
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Цены на популярные работы
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
              Базовая стоимость видна сразу на главной странице — без звонков «для уточнения цены».
            </p>
          </div>
          <Link
            href="/price/"
            className="btn-press inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-2xl border border-slate-900/12 bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-50"
          >
            <span>Весь прайс-лист ({SERVICES.length} направлений)</span>
            <ArrowRight className="h-4 w-4 text-[#0A66FF]" aria-hidden="true" />
          </Link>
        </div>

        {/* Highlights Grid */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MAIN_PRICE_HIGHLIGHTS.map((row) => (
            <div
              key={row.id}
              className="ceramic-card flex flex-col justify-between rounded-2xl p-4 transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-xs font-semibold text-[#0A66FF]">
                    {row.category}
                  </span>
                  <span className="text-xs font-medium text-slate-500 tabular-nums">{row.duration}</span>
                </div>
                <h3 className="mt-3 text-base font-bold leading-snug text-slate-900">{row.title}</h3>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-900/8 pt-3">
                <span className="text-lg font-extrabold text-slate-900 tabular-nums">
                  от {formatRub(row.priceFrom)}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectServiceForBooking(row.serviceSlug)}
                  className="btn-press min-h-[40px] cursor-pointer rounded-xl bg-slate-900 px-3 text-xs font-semibold text-white hover:bg-[#0A66FF]"
                >
                  Записаться
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Service Subpages Quick Links */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Подробно по услугам:</span>
          </span>
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}/`}
              className="inline-flex min-h-[38px] items-center rounded-xl border border-slate-900/10 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0A66FF] hover:text-[#0A66FF]"
            >
              {service.shortName}
            </Link>
          ))}
          <a
            href="#calculator"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#0A66FF]/10 px-3 text-xs font-semibold text-[#0A66FF] hover:bg-[#0A66FF]/15"
          >
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Калькулятор по классу авто</span>
          </a>
        </div>
      </div>
    </section>
  );
}
