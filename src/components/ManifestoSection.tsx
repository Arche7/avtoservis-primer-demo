"use client";

const MANIFESTO_WORDS = [
  "Машина",
  "должна",
  "просто",
  "ехать.",
  "Наше",
  "дело",
  "—",
  "найти",
  "точную",
  "причину,",
  "назвать",
  "цену",
  "до",
  "начала",
  "работ",
  "и",
  "отдать",
  "ключи",
  "в",
  "обещанное",
  "время.",
];

export function ManifestoSection() {
  return (
    <section
      aria-label="Принцип работы сервиса"
      className="border-t border-white/10 bg-[#101215] px-4 py-24 text-white sm:px-6 sm:py-36"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-slate-400">
          Принцип работы
        </p>
        <p
          data-manifesto
          className="font-display text-[2.2rem] font-medium leading-[1.06] text-white sm:text-5xl lg:text-[4.15rem]"
        >
          {MANIFESTO_WORDS.map((word, idx) => (
            <span key={idx} className="w-word mr-[0.26em]">
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
