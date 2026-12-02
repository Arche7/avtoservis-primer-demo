import { Clock, ExternalLink, MapPin, MessageCircle, Navigation, Phone, Send } from "lucide-react";
import { SITE_INFO } from "@/data/autoservice";

export function ContactsMapSection() {
  const yandexMapsUrl = `https://yandex.ru/maps/?pt=${SITE_INFO.coordinates.lng},${SITE_INFO.coordinates.lat}&z=15&l=map`;
  const yandexWidgetUrl = `https://yandex.ru/map-widget/v1/?ll=${SITE_INFO.coordinates.lng}%2C${SITE_INFO.coordinates.lat}&z=15&pt=${SITE_INFO.coordinates.lng},${SITE_INFO.coordinates.lat},pm2blm`;

  return (
    <section id="contacts" className="scroll-mt-24 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="ceramic-card overflow-hidden rounded-3xl p-5 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#0A66FF]">
                Контакты и проезд · Единые данные
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                Ждём вас в Люберцах
              </h2>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0A66FF]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">Адрес (демо)</dt>
                    <dd className="font-bold text-slate-900">{SITE_INFO.address}</dd>
                    <dd className="mt-0.5 text-xs text-slate-600">{SITE_INFO.routeHint}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0A66FF]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">Режим работы</dt>
                    <dd className="font-bold text-slate-900">{SITE_INFO.hours}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0A66FF]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">Телефон в одно касание</dt>
                    <dd className="tabular-nums">
                      <a href={SITE_INFO.phoneHref} className="text-lg font-extrabold text-[#0A66FF] hover:underline">
                        {SITE_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Удобные каналы связи
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <a
                    href={SITE_INFO.channels.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0A66FF] px-4 text-sm font-semibold text-white hover:bg-[#004ECC]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Telegram</span>
                  </a>
                  <a
                    href={SITE_INFO.channels.max}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-900/12 bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                  >
                    <MessageCircle className="h-4 w-4 text-[#0A66FF]" aria-hidden="true" />
                    <span>MAX</span>
                  </a>
                  <a
                    href={SITE_INFO.channels.vk}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-900/12 bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                  >
                    <span>VK</span>
                  </a>
                </div>
              </div>

              <a
                href={yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-900/12 bg-slate-50 px-4 text-sm font-semibold text-slate-800 hover:bg-slate-100"
              >
                <Navigation className="h-4 w-4 text-[#0A66FF]" aria-hidden="true" />
                <span>Построить маршрут в Яндекс Картах</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-7">
              <div className="relative h-[300px] w-full overflow-hidden rounded-2xl border border-slate-900/10 bg-[#EAF1FB] sm:h-[360px]">
                {/* Crisp schematic fallback visible immediately before/if external widget loads */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.05) 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                  }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0A66FF] text-white shadow-md">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <p className="mt-3 text-sm font-bold text-slate-900">{SITE_INFO.address}</p>
                  <p className="mt-1 max-w-xs text-xs text-slate-600">{SITE_INFO.routeHint}</p>
                </div>
                <iframe
                  title="Карта проезда к Автосервис Пример в Люберцах"
                  src={yandexWidgetUrl}
                  loading="lazy"
                  className="relative z-10 h-full w-full border-0"
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Метка на карте указывает на демонстрационную точку в Люберцах. В проекте подключается точная точка вашего сервиса из Яндекс Бизнеса.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
