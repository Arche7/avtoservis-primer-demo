"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import { SITE_INFO } from "@/data/autoservice";

const NAV_LINKS = [
  { href: "/#services", label: "Услуги" },
  { href: "/#prices", label: "Цены" },
  { href: "/#booking", label: "Запись" },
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
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-7xl">
        {/* Liquid Glass Pill Header — exactly one cohesive automotive editorial language */}
        <nav
          aria-label="Основная навигация"
          className="liquid-glass-pill flex h-[60px] items-center justify-between gap-3 rounded-full px-4 text-white sm:px-6"
        >
          <Link
            href="/"
            className="flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full px-1 py-1 text-white"
          >
            <span className="font-display text-2xl font-semibold tracking-tight text-white">
              Пример
            </span>
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#D42A20] shadow-[0_0_10px_#D42A20]" aria-hidden="true" />
            <span className="text-xs font-medium text-slate-300 sm:text-sm">автосервис</span>
          </Link>

          {/* Desktop & iPad Landscape Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => {
              const isActive =
                !item.href.startsWith("/#") &&
                pathname.startsWith(item.href.replace(/\/$/, ""));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex min-h-[40px] items-center rounded-full px-3.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white/14 text-white"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href={SITE_INFO.phoneHref}
              className="hidden min-h-[44px] items-center gap-2 rounded-full px-3 text-sm font-semibold text-white tabular-nums transition-colors hover:bg-white/10 sm:inline-flex"
            >
              <Phone className="h-4 w-4 text-slate-300" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>

            <Link
              href="/#booking"
              className="btn-press hidden min-h-[42px] items-center rounded-full bg-[#D42A20] px-5 text-sm font-semibold text-white shadow-sm hover:bg-[#B8231A] md:inline-flex"
            >
              Записаться
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              className="btn-press flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white lg:hidden"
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
              className="liquid-glass-dark-strong mt-2 rounded-3xl p-4 text-white lg:hidden"
            >
              <div className="mb-2 flex items-center gap-1.5 px-2 py-1 text-xs text-slate-300">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#D42A20]" aria-hidden="true" />
                <span>{SITE_INFO.demoLabel} · {SITE_INFO.address}</span>
              </div>
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[44px] items-center justify-between rounded-2xl px-3.5 text-base font-medium text-white transition-colors hover:bg-white/10"
                  >
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 border-t border-white/12 pt-3 sm:grid-cols-2">
                <a
                  href={SITE_INFO.phoneHref}
                  className="btn-press flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 text-sm font-semibold text-white tabular-nums"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
                <Link
                  href="/#booking"
                  onClick={() => setMenuOpen(false)}
                  className="btn-press flex min-h-[44px] items-center justify-center rounded-full bg-[#D42A20] px-4 text-sm font-semibold text-white"
                >
                  Записаться
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
