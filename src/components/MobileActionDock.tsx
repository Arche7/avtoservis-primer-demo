"use client";

import Link from "next/link";
import { CalendarClock, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/autoservice";

export function MobileActionDock() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 md:hidden"
      role="region"
      aria-label="Быстрые действия"
    >
      <div className="liquid-glass-dark-strong mx-auto grid max-w-md grid-cols-2 gap-2 rounded-2xl p-1.5">
        <a
          href={SITE_INFO.phoneHref}
          className="btn-press flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/10 px-3 text-sm font-semibold text-white"
        >
          <Phone className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
          <span>Позвонить</span>
        </a>
        <Link
          href="/#booking"
          className="btn-press flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0A66FF] px-3 text-sm font-semibold text-white shadow-sm"
        >
          <CalendarClock className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Записаться</span>
        </Link>
      </div>
    </div>
  );
}
