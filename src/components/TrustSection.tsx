import { BadgeCheck, FileCheck2, ShieldCheck, Star } from "lucide-react";
import { REVIEWS, SITE_INFO } from "@/data/autoservice";
import { assetPath } from "@/lib/paths";

const BAYS = [
  {
    src: "/images/bay-lift.svg",
    title: "Пост №1 · Слесарный цех и ТО",
    caption: "Двухстоечный подъёмник до 4 тонн, динамометрический инструмент",
    alt: "Демо-иллюстрация слесарного поста №1 с подъёмником и автомобилем на плановом ТО",
  },
  {
    src: "/images/bay-diagnostics.svg",
    title: "Пост №2 · Компьютерная диагностика",
    caption: "Проверка ЭБУ, электрики, дымогенератор и замер компрессии",
    alt: "Демо-иллюстрация поста компьютерной диагностики №2 со сканером параметров двигателя",
  },
  {
    src: "/images/bay-tires.svg",
    title: "Пост №3 · Тормоза и шиномонтаж",
    caption: "Балансировочный стенд, обслуживание суппортов и замена дисков",
    alt: "Демо-иллюстрация поста №3 для ремонта тормозов и шиномонтажа",
  },
];

export function TrustSection() {
  return (
    <section id="trust" className="scroll-mt-24 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-7xl space-y-10">
        {/* Guarantee + Requisites */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="ceramic-card rounded-3xl p-5 sm:p-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
              Гарантия и честное согласование
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {SITE_INFO.requisites.warranty}. Перед началом любых дополнительных работ мастер показывает состояние детали и называет точную сумму.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 shrink-0 text-[#0A66FF]" aria-hidden="true" />
                <span>Заказ-наряд с перечнем всех выполненных работ</span>
              </li>
              <li className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 shrink-0 text-[#0A66FF]" aria-hidden="true" />
                <span>Снятые детали складываем в багажник по желанию клиента</span>
              </li>
            </ul>
          </div>

          <div className="ceramic-card rounded-3xl p-5 sm:p-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#0A66FF]">
              <FileCheck2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
              Открытые реквизиты (демо-заглушка)
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Размещение реквизитов на сайте повышает доверие клиентов и соответствует требованиям закона. В демо указаны тестовые данные:
            </p>
            <dl className="mt-4 grid gap-2 rounded-2xl bg-slate-50 p-4 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Организация</dt>
                <dd className="text-right font-semibold text-slate-900">{SITE_INFO.requisites.legalName}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">ИНН</dt>
                <dd className="font-semibold text-slate-900 tabular-nums">{SITE_INFO.requisites.inn}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">ОГРН</dt>
                <dd className="font-semibold text-slate-900 tabular-nums">{SITE_INFO.requisites.ogrn}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Demo Illustrations of Service Bays */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#0A66FF]">
                Боксы и оснащение · Демо-иллюстрации
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                Три рабочих поста для обслуживания без очередей
              </h2>
            </div>
            <span className="rounded-full border border-slate-900/10 bg-white px-3 py-1 text-xs font-medium text-slate-600">
              В рабочем проекте заменяется на реальные фото вашего бокса и мастеров
            </span>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {BAYS.map((bay) => (
              <figure key={bay.title} className="ceramic-card overflow-hidden rounded-3xl">
                <img
                  src={assetPath(bay.src)}
                  alt={bay.alt}
                  width={640}
                  height={400}
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="p-4">
                  <p className="font-bold text-slate-900">{bay.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{bay.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Reviews with Sources */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#0A66FF]">
                Социальное доказательство
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                Отзывы с указанием площадки (примеры для демо)
              </h2>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <article key={review.id} className="ceramic-card flex flex-col justify-between rounded-3xl p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-xs font-semibold text-[#0A66FF]">
                      {review.source}
                    </span>
                    <div className="flex items-center gap-0.5 text-amber-500" aria-label={`Оценка ${review.rating} из 5`}>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">«{review.text}»</p>
                </div>

                <div className="mt-4 border-t border-slate-900/8 pt-3 text-xs">
                  <p className="font-bold text-slate-900">{review.author}</p>
                  <p className="text-slate-500">
                    {review.car} · {review.dateLabel}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
