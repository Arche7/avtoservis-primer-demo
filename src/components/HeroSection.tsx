"use client";

import { motion } from "motion/react";
import { ArrowDownRight, CalendarCheck2, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import { DEMO_SCHEDULE, SITE_INFO } from "@/data/autoservice";

interface HeroSectionProps {
  onQuickSlotPick: (dayId: string, time: string) => void;
  onJumpToBooking: () => void;
}

export function HeroSection({ onQuickSlotPick, onJumpToBooking }: HeroSectionProps) {
  const todaySchedule = DEMO_SCHEDULE[0];
  const nextSlots = todaySchedule.slots.filter((s) => s.available).slice(0, 4);

  return (
    <section className="px-4 pb-8 pt-4 sm:px-6 sm:pb-12 sm:pt-7">
      <div className="mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Core Offer — Above the Fold on Mobile (360-414px) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0A66FF]/20 bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#0A66FF] shadow-xs">
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Онлайн-запись по слотам · Без очереди и регистрации</span>
          </div>

          <h1 className="mt-3.5 text-[1.85rem] font-extrabold leading-[1.1] text-slate-900 sm:text-4xl lg:text-[2.85rem]">
            Автосервис в Люберцах — честный ремонт и ТО по записи к точному времени
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Открытые цены от 900 ₽, выбор свободного окна на подъёмнике онлайн и согласование сметы до начала работ.
          </p>

          {/* Key info visible without scrolling on mobile */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 shrink-0 text-[#0A66FF]" aria-hidden="true" />
              <span>{SITE_INFO.hours}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 shrink-0 text-[#0A66FF]" aria-hidden="true" />
              <span>{SITE_INFO.address} (демо)</span>
            </span>
          </div>

          {/* Primary Actions */}
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onJumpToBooking}
              className="btn-press inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#0A66FF] px-6 py-3 text-base font-semibold text-white shadow-md shadow-[#0A66FF]/20 hover:bg-[#004ECC]"
            >
              <CalendarCheck2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Записаться на время</span>
            </button>

            <a
              href={SITE_INFO.phoneHref}
              className="btn-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-slate-900/12 bg-white px-5 py-3 text-base font-semibold text-slate-900 tabular-nums shadow-xs hover:bg-slate-50"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#0A66FF]" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Liquid Glass Live Slots Card */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
          className="lg:col-span-5"
        >
          <div className="liquid-glass-strong rounded-3xl p-4 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#0A66FF]">
                  Ближайшие окна · {todaySchedule.label}
                </p>
                <h2 className="mt-0.5 text-lg font-bold text-slate-900 sm:text-xl">
                  Свободное время на {todaySchedule.dateLabel}
                </h2>
              </div>
              <span className="shrink-0 rounded-full border border-emerald-600/20 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                Демо-слоты
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {nextSlots.map((slot) => (
                <button
                  key={slot.time}
                  type="button"
                  onClick={() => onQuickSlotPick(todaySchedule.id, slot.time)}
                  className="btn-press group flex min-h-[60px] cursor-pointer flex-col items-start justify-center rounded-2xl border border-slate-900/10 bg-white px-3.5 py-2.5 text-left shadow-xs transition-colors hover:border-[#0A66FF] hover:bg-[#EFF6FF]"
                >
                  <span className="flex w-full items-center justify-between text-base font-bold text-slate-900 tabular-nums group-hover:text-[#0A66FF]">
                    <span>{slot.time}</span>
                    <ArrowDownRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0A66FF]" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-emerald-700">
                    Свободно · {slot.bay}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-900/10 pt-3.5 text-xs text-slate-600">
              <span>Подтверждение в Telegram, MAX или звонком</span>
              <span className="font-semibold text-slate-900">Гарантия до 12 мес.</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
