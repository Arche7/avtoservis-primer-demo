import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarClock, CheckCircle2, Clock } from "lucide-react";
import { SERVICES, SITE_INFO } from "@/data/autoservice";
import { formatRub } from "@/lib/booking";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    return { title: `Услуга не найдена — ${SITE_INFO.brandName}` };
  }
  return {
    title: `${service.name} в Люберцах — ${SITE_INFO.brandName} (Демо)`,
    description: `${service.summary} Цена от ${service.priceFrom} ₽.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  return (
    <section className="px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#4B525C] hover:text-[#D42A20]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>На главную</span>
        </Link>

        <div className="paper-card mt-4 rounded-3xl p-6 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full bg-[#D42A20]/10 px-3 py-1 text-xs font-semibold text-[#D42A20]">
              {SITE_INFO.district} · Демо-страница услуги
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4B525C] tabular-nums">
              <Clock className="h-4 w-4 text-[#D42A20]" aria-hidden="true" />
              <span>От {service.durationMin} минут</span>
            </span>
          </div>

          <h1 className="font-display mt-4 text-4xl font-medium text-[#0F1114] sm:text-5xl">
            {service.name} в Люберцах
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#4B525C]">{service.summary}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="font-display text-4xl font-semibold text-[#0F1114] tabular-nums">
              от {formatRub(service.priceFrom)}
            </span>
            <Link
              href="/#booking"
              className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D42A20] px-6 text-sm font-semibold text-white hover:bg-[#B8231A]"
            >
              <CalendarClock className="h-4 w-4" aria-hidden="true" />
              <span>Записаться на свободное время</span>
            </Link>
          </div>

          <div className="mt-8 grid gap-6 border-t border-black/10 pt-6 md:grid-cols-2">
            <div>
              <h2 className="text-lg font-bold text-[#0F1114]">Что входит в обслуживание</h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#0F1114]">
                {service.includes.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#157A4C]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#0F1114]">Основные работы и цены</h2>
              <div className="mt-3 divide-y divide-black/10 rounded-2xl border border-black/10 bg-[#ECEEF0] px-4">
                {service.works.map((work) => (
                  <div key={work.title} className="flex items-center justify-between gap-3 py-3 text-sm">
                    <div>
                      <p className="font-semibold text-[#0F1114]">{work.title}</p>
                      <p className="text-xs text-[#4B525C]">{work.duration}</p>
                    </div>
                    <span className="shrink-0 font-bold text-[#0F1114] tabular-nums">
                      от {formatRub(work.priceFrom)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-lg font-bold text-[#0F1114]">Другие направления</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {SERVICES.filter((s) => s.slug !== service.slug).map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}/`}
                className="inline-flex min-h-[42px] items-center rounded-full border border-black/12 bg-white px-4 text-sm font-semibold text-[#0F1114] hover:bg-[#101215] hover:text-white"
              >
                {other.shortName}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
