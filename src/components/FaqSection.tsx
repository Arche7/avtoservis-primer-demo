"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/autoservice";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section id="faq" className="scroll-mt-24 bg-[#ECEEF0] px-4 py-12 pb-20 sm:px-6 sm:py-16">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-4xl font-medium text-[#0F1114] sm:text-5xl">
            Частые вопросы
          </h2>
          <p className="mt-2 text-sm text-[#4B525C]">
            Короткие ответы по записи, срокам и расчёту стоимости до заезда в бокс.
          </p>
        </div>

        <div className="divide-y divide-black/12 border-t border-black/12 lg:col-span-8">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                >
                  <span className="text-base font-bold text-[#0F1114] sm:text-lg">{item.question}</span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen ? "bg-[#101215] text-white" : "bg-white text-[#0F1114]"
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="pb-5 pr-10 text-sm leading-relaxed text-[#4B525C] sm:text-base"
                    >
                      {item.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
