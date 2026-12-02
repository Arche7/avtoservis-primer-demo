"use client";

import { CalendarCheck2, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/autoservice";

interface FinalCtaSectionProps {
  onJumpToBooking: () => void;
}

export function FinalCtaSection({ onJumpToBooking }: FinalCtaSectionProps) {
  return (
    <section
      aria-label="Запись на визит"
      className="relative overflow-hidden bg-[#101215] px-4 py-24 text-center text-white sm:px-6 sm:py-32"
    >
      {/* Scrubbed brake-light aura */}
      <div
        data-glow
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(212,42,32,0.42) 0%, rgba(212,42,32,0.12) 48%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          Без живой очереди · {SITE_INFO.district}
        </p>
        <h2 className="font-display mt-3 text-4xl font-medium text-white sm:text-6xl">
          Окно на завтра уже свободно
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-slate-300 sm:text-lg">
          Выберите удобное время сейчас — мастер встретит автомобиль к назначенному часу и согласует смету до начала ремонта.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onJumpToBooking}
            className="btn-press inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D42A20] px-8 text-base font-semibold text-white shadow-lg shadow-[#D42A20]/30 hover:bg-[#B8231A] sm:w-auto"
          >
            <CalendarCheck2 className="h-5 w-5" aria-hidden="true" />
            <span>Записаться онлайн</span>
          </button>

          <a
            href={SITE_INFO.phoneHref}
            className="btn-press inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/8 px-7 text-base font-semibold text-white tabular-nums hover:bg-white/15 sm:w-auto"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{SITE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
