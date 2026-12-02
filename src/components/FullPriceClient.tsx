"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CalendarClock, Search } from "lucide-react";
import { FULL_PRICE_LIST, SERVICES } from "@/data/autoservice";
import { formatRub } from "@/lib/booking";

export function FullPriceClient() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const categories = useMemo(
    () => [
      { id: "all", label: "Все услуги" },
      ...SERVICES.map((s) => ({ id: s.shortName, label: s.shortName })),
    ],
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FULL_PRICE_LIST.filter((row) => {
      const catOk = activeCategory === "all" || row.category === activeCategory;
      const qOk =
        !q || row.title.toLowerCase().includes(q) || row.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [activeCategory, query]);

  return (
    <div className="mt-6">
      <div className="ceramic-card rounded-3xl p-4 sm:p-6">
        {/* Search & Filter */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <label htmlFor="price-search" className="sr-only">
              Поиск по работам
            </label>
            <input
              id="price-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Найти работу (например, масло, колодки)..."
              className="min-h-[46px] w-full rounded-2xl border border-slate-900/12 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Фильтр по категориям">
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`btn-press min-h-[40px] cursor-pointer rounded-xl px-3.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#0A66FF] text-white"
                      : "border border-slate-900/10 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Table / Cards */}
        {filtered.length === 0 ? (
          <div className="mt-6 rounded-2xl bg-slate-50 p-6 text-center text-sm text-slate-600">
            По запросу «{query}» ничего не найдено. Попробуйте сбросить фильтр или выберите категорию выше.
          </div>
        ) : (
          <div className="mt-6 divide-y divide-slate-900/8">
            {filtered.map((row) => (
              <div
                key={row.id}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="inline-block rounded-lg bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-semibold text-[#0A66FF]">
                    {row.category}
                  </span>
                  <h2 className="mt-1.5 text-base font-bold text-slate-900">{row.title}</h2>
                  <p className="text-xs text-slate-500">Ориентировочное время: {row.duration}</p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span className="text-lg font-extrabold text-slate-900 tabular-nums">
                    от {formatRub(row.priceFrom)}
                  </span>
                  <Link
                    href="/#booking"
                    className="btn-press inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 text-xs font-semibold text-white hover:bg-[#0A66FF]"
                  >
                    <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Записаться</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
