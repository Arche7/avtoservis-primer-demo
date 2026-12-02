import { Clock, ExternalLink, MapPin, MessageCircle, Navigation, Phone, Send } from "lucide-react";
import { SITE_INFO } from "@/data/autoservice";

export function ContactsMapSection() {
  const yandexMapsUrl = `https://yandex.ru/maps/?pt=${SITE_INFO.coordinates.lng},${SITE_INFO.coordinates.lat}&z=15&l=map`;
  const yandexWidgetUrl = `https://yandex.ru/map-widget/v1/?ll=${SITE_INFO.coordinates.lng}%2C${SITE_INFO.coordinates.lat}&z=15&pt=${SITE_INFO.coordinates.lng},${SITE_INFO.coordinates.lat},pm2rdm`;

  return (
    <section id="contacts" className="scroll-mt-24 bg-[#ECEEF0] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="paper-card overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D42A20]">
                Контакты и проезд · Единые данные
              </p>
              <h2 className="font-display mt-1.5 text-4xl font-medium text-[#0F1114] sm:text-5xl">
                Как нас найти
              </h2>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D42A20]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#4B525C]">Адрес (демо)</dt>
                    <dd className="font-bold text-[#0F1114]">{SITE_INFO.address}</dd>
                    <dd className="mt-0.5 text-xs text-[#4B525C]">{SITE_INFO.routeHint}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#157A4C]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#4B525C]">Часы работы</dt>
                    <dd className="font-bold text-[#0F1114]">{SITE_INFO.hours}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D42A20]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#4B525C]">Телефон в одно касание</dt>
                    <dd className="tabular-nums">
                      <a href={SITE_INFO.phoneHref} className="text-lg font-extrabold text-[#0F1114] hover:text-[#D42A20]">
                        {SITE_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#4B525C]">
                  Удобные каналы связи
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <a
                    href={SITE_INFO.channels.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#101215] px-4 text-sm font-semibold text-white hover:bg-[#22262D]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Telegram</span>
                  </a>
                  <a
                    href={SITE_INFO.channels.max}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/15 bg-white px-4 text-sm font-semibold text-[#0F1114] hover:bg-[#ECEEF0]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D42A20]" aria-hidden="true" />
                    <span>MAX</span>
                  </a>
                  <a
                    href={SITE_INFO.channels.vk}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/15 bg-white px-4 text-sm font-semibold text-[#0F1114] hover:bg-[#ECEEF0]"
                  >
                    <span>VK</span>
                  </a>
                </div>
              </div>

              <a
                href={yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/15 bg-[#ECEEF0] px-4 text-sm font-semibold text-[#0F1114] hover:bg-[#E2E5E8]"
              >
                <Navigation className="h-4 w-4 text-[#D42A20]" aria-hidden="true" />
                <span>Построить маршрут в Яндекс Картах</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#4B525C]" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-7">
              <div className="relative h-[300px] w-full overflow-hidden rounded-2xl border border-black/10 bg-[#ECEEF0] sm:h-[360px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(15,17,20,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,17,20,0.05) 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                  }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D42A20] text-white shadow-md">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <p className="mt-3 text-sm font-bold text-[#0F1114]">{SITE_INFO.address}</p>
                  <p className="mt-1 max-w-xs text-xs text-[#4B525C]">{SITE_INFO.routeHint}</p>
                </div>
                <iframe
                  title="Карта проезда к Автосервис Пример в Люберцах"
                  src={yandexWidgetUrl}
                  loading="lazy"
                  className="relative z-10 h-full w-full border-0"
                />
              </div>
              <p className="mt-2 text-xs text-[#4B525C]">
                Метка на карте указывает на демонстрационную точку в Люберцах. В проекте подключается точная точка вашего сервиса из Яндекс Бизнеса.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
