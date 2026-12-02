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
    <section className="px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#0A66FF]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>На главную</span>
        </Link>

        <div className="ceramic-card mt-4 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#0A66FF]">
              {SITE_INFO.district} · Демо-страница услуги
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 tabular-nums">
              <Clock className="h-4 w-4 text-[#0A66FF]" aria-hidden="true" />
              <span>От {service.durationMin} минут</span>
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {service.name} в Люберцах
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">{service.summary}</p>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <span className="text-2xl font-extrabold text-[#0A66FF] tabular-nums">
              от {formatRub(service.priceFrom)}
            </span>
            <Link
              href="/#booking"
              className="btn-press inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#0A66FF] px-5 text-sm font-semibold text-white hover:bg-[#004ECC]"
            >
              <CalendarClock className="h-4 w-4" aria-hidden="true" />
              <span>Записаться на свободное время</span>
            </Link>
          </div>

          <div className="mt-8 grid gap-6 border-t border-slate-900/10 pt-6 md:grid-cols-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Что входит в обслуживание</h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                {service.includes.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">Основные работы и цены</h2>
              <div className="mt-3 divide-y divide-slate-900/8 rounded-2xl border border-slate-900/10 bg-slate-50 px-4">
                {service.works.map((work) => (
                  <div key={work.title} className="flex items-center justify-between gap-3 py-3 text-sm">
                    <div>
                      <p className="font-semibold text-slate-900">{work.title}</p>
                      <p className="text-xs text-slate-500">{work.duration}</p>
                    </div>
                    <span className="shrink-0 font-bold text-slate-900 tabular-nums">
                      от {formatRub(work.priceFrom)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Other Services */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-slate-900">Другие направления</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {SERVICES.filter((s) => s.slug !== service.slug).map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}/`}
                className="inline-flex min-h-[42px] items-center rounded-xl border border-slate-900/10 bg-white px-4 text-sm font-semibold text-slate-700 hover:border-[#0A66FF] hover:text-[#0A66FF]"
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
