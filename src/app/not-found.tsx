import Link from "next/link";

export default function NotFound() {
  return (
    <section className="px-4 py-16 sm:px-6">
      <div className="paper-card mx-auto max-w-xl rounded-3xl p-8 text-center">
        <p className="text-sm font-bold text-[#D42A20]">404</p>
        <h1 className="font-display mt-2 text-4xl font-medium text-[#0F1114]">
          Страница не найдена
        </h1>
        <p className="mt-2 text-sm text-[#4B525C]">
          Вернитесь на главную, чтобы выбрать свободное время для записи или посмотреть прайс.
        </p>
        <Link
          href="/"
          className="btn-press mt-6 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#D42A20] px-7 text-sm font-semibold text-white hover:bg-[#B8231A]"
        >
          На главную
        </Link>
      </div>
    </section>
  );
}
