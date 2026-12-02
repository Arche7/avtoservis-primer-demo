import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { SERVICES, SITE_INFO } from "@/data/autoservice";

export function Footer() {
  return (
    <footer className="border-t border-white/12 bg-[#101215] pb-24 pt-16 text-slate-300 md:pb-12">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="flex items-center gap-2">
            <span className="font-display text-3xl font-semibold text-white">Пример</span>
            <span className="h-2 w-2 rounded-full bg-[#D42A20]" aria-hidden="true" />
            <span className="text-xs text-slate-400">автосервис</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Автосервис в Люберцах. Запись на точное время, цена до начала работ, гарантия 12 месяцев (демо-образец).
          </p>
          <span className="mt-4 inline-flex rounded-full border border-white/15 bg-white/6 px-3 py-1 text-xs font-medium text-slate-300">
            Демо-версия сайта · noindex
          </span>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400">Услуги</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}/`}
                  className="inline-flex min-h-[30px] items-center text-slate-300 transition-colors hover:text-white"
                >
                  {service.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400">Разделы и документы</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/price/" className="inline-flex min-h-[30px] items-center text-slate-300 hover:text-white">
                Полный прайс-лист
              </Link>
            </li>
            <li>
              <Link href="/promo/" className="inline-flex min-h-[30px] items-center text-slate-300 hover:text-white">
                Акции сервиса
              </Link>
            </li>
            <li>
              <Link href="/privacy/" className="inline-flex min-h-[30px] items-center text-slate-300 hover:text-white">
                Политика обработки ПДн (на этом домене)
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400">Контакты (демо)</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D42A20]" aria-hidden="true" />
              <span>{SITE_INFO.address} (демо)</span>
            </li>
            <li className="flex items-center gap-2.5 tabular-nums">
              <Phone className="h-4 w-4 shrink-0 text-[#D42A20]" aria-hidden="true" />
              <a href={SITE_INFO.phoneHref} className="font-semibold text-white hover:underline">
                {SITE_INFO.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{SITE_INFO.hours}</span>
            </li>
          </ul>

          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={SITE_INFO.channels.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 text-xs font-semibold text-white hover:bg-white/15"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Telegram</span>
            </a>
            <a
              href={SITE_INFO.channels.max}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 text-xs font-semibold text-white hover:bg-white/15"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>MAX</span>
            </a>
            <a
              href={SITE_INFO.channels.vk}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 text-xs font-semibold text-white hover:bg-white/15"
            >
              <span>VK</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-2 border-t border-white/10 px-4 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © 2026 {SITE_INFO.brandName}. {SITE_INFO.requisites.legalName} · ИНН {SITE_INFO.requisites.inn} · ОГРН {SITE_INFO.requisites.ogrn}
        </p>
        <p>Демо-сайт · WhatsApp не используется как основной канал связи</p>
      </div>
    </footer>
  );
}
