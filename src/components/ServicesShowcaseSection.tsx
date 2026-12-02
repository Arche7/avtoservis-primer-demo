"use client";

import Link from "next/link";
import { ArrowRight, CalendarCheck2, Clock } from "lucide-react";
import { SERVICES } from "@/data/autoservice";
import { formatRub } from "@/lib/booking";
import { assetPath } from "@/lib/paths";

interface ServicesShowcaseSectionProps {
  onSelectServiceForBooking: (serviceSlug: string) => void;
}

const SERVICE_IMAGES: Record<string, string> = {
  to: "/images/studio-car-hero.jpg",
  diagnostics: "/images/studio-optics-macro.jpg",
  suspension: "/images/studio-brakes-macro.jpg",
  brakes: "/images/studio-brakes-macro.jpg",
  ac: "/images/studio-optics-macro.jpg",
  tires: "/images/studio-car-hero.jpg",
};

export function ServicesShowcaseSection({
  onSelectServiceForBooking,
}: ServicesShowcaseSectionProps) {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-white/10 bg-[#101215] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D42A20]">
              Направления цеха
            </p>
            <h2 className="font-display mt-2 text-4xl font-medium text-white sm:text-5xl lg:text-6xl">
              Шесть работ, которые мы делаем каждый день
            </h2>
          </div>
          <Link
            href="/price/"
            className="btn-press inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-white/18 bg-white/8 px-5 text-sm font-semibold text-white hover:bg-white/14"
          >
            <span>Все услуги и прайс</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Horizontal scroll-linked track on desktop (>= 1024px), clean grid/row on tablet & mobile */}
      <div data-pan className="mt-10 overflow-hidden px-4 sm:px-6">
        <div
          data-pan-track
          className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:flex lg:max-w-none lg:w-max lg:gap-6 lg:px-[max(1rem,calc((100vw-80rem)/2))]"
        >
          {SERVICES.map((service, index) => (
            <article
              key={service.slug}
              className="asphalt-card group flex flex-col justify-between overflow-hidden rounded-3xl lg:w-[400px] lg:shrink-0"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171A1F]">
                <img
                  src={assetPath(SERVICE_IMAGES[service.slug] || "/images/studio-car-hero.jpg")}
                  alt={`Демо-иллюстрация услуги: ${service.name}`}
                  width={800}
                  height={500}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#171A1F] via-transparent to-black/25"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-xs font-semibold text-slate-200 backdrop-blur-md tabular-nums">
                  0{index + 1} · от {formatRub(service.priceFrom)}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="h-3.5 w-3.5 text-[#D42A20]" aria-hidden="true" />
                      <span>~{service.durationMin} мин</span>
                    </span>
                    <Link
                      href={`/services/${service.slug}/`}
                      className="font-semibold text-slate-300 hover:text-white"
                    >
                      Подробнее →
                    </Link>
                  </div>
                  <h3 className="mt-2.5 text-xl font-bold text-white">{service.shortName}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{service.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectServiceForBooking(service.slug)}
                  className="btn-press mt-5 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold text-white hover:bg-[#D42A20]"
                >
                  <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                  <span>Записаться · от {formatRub(service.priceFrom)}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
