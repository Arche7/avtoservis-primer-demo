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
    <section id="trust" className="scroll-mt-24 bg-[#ECEEF0] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-7xl space-y-14">
        {/* Guarantee + Requisites */}
        <div className="grid gap-5 md:grid-cols-2">
          <div className="paper-card rounded-3xl p-6 sm:p-7">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#101215] text-white">
              <ShieldCheck className="h-5 w-5 text-[#34D399]" aria-hidden="true" />
            </div>
            <h2 className="font-display mt-4 text-3xl font-medium text-[#0F1114]">
              Чтобы вы не переплачивали и не ждали
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B525C] sm:text-base">
              {SITE_INFO.requisites.warranty}. Сначала осмотр и смета — без согласия мастера к работе не приступают.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[#0F1114]">
              <li className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 shrink-0 text-[#D42A20]" aria-hidden="true" />
                <span>Заказ-наряд с перечнем всех выполненных работ</span>
              </li>
              <li className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 shrink-0 text-[#D42A20]" aria-hidden="true" />
                <span>Снятые детали складываем в багажник по желанию клиента</span>
              </li>
            </ul>
          </div>

          <div className="paper-card rounded-3xl p-6 sm:p-7">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D42A20]/10 text-[#D42A20]">
              <FileCheck2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-display mt-4 text-3xl font-medium text-[#0F1114]">
              Открытые реквизиты (демо-заглушка)
            </h2>
            <p className="mt-2 text-sm text-[#4B525C]">
              Размещение реквизитов на сайте повышает доверие и соответствует требованиям закона. В демо указаны тестовые данные:
            </p>
            <dl className="mt-4 grid gap-2 rounded-2xl bg-[#ECEEF0] p-4 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-[#4B525C]">Организация</dt>
                <dd className="text-right font-semibold text-[#0F1114]">{SITE_INFO.requisites.legalName}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#4B525C]">ИНН</dt>
                <dd className="font-semibold text-[#0F1114] tabular-nums">{SITE_INFO.requisites.inn}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#4B525C]">ОГРН</dt>
                <dd className="font-semibold text-[#0F1114] tabular-nums">{SITE_INFO.requisites.ogrn}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Demo Illustrations of Service Bays */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D42A20]">
                Посты, мастера, порядок в боксе · Демо-иллюстрации
              </p>
              <h2 className="font-display mt-1.5 text-3xl font-medium text-[#0F1114] sm:text-5xl">
                Три рабочих поста для обслуживания без очередей
              </h2>
            </div>
            <span className="rounded-full border border-black/12 bg-white px-3.5 py-1 text-xs font-medium text-[#4B525C]">
              В рабочем проекте заменяется на фото вашего сервиса
            </span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {BAYS.map((bay) => (
              <figure key={bay.title} className="paper-card overflow-hidden rounded-3xl">
                <img
                  src={assetPath(bay.src)}
                  alt={bay.alt}
                  width={640}
                  height={400}
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="p-5">
                  <p className="font-bold text-[#0F1114]">{bay.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B525C]">{bay.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Reviews with Sources */}
        <div>
          <div>
            <h2 className="font-display text-4xl font-medium text-[#0F1114] sm:text-5xl">
              Отзывы с карт, а не с сайта
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4B525C] sm:text-base">
              Подключим живые отзывы из Яндекс Карт и 2ГИС с оценкой, датой и ссылкой на источник. Ниже — примеры карточек для демо:
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <article key={review.id} className="paper-card flex flex-col justify-between rounded-3xl p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#0F1114]">{review.source}</span>
                      <span className="rounded-full bg-[#D42A20]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#D42A20]">
                        образец
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5 text-[#D42A20]" aria-label={`Оценка ${review.rating} из 5`}>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#0F1114]">«{review.text}»</p>
                </div>

                <div className="mt-4 border-t border-black/8 pt-3 text-xs">
                  <p className="font-bold text-[#0F1114]">{review.author}</p>
                  <p className="text-[#4B525C]">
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
