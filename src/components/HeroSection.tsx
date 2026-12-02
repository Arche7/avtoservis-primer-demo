"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight, CalendarCheck2, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import { DEMO_SCHEDULE, SITE_INFO } from "@/data/autoservice";
import { assetPath } from "@/lib/paths";

interface HeroSectionProps {
  onQuickSlotPick: (dayId: string, time: string) => void;
  onJumpToBooking: () => void;
}

const STUDIO_VIEWS = [
  {
    id: "profile",
    tab: "01 · Пост ТО",
    image: "/images/studio-car-hero.jpg",
    alt: "Демо-визуализация автомобиля в тёмной студии на поворотном подиуме поста ТО",
    badge: "Демо-визуализация · Пост №1",
    caption: "Приёмка к назначенному часу и техобслуживание без очереди",
  },
  {
    id: "brakes",
    tab: "02 · Тормоза",
    image: "/images/studio-brakes-macro.jpg",
    alt: "Демо-визуализация тормозного диска и суппорта в студийном свете",
    badge: "Демо-визуализация · Пост №3",
    caption: "Замер износа дисков до 0.1 мм и обслуживание суппортов",
  },
  {
    id: "optics",
    tab: "03 · Диагностика",
    image: "/images/studio-optics-macro.jpg",
    alt: "Демо-визуализация передней LED-оптики и кузова автомобиля в студийном свете",
    badge: "Демо-визуализация · Пост №2",
    caption: "Компьютерная диагностика ЭБУ, электрика и уход за авто",
  },
] as const;

export function HeroSection({ onQuickSlotPick, onJumpToBooking }: HeroSectionProps) {
  const [activeViewId, setActiveViewId] = useState<(typeof STUDIO_VIEWS)[number]["id"]>("profile");
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  const activeView = STUDIO_VIEWS.find((v) => v.id === activeViewId) ?? STUDIO_VIEWS[0];
  const todaySchedule = DEMO_SCHEDULE[0];
  const nextSlots = todaySchedule.slots.filter((s) => s.available).slice(0, 4);

  return (
    <section
      ref={stageRef}
      className="swiss-grid-dark relative -mt-[76px] overflow-hidden bg-[#090B0E] px-4 pb-10 pt-[94px] text-white sm:-mt-[84px] sm:px-6 sm:pb-14 sm:pt-[110px]"
    >
      {/* Subtle studio ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(10,102,255,0.22)_0%,rgba(245,158,11,0.08)_45%,transparent_72%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left: Above-the-fold Offer & Key Info (360-414px first screen) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-semibold text-sky-300">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
              <span>Онлайн-запись по слотам · Без очереди и регистрации</span>
            </div>

            <h1 className="mt-4 text-[1.85rem] font-extrabold leading-[1.08] text-white sm:text-4xl lg:text-[2.9rem]">
              Автосервис в Люберцах — честный ремонт и ТО по записи к точному времени
            </h1>

            <p className="mt-3.5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Открытые цены от 900 ₽, выбор свободного окна на подъёмнике онлайн и точная смета до начала работ.
            </p>

            {/* Hours & Address visible without scroll on mobile */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>{SITE_INFO.hours}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{SITE_INFO.address} (демо)</span>
              </span>
            </div>

            {/* Primary Actions */}
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onJumpToBooking}
                className="btn-press inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#0A66FF] px-6 py-3 text-base font-semibold text-white shadow-lg shadow-[#0A66FF]/30 hover:bg-[#1E75FF]"
              >
                <CalendarCheck2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Записаться на время</span>
              </button>

              <a
                href={SITE_INFO.phoneHref}
                className="btn-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-white/18 bg-white/10 px-5 py-3 text-base font-semibold text-white tabular-nums hover:bg-white/16"
              >
                <Phone className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* GT7 / Porsche / Fractiona Studio Telemetry Strip */}
            <dl className="mt-6 grid grid-cols-3 divide-x divide-white/12 rounded-2xl border border-white/12 bg-white/[0.04] py-3 text-center sm:text-left">
              <div className="px-3 sm:px-4">
                <dt className="text-[11px] font-medium text-slate-400">Постов в цехе</dt>
                <dd className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-extrabold text-white tabular-nums sm:text-xl">
                  3 поста
                </dd>
              </div>
              <div className="px-3 sm:px-4">
                <dt className="text-[11px] font-medium text-slate-400">Прайс открыт</dt>
                <dd className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-extrabold text-sky-400 tabular-nums sm:text-xl">
                  от 900 ₽
                </dd>
              </div>
              <div className="px-3 sm:px-4">
                <dt className="text-[11px] font-medium text-slate-400">Гарантия</dt>
                <dd className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-extrabold text-amber-300 tabular-nums sm:text-xl">
                  12 мес.
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right: Cinematic Studio Viewport + Interactive View Switcher + Live Slots */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.52, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
            className="space-y-3.5 lg:col-span-6"
          >
            {/* Studio Car Stage */}
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0D1017] shadow-2xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeView.id}
                    initial={{ opacity: 0.25, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2, scale: 0.98 }}
                    transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
                    style={{ y: imageY, scale: imageScale }}
                    className="h-full w-full"
                  >
                    <img
                      src={assetPath(activeView.image)}
                      alt={activeView.alt}
                      width={1344}
                      height={768}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B0E]/90 via-transparent to-[#090B0E]/20"
                />

                <div className="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-md">
                  {activeView.badge}
                </div>

                <p className="absolute bottom-3.5 left-4 right-4 text-xs font-medium text-slate-200 sm:text-sm">
                  {activeView.caption}
                </p>
              </div>

              {/* Studio Angle / Mode Switcher (GT7 + Porsche style) */}
              <div
                className="grid grid-cols-3 gap-1.5 border-t border-white/10 bg-black/40 p-2"
                role="tablist"
                aria-label="Ракурсы студии сервиса"
              >
                {STUDIO_VIEWS.map((view) => {
                  const selected = view.id === activeViewId;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveViewId(view.id)}
                      className={`relative min-h-[40px] cursor-pointer rounded-xl px-2 py-1.5 text-xs font-semibold transition-colors ${
                        selected ? "text-white" : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="studio-view-tab"
                          transition={{ type: "spring", bounce: 0, duration: 0.28 }}
                          className="absolute inset-0 rounded-xl border border-white/20 bg-white/14"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{view.tab}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Liquid Glass Live Slots Strip */}
            <div className="liquid-glass-dark-strong rounded-3xl p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                    Ближайшие окна · {todaySchedule.label}
                  </p>
                  <h2 className="mt-0.5 text-base font-bold text-white sm:text-lg">
                    Свободное время на {todaySchedule.dateLabel}
                  </h2>
                </div>
                <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-400/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                  Демо-слоты
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {nextSlots.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    onClick={() => onQuickSlotPick(todaySchedule.id, slot.time)}
                    className="btn-press group flex min-h-[58px] cursor-pointer flex-col items-start justify-center rounded-2xl border border-white/14 bg-white/[0.07] px-3 py-2 text-left transition-colors hover:border-sky-400 hover:bg-[#0A66FF]/25"
                  >
                    <span className="flex w-full items-center justify-between text-sm font-bold text-white tabular-nums sm:text-base">
                      <span>{slot.time}</span>
                      <ArrowDownRight
                        className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-300"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-[11px] font-medium text-emerald-300">{slot.bay}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
