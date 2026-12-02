"use client";

import { useState } from "react";
import { Calculator, CalendarCheck2, Info } from "lucide-react";
import { CAR_CLASSES, SERVICES, type CarClassOption } from "@/data/autoservice";
import { calculateEstimate, formatRub } from "@/lib/booking";

interface PriceCalculatorProps {
  onBookEstimated: (serviceSlug: string) => void;
}

export function PriceCalculator({ onBookEstimated }: PriceCalculatorProps) {
  const [carClassId, setCarClassId] = useState<CarClassOption["id"]>("sedan");
  const [serviceSlug, setServiceSlug] = useState<string>(SERVICES[0].slug);

  const estimate = calculateEstimate(serviceSlug, carClassId);

  return (
    <section id="calculator" className="scroll-mt-24 px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        <div className="liquid-glass-strong rounded-3xl p-5 sm:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0A66FF]/10 px-3 py-1 text-xs font-semibold text-[#0A66FF]">
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Калькулятор стоимости · Демо</span>
              </div>
              <h2 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
                Прикиньте бюджет по классу автомобиля
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Выберите тип кузова и направление — стоимость пересчитается мгновенно.
              </p>

              {/* Step A: Car Class */}
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  1. Класс автомобиля
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {CAR_CLASSES.map((item) => {
                    const active = item.id === carClassId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCarClassId(item.id)}
                        className={`btn-press flex min-h-[68px] cursor-pointer flex-col justify-between rounded-2xl border p-3 text-left transition-colors ${
                          active
                            ? "border-[#0A66FF] bg-[#0A66FF] text-white shadow-sm"
                            : "border-slate-900/10 bg-white text-slate-900 hover:border-[#0A66FF]/40"
                        }`}
                      >
                        <span className="text-sm font-bold">{item.label}</span>
                        <span className={`text-[11px] leading-tight ${active ? "text-blue-100" : "text-slate-500"}`}>
                          {item.examples}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step B: Service */}
              <div className="mt-5">
                <label htmlFor="calc-service" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  2. Вид работ
                </label>
                <select
                  id="calc-service"
                  value={serviceSlug}
                  onChange={(e) => setServiceSlug(e.target.value)}
                  className="mt-2 min-h-[48px] w-full rounded-2xl border border-slate-900/12 bg-white px-4 text-base font-semibold text-slate-900"
                >
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name} (база от {formatRub(s.priceFrom)})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Result Card */}
            <div className="lg:col-span-5">
              {estimate && (
                <div className="ceramic-card rounded-3xl p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Предварительная оценка
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-slate-900 tabular-nums sm:text-4xl">
                    от {formatRub(estimate.adjustedPrice)}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-600 tabular-nums">
                    Обычный диапазон по этому классу: {formatRub(estimate.adjustedPrice)} –{" "}
                    {formatRub(estimate.rangeMax)}
                  </p>

                  <div className="mt-4 flex items-start gap-2 rounded-2xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-950">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                    <span>{estimate.disclaimer}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookEstimated(estimate.service.slug)}
                    className="btn-press mt-4 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#0A66FF] px-5 text-sm font-semibold text-white shadow-sm hover:bg-[#004ECC]"
                  >
                    <CalendarCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Записаться на «{estimate.service.shortName}»</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
