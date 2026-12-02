import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone, Send, Shield } from "lucide-react";
import { SERVICES, SITE_INFO } from "@/data/autoservice";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-900/10 bg-white/85 pb-24 pt-12 md:pb-12">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
            {SITE_INFO.brandName}
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Демо-образец сайта для независимого автосервиса. Все названия, реквизиты, слоты и отзывы носят демонстрационный характер.
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900">
            <Shield className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
            <span>Демо · Закрыто от индексации</span>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-900">Услуги</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}/`}
                  className="inline-flex min-h-[32px] items-center text-slate-600 transition-colors hover:text-[#0A66FF]"
                >
                  {service.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-900">Разделы и документы</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/price/" className="inline-flex min-h-[32px] items-center text-slate-600 hover:text-[#0A66FF]">
                Полный прайс-лист
              </Link>
            </li>
            <li>
              <Link href="/promo/" className="inline-flex min-h-[32px] items-center text-slate-600 hover:text-[#0A66FF]">
                Акции сервиса
              </Link>
            </li>
            <li>
              <Link href="/privacy/" className="inline-flex min-h-[32px] items-center text-slate-600 hover:text-[#0A66FF]">
                Политика обработки ПДн (на этом домене)
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-900">Контакты (демо)</h2>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0A66FF]" aria-hidden="true" />
              <span>{SITE_INFO.address} (демо)</span>
            </li>
            <li className="flex items-center gap-2 tabular-nums">
              <Phone className="h-4 w-4 shrink-0 text-[#0A66FF]" aria-hidden="true" />
              <a href={SITE_INFO.phoneHref} className="font-semibold text-slate-900 hover:text-[#0A66FF]">
                {SITE_INFO.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-[#0A66FF]" aria-hidden="true" />
              <span>{SITE_INFO.hours}</span>
            </li>
          </ul>

          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={SITE_INFO.channels.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-900/10 bg-slate-50 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-100"
            >
              <Send className="h-3.5 w-3.5 text-[#0A66FF]" aria-hidden="true" />
              <span>Telegram</span>
            </a>
            <a
              href={SITE_INFO.channels.max}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-900/10 bg-slate-50 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-100"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#0A66FF]" aria-hidden="true" />
              <span>MAX</span>
            </a>
            <a
              href={SITE_INFO.channels.vk}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-900/10 bg-slate-50 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-100"
            >
              <span>VK</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-slate-900/10 px-4 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © 2026 {SITE_INFO.brandName}. {SITE_INFO.requisites.legalName} · ИНН {SITE_INFO.requisites.inn} · ОГРН {SITE_INFO.requisites.ogrn}
        </p>
        <p>Демо-сайт для презентации владельцам автосервисов · WhatsApp не используется как основной канал</p>
      </div>
    </footer>
  );
}
