"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const STORAGE_KEY = "primer_demo_cookie_choice_v2";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const choose = (choice: "essential" | "all") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Уведомление о файлах cookie"
          initial={{ opacity: 0, y: 14, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.97 }}
          transition={{ type: "spring", bounce: 0, duration: 0.3 }}
          className="fixed bottom-20 left-3 right-3 z-40 mx-auto max-w-md md:bottom-5 md:left-auto md:right-5"
        >
          <div className="liquid-glass-dark-strong rounded-3xl p-4 text-white shadow-2xl">
            <p className="text-xs font-bold text-white sm:text-sm">Мы используем cookie (демо)</p>
            <p className="mt-1 text-xs leading-snug text-slate-300">
              Обязательные нужны для работы записи, аналитические подключаются по выбору.{" "}
              <Link href="/privacy/" className="font-medium text-white underline underline-offset-2">
                Политика ПДн
              </Link>
            </p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => choose("essential")}
                className="btn-press min-h-[40px] flex-1 cursor-pointer rounded-full border border-white/18 bg-white/10 px-3 text-xs font-semibold text-white hover:bg-white/16"
              >
                Только необходимые
              </button>
              <button
                type="button"
                onClick={() => choose("all")}
                className="btn-press min-h-[40px] flex-1 cursor-pointer rounded-full bg-[#D42A20] px-3 text-xs font-semibold text-white hover:bg-[#B8231A]"
              >
                Принять все
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
