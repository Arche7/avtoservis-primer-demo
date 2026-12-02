import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { SITE_INFO } from "@/data/autoservice";

export const metadata: Metadata = {
  title: `Политика обработки персональных данных — ${SITE_INFO.brandName} (Демо)`,
  description: "Демонстрационная страница политики обработки персональных данных на собственном домене сайта.",
};

export default function PrivacyPage() {
  return (
    <section className="px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#4B525C] hover:text-[#D42A20]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>На главную</span>
        </Link>

        <article className="paper-card mt-4 space-y-5 rounded-3xl p-6 sm:p-9">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#D42A20]/10 px-3 py-1 text-xs font-semibold text-[#D42A20]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Политика на своём домене · Демо-шаблон</span>
          </div>

          <h1 className="font-display text-3xl font-medium text-[#0F1114] sm:text-5xl">
            Политика в отношении обработки персональных данных
          </h1>

          <p className="text-sm leading-relaxed text-[#4B525C]">
            Настоящий документ размещён непосредственно на домене сайта (а не на стороннем файлообменнике) и является демонстрационным шаблоном для {SITE_INFO.requisites.legalName}.
          </p>

          <div className="space-y-4 text-sm leading-relaxed text-[#0F1114]">
            <section>
              <h2 className="text-base font-bold">1. Статус демо-версии</h2>
              <p className="mt-1 text-[#4B525C]">
                В текущей демонстрационной версии формы работают исключительно в браузере на тестовых данных. Никакие имена, номера телефонов и параметры автомобиля не отправляются на сервер и не передаются третьим лицам.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold">2. Оператор и реквизиты (демо)</h2>
              <p className="mt-1 text-[#4B525C]">
                Оператор: {SITE_INFO.requisites.legalName}, ИНН {SITE_INFO.requisites.inn}, ОГРН {SITE_INFO.requisites.ogrn}, адрес: {SITE_INFO.address}.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold">3. Цели и согласие в боевом запуске</h2>
              <p className="mt-1 text-[#4B525C]">
                При передаче сайта реальному автосервису персональные данные обрабатываются только при наличии отдельного чекбокса согласия без предзаполнения и хранятся в соответствии с требованиями ФЗ-152 «О персональных данных» (с проверкой юриста перед публикацией).
              </p>
            </section>
          </div>
        </article>
      </div>
    </section>
  );
}
