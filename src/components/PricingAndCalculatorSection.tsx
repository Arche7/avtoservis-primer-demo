"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, CalendarCheck2, Car, Info } from "lucide-react";
import { CAR_CLASSES, FULL_PRICE_LIST, SERVICES, type CarClassOption } from "@/data/autoservice";
import { calculateEstimate, formatRub } from "@/lib/booking";

interface PricingAndCalculatorSectionProps {
  onSelectServiceForBooking: (serviceSlug: string) => void;
}

export function PricingAndCalculatorSection({
  onSelectServiceForBooking,
}: PricingAndCalculatorSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [carClassId, setCarClassId] = useState<CarClassOption["id"]>("sedan");
  const [calcServiceSlug, setCalcServiceSlug] = useState<string>(SERVICES[0].slug);

  const categories = useMemo(
    () => [{ id: "all", label: "Все" }, ...SERVICES.map((s) => ({ id: s.shortName, label: s.shortName }))],
    [],
  );

  const groupedServices = useMemo(() => {
    return SERVICES.filter((s) => activeCategory === "all" || s.shortName === activeCategory);
  }, [activeCategory]);

  const estimate = calculateEstimate(calcServiceSlug, carClassId);

  return (
    <section id="prices" className="scroll-mt-24 bg-[#ECEEF0] px-4 py-14 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Heading + Category Filter Pills */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-4xl font-medium text-[#0F1114] sm:text-5xl lg:text-6xl">
              Цены видны до звонка
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4B525C] sm:text-base">
              Основные работы с ценой «от». Полный прайс с поиском на отдельной странице.
            </p>
          </div>
          <Link
            href="/price/"
            className="btn-press inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-5 text-sm font-semibold text-[#0F1114] hover:bg-[#101215] hover:text-white"
          >
            <span>Полный прайс ({FULL_PRICE_LIST.length} позиций)</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Категории прайса">
          {categories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`btn-press min-h-[40px] cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-[#101215] text-white"
                    : "border border-black/12 bg-white text-[#0F1114] hover:bg-[#E2E5E8]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 2-Column Architectural Split: Left = Grouped Paper Price Lists, Right = Sticky Calculator */}
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {groupedServices.map((service) => (
              <div key={service.slug} className="paper-card rounded-3xl p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-black/10 pb-3">
                  <h3 className="text-lg font-bold text-[#0F1114]">{service.name}</h3>
                  <Link
                    href={`/services/${service.slug}/`}
                    className="shrink-0 text-xs font-semibold text-[#D42A20] hover:underline"
                  >
                    Подробнее →
                  </Link>
                </div>

                <div className="divide-y divide-black/8">
                  {service.works.map((work) => (
                    <div
                      key={work.title}
                      className="flex items-center justify-between gap-3 py-3.5 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-[#0F1114]">{work.title}</p>
                        <p className="text-xs text-[#4B525C]">{work.duration}</p>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className="font-bold text-[#0F1114] tabular-nums sm:text-base">
                          от {formatRub(work.priceFrom)}
                        </span>
                        <button
                          type="button"
                          aria-label={`Записаться на ${work.title}`}
                          onClick={() => onSelectServiceForBooking(service.slug)}
                          className="btn-press flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-black/12 bg-[#ECEEF0] text-[#0F1114] hover:border-[#D42A20] hover:bg-[#D42A20] hover:text-white"
                        >
                          <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right Sticky Calculator (matches avtoservis-demo) */}
          <aside id="calculator" className="scroll-mt-24 lg:sticky lg:top-24 lg:col-span-5">
            <div className="paper-card rounded-3xl p-5 sm:p-7">
              <h3 className="text-xl font-bold text-[#0F1114] sm:text-2xl">
                Сколько это будет стоить
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#4B525C]">
                Класс автомобиля · Демо-калькулятор
              </p>

              <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {CAR_CLASSES.map((item) => {
                  const active = item.id === carClassId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCarClassId(item.id)}
                      className={`btn-press flex min-h-[74px] cursor-pointer flex-col justify-between rounded-2xl border p-3.5 text-left transition-colors ${
                        active
                          ? "border-[#101215] bg-white ring-2 ring-[#101215]"
                          : "border-black/12 bg-white hover:border-black/35"
                      }`}
                    >
                      <span className="flex items-center gap-1.5 text-sm font-bold text-[#0F1114]">
                        <Car
                          className={`h-4 w-4 shrink-0 ${active ? "text-[#D42A20]" : "text-[#4B525C]"}`}
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </span>
                      <span className="mt-1 text-[11px] leading-tight text-[#4B525C]">
                        {item.examples}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5">
                <label htmlFor="calc-service" className="block text-xs font-semibold uppercase tracking-widest text-[#4B525C]">
                  Работа
                </label>
                <select
                  id="calc-service"
                  value={calcServiceSlug}
                  onChange={(e) => setCalcServiceSlug(e.target.value)}
                  className="mt-2 min-h-[48px] w-full rounded-2xl border border-black/15 bg-white px-4 text-sm font-semibold text-[#0F1114]"
                >
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name} (база от {formatRub(s.priceFrom)})
                    </option>
                  ))}
                </select>
              </div>

              {estimate && (
                <div className="mt-6 border-t border-black/10 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#4B525C]">
                    Ориентировочно
                  </p>
                  <p className="font-display mt-1 text-5xl font-semibold text-[#0F1114] tabular-nums">
                    от {formatRub(estimate.adjustedPrice)}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#4B525C] tabular-nums">
                    Обычный диапазон: {formatRub(estimate.adjustedPrice)} – {formatRub(estimate.rangeMax)}
                  </p>

                  <div className="mt-3.5 flex items-start gap-2 rounded-2xl bg-[#ECEEF0] p-3 text-xs leading-relaxed text-[#4B525C]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D42A20]" aria-hidden="true" />
                    <span>{estimate.disclaimer}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForBooking(estimate.service.slug)}
                    className="btn-press mt-4 flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D42A20] px-6 text-sm font-semibold text-white shadow-sm hover:bg-[#B8231A]"
                  >
                    <CalendarCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Записаться на «{estimate.service.shortName}»</span>
                  </button>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
