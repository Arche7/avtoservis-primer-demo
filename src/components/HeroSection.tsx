"use client";

import { ArrowDownRight, CalendarCheck2, Clock, MapPin, Phone } from "lucide-react";
import { DEMO_SCHEDULE, SITE_INFO } from "@/data/autoservice";
import { assetPath } from "@/lib/paths";

interface HeroSectionProps {
  onQuickSlotPick: (dayId: string, time: string) => void;
  onJumpToBooking: () => void;
}

export function HeroSection({ onQuickSlotPick, onJumpToBooking }: HeroSectionProps) {
  const todaySchedule = DEMO_SCHEDULE[0];
  const nextSlots = todaySchedule.slots.filter((s) => s.available).slice(0, 4);

  return (
    <section className="relative -mt-[76px] flex min-h-[100dvh] flex-col justify-end overflow-hidden bg-[#101215] px-4 pb-10 pt-[100px] text-white sm:-mt-[84px] sm:px-6 sm:pb-14 sm:pt-[120px]">
      {/* Background Studio Photo with GSAP load zoom + scroll parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div data-parallax="0.14" className="h-full w-full">
          <img
            data-hero-img
            src={assetPath("/images/studio-car-hero.jpg")}
            alt="Автомобиль в тёмной студии на поворотном подиуме — демо-визуализация"
            width={1344}
            height={768}
            className="h-full w-full object-cover object-[62%_center] opacity-85"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(16,18,21,0.92) 0%, rgba(16,18,21,0.68) 48%, rgba(16,18,21,0.34) 100%), linear-gradient(180deg, rgba(16,18,21,0.45) 0%, rgba(16,18,21,0.12) 45%, rgba(16,18,21,0.96) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          {/* Left: Editorial Display H1 + Immediate Mobile Actions */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#D42A20]" aria-hidden="true" />
                <span>{SITE_INFO.district} · {SITE_INFO.address}</span>
              </span>
              <span className="rounded-full border border-white/15 bg-white/8 px-2.5 py-0.5 text-[11px] font-semibold text-slate-200">
                демо-версия
              </span>
            </div>

            <h1 className="font-display mt-4 text-[2.65rem] font-medium leading-[0.96] text-white sm:text-6xl lg:text-[5.25rem]">
              Ремонт и обслуживание автомобилей в Люберцах
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Запишитесь онлайн на точное время. Открытый прайс от 900 ₽, цену согласуем до начала работ.
            </p>

            {/* Primary CTA + Phone */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onJumpToBooking}
                className="btn-press inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#D42A20] px-7 py-3 text-base font-semibold text-white shadow-lg shadow-[#D42A20]/30 hover:bg-[#B8231A]"
              >
                <CalendarCheck2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Записаться на время</span>
              </button>

              <a
                href={SITE_INFO.phoneHref}
                className="btn-press inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/8 px-6 py-3 text-base font-semibold text-white tabular-nums backdrop-blur-md hover:bg-white/14"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-5 flex items-center gap-2 text-sm font-medium text-slate-300">
              <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" aria-hidden="true" />
              <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <span>{SITE_INFO.hours} · 3 поста с подъёмниками</span>
            </div>
          </div>

          {/* Right: Liquid Glass Live Slots Card */}
          <div className="lg:col-span-5">
            <div className="liquid-glass-dark-strong rounded-3xl p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                    Ближайшие окна · {todaySchedule.label}
                  </p>
                  <p className="mt-0.5 text-base font-bold text-white sm:text-lg">
                    Свободно на {todaySchedule.dateLabel}
                  </p>
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/12 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                  Демо-слоты
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-2">
                {nextSlots.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    onClick={() => onQuickSlotPick(todaySchedule.id, slot.time)}
                    className="btn-press group flex min-h-[56px] cursor-pointer flex-col items-start justify-center rounded-2xl border border-white/14 bg-white/[0.06] px-3.5 py-2 text-left transition-colors hover:border-[#D42A20] hover:bg-[#D42A20]/20"
                  >
                    <span className="flex w-full items-center justify-between text-base font-bold text-white tabular-nums">
                      <span>{slot.time}</span>
                      <ArrowDownRight
                        className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-[11px] font-medium text-[#34D399]">{slot.bay}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
