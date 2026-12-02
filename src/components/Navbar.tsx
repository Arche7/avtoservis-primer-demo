"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarClock, Menu, Phone, ShieldCheck, Wrench, X } from "lucide-react";
import { SITE_INFO } from "@/data/autoservice";

const NAV_LINKS = [
  { href: "/#booking", label: "Запись" },
  { href: "/price/", label: "Прайс" },
  { href: "/services/to/", label: "Услуги" },
  { href: "/promo/", label: "Акции" },
  { href: "/#contacts", label: "Контакты" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 px-3 pt-2.5 sm:px-5 sm:pt-3">
      <div className="mx-auto max-w-7xl">
        {/* Compact demo bar */}
        <div className="mb-1.5 flex items-center justify-between gap-2 px-2 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5 font-medium text-amber-800">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
            <span>{SITE_INFO.demoLabel} · Вымышленный бренд для показа владельцам</span>
          </span>
          <span className="hidden tabular-nums md:inline">
            {SITE_INFO.address} · {SITE_INFO.hours}
          </span>
        </div>

        {/* Liquid Glass Floating Nav */}
        <nav
          aria-label="Основная навигация"
          className="liquid-glass flex items-center justify-between gap-2 rounded-2xl px-3 py-2 sm:px-4"
        >
          <Link
            href="/"
            className="flex min-h-[44px] items-center gap-2.5 rounded-xl px-1.5 py-1 text-slate-900 transition-colors hover:bg-white/60"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0A66FF] text-white shadow-sm">
              <Wrench className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-[family-name:var(--font-display)] text-sm font-bold tracking-tight sm:text-base">
                {SITE_INFO.brandName}
              </span>
              <span className="text-[11px] font-medium text-slate-600">
                {SITE_INFO.district} · 08:00–21:00
              </span>
            </span>
          </Link>

          {/* Desktop & iPad Landscape Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href !== "/#booking" &&
                item.href !== "/#contacts" &&
                pathname.startsWith(item.href.replace(/\/$/, ""));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#0A66FF]/10 text-[#0A66FF]"
                      : "text-slate-700 hover:bg-white/80 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={SITE_INFO.phoneHref}
              className="btn-press hidden min-h-[44px] items-center gap-2 rounded-xl border border-slate-900/10 bg-white/85 px-3.5 text-sm font-semibold text-slate-900 tabular-nums hover:bg-white sm:inline-flex"
            >
              <Phone className="h-4 w-4 text-[#0A66FF]" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>

            <Link
              href="/#booking"
              className="btn-press hidden min-h-[44px] items-center gap-2 rounded-xl bg-[#0A66FF] px-4 text-sm font-semibold text-white shadow-sm hover:bg-[#004ECC] md:inline-flex"
            >
              <CalendarClock className="h-4 w-4" aria-hidden="true" />
              <span>Выбрать время</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              className="btn-press flex h-11 w-11 items-center justify-center rounded-xl border border-slate-900/10 bg-white/85 text-slate-900 lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile / iPad Menu Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ type: "spring", bounce: 0, duration: 0.28 }}
              style={{ transformOrigin: "top right" }}
              className="liquid-glass-strong mt-2 rounded-2xl p-3 lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-base font-medium text-slate-900 transition-colors hover:bg-white"
                  >
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 border-t border-slate-900/10 pt-3 sm:grid-cols-2">
                <a
                  href={SITE_INFO.phoneHref}
                  className="btn-press flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-900/10 bg-white px-4 text-sm font-semibold text-slate-900 tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#0A66FF]" aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
                <Link
                  href="/#booking"
                  onClick={() => setMenuOpen(false)}
                  className="btn-press flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0A66FF] px-4 text-sm font-semibold text-white"
                >
                  <CalendarClock className="h-4 w-4" aria-hidden="true" />
                  <span>Записаться по слотам</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
