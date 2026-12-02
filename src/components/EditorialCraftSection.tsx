"use client";

import { CalendarCheck2, Gauge, ShieldCheck } from "lucide-react";
import { assetPath } from "@/lib/paths";

interface EditorialCraftSectionProps {
  onSelectServiceForBooking: (serviceSlug: string) => void;
}

export function EditorialCraftSection({
  onSelectServiceForBooking,
}: EditorialCraftSectionProps) {
  return (
    <section
      aria-label="Точность и стандарты обслуживания"
      className="swiss-grid-dark relative overflow-hidden bg-[#090B0E] px-4 py-12 text-white sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
              Инженерный подход · Демо-стандарты
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
              Точность дилерского уровня без лишних накруток
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-300">
            Каждый узел проверяется инструментом, а клиент видит конкретные цифры износа и смету до начала ремонта.
          </p>
        </div>

        {/* Split Showcase 1: Brakes & Suspension */}
        <div className="grid overflow-hidden rounded-3xl border border-white/12 bg-[#11151E] lg:grid-cols-12">
          <div className="group relative overflow-hidden lg:col-span-6">
            <img
              src={assetPath("/images/studio-brakes-macro.jpg")}
              alt="Демо-визуализация узла тормозной системы: вентилируемый диск и суппорт"
              width={1080}
              height={720}
              className="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-md">
              Демо-визуализация · Узел тормозов
            </span>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-400">
                <Gauge className="h-4 w-4" aria-hidden="true" />
                <span>Ходовая и тормозная система</span>
              </div>
              <h3 className="mt-2.5 text-2xl font-bold text-white sm:text-3xl">
                Замер износа до миллиметра, а не «пора менять на глаз»
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Измеряем остаточную толщину дисков микрометром, чистим и смазываем направляющие суппортов при каждой замене колодок. Протяжка колёс — динамометрическим ключом.
              </p>
            </div>

            <div className="mt-6">
              <dl className="grid grid-cols-3 divide-x divide-white/12 border-y border-white/12 py-3.5 text-center sm:text-left">
                <div className="pr-2 sm:pr-4">
                  <dt className="text-[11px] text-slate-400">Точность замера</dt>
                  <dd className="mt-0.5 text-lg font-extrabold text-white tabular-nums">0.1 мм</dd>
                </div>
                <div className="px-2 sm:px-4">
                  <dt className="text-[11px] text-slate-400">Замена колодок</dt>
                  <dd className="mt-0.5 text-lg font-extrabold text-sky-400 tabular-nums">от 1 500 ₽</dd>
                </div>
                <div className="pl-2 sm:pl-4">
                  <dt className="text-[11px] text-slate-400">Время на посту</dt>
                  <dd className="mt-0.5 text-lg font-extrabold text-amber-300 tabular-nums">~45 мин</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onSelectServiceForBooking("brakes")}
                className="btn-press mt-5 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-2xl bg-white px-5 text-sm font-semibold text-slate-950 hover:bg-slate-100"
              >
                <CalendarCheck2 className="h-4 w-4 text-[#0A66FF]" aria-hidden="true" />
                <span>Записаться на тормозную систему</span>
              </button>
            </div>
          </div>
        </div>

        {/* Split Showcase 2: Diagnostics & Optics */}
        <div className="grid overflow-hidden rounded-3xl border border-white/12 bg-[#11151E] lg:grid-cols-12">
          <div className="order-2 flex flex-col justify-between p-6 sm:p-8 lg:order-1 lg:col-span-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Электрика, диагностика и климат</span>
              </div>
              <h3 className="mt-2.5 text-2xl font-bold text-white sm:text-3xl">
                Понятный отчёт по всем блокам ЭБУ за 40 минут
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Читаем не просто код ошибки, а параметры датчиков в динамике, проверяем АКБ под нагрузкой и герметичность кондиционера перед заправкой R134a.
              </p>
            </div>

            <div className="mt-6">
              <dl className="grid grid-cols-3 divide-x divide-white/12 border-y border-white/12 py-3.5 text-center sm:text-left">
                <div className="pr-2 sm:pr-4">
                  <dt className="text-[11px] text-slate-400">Карта ошибок</dt>
                  <dd className="mt-0.5 text-lg font-extrabold text-white tabular-nums">100%</dd>
                </div>
                <div className="px-2 sm:px-4">
                  <dt className="text-[11px] text-slate-400">Диагностика</dt>
                  <dd className="mt-0.5 text-lg font-extrabold text-sky-400 tabular-nums">от 1 200 ₽</dd>
                </div>
                <div className="pl-2 sm:pl-4">
                  <dt className="text-[11px] text-slate-400">Осмотр при ТО</dt>
                  <dd className="mt-0.5 text-lg font-extrabold text-emerald-300 tabular-nums">0 ₽</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onSelectServiceForBooking("diagnostics")}
                className="btn-press mt-5 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-2xl bg-[#0A66FF] px-5 text-sm font-semibold text-white hover:bg-[#1E75FF]"
              >
                <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                <span>Записаться на диагностику</span>
              </button>
            </div>
          </div>

          <div className="group relative order-1 overflow-hidden lg:order-2 lg:col-span-6">
            <img
              src={assetPath("/images/studio-optics-macro.jpg")}
              alt="Демо-визуализация передней оптики и защитного блеска кузова в студии"
              width={1080}
              height={720}
              className="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-md">
              Демо-визуализация · Диагностика и уход
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
