import Link from "next/link";

export default function NotFound() {
  return (
    <section className="px-4 py-16 sm:px-6">
      <div className="ceramic-card mx-auto max-w-xl rounded-3xl p-8 text-center">
        <p className="text-sm font-bold text-[#0A66FF]">404</p>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Страница не найдена
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Вернитесь на главную, чтобы выбрать свободное время для записи или посмотреть прайс.
        </p>
        <Link
          href="/"
          className="btn-press mt-6 inline-flex min-h-[46px] items-center justify-center rounded-2xl bg-[#0A66FF] px-6 text-sm font-semibold text-white hover:bg-[#004ECC]"
        >
          На главную
        </Link>
      </div>
    </section>
  );
}
