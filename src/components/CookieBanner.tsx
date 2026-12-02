"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const STORAGE_KEY = "primer_demo_cookie_choice_v1";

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
      // Ignore storage errors in restricted environments
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Уведомление о файлах cookie"
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          transition={{ type: "spring", bounce: 0, duration: 0.32 }}
          className="fixed bottom-20 left-3 right-3 z-40 mx-auto max-w-md md:bottom-5 md:left-auto md:right-5"
        >
          <div className="liquid-glass-dark-strong rounded-2xl p-3.5 text-white shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-white sm:text-sm">Cookie (демо)</p>
                <p className="mt-0.5 text-xs leading-snug text-slate-300">
                  Сохраняем только настройки в браузере.{" "}
                  <Link href="/privacy/" className="font-medium text-sky-400 underline underline-offset-2">
                    Политика ПДн
                  </Link>
                </p>
              </div>
            </div>
            <div className="mt-2.5 flex gap-2">
              <button
                type="button"
                onClick={() => choose("essential")}
                className="btn-press min-h-[40px] flex-1 cursor-pointer rounded-xl border border-white/18 bg-white/10 px-3 text-xs font-semibold text-white hover:bg-white/15"
              >
                Только необходимые
              </button>
              <button
                type="button"
                onClick={() => choose("all")}
                className="btn-press min-h-[40px] flex-1 cursor-pointer rounded-xl bg-[#0A66FF] px-3 text-xs font-semibold text-white hover:bg-[#1E75FF]"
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
