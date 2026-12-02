"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Car,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
  UserCheck,
  Wrench,
} from "lucide-react";
import { DEMO_SCHEDULE, POPULAR_BRANDS, SERVICES, SITE_INFO } from "@/data/autoservice";
import {
  createDemoTicketId,
  formatPhoneMask,
  formatRub,
  validateContactStep,
  validateVehicleStep,
} from "@/lib/booking";

export interface BookingPreselection {
  serviceSlug?: string;
  dayId?: string;
  time?: string;
  nonce: number;
}

interface BookingWizardProps {
  preselection?: BookingPreselection | null;
}

const STEPS = [
  { id: 1, label: "Услуга", icon: Wrench },
  { id: 2, label: "Авто", icon: Car },
  { id: 3, label: "Время", icon: CalendarClock },
  { id: 4, label: "Контакты", icon: UserCheck },
  { id: 5, label: "Талон", icon: CheckCircle2 },
] as const;

type ChannelType = "call" | "telegram" | "max";

export function BookingWizard({ preselection }: BookingWizardProps) {
  const [step, setStep] = useState<number>(1);
  const [serviceSlug, setServiceSlug] = useState<string>(SERVICES[0].slug);
  const [brand, setBrand] = useState<string>("");
  const [model, setModel] = useState<string>("");
  const [year, setYear] = useState<string>("2020");
  const [vehicleErrors, setVehicleErrors] = useState<Partial<Record<"brand" | "model" | "year", string>>>({});

  const [dayId, setDayId] = useState<string>(DEMO_SCHEDULE[0].id);
  const [slotTime, setSlotTime] = useState<string>(
    DEMO_SCHEDULE[0].slots.find((s) => s.available)?.time ?? "12:00",
  );

  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [channel, setChannel] = useState<ChannelType>("telegram");
  const [consent, setConsent] = useState<boolean>(false);
  const [contactErrors, setContactErrors] = useState<
    Partial<Record<"name" | "phone" | "consent", string>>
  >({});

  useEffect(() => {
    if (!preselection) return;
    if (preselection.serviceSlug) {
      setServiceSlug(preselection.serviceSlug);
    }
    if (preselection.dayId && preselection.time) {
      setDayId(preselection.dayId);
      setSlotTime(preselection.time);
      setStep(2);
      return;
    }
    if (preselection.serviceSlug) {
      setStep(2);
    }
  }, [preselection]);

  const activeService = SERVICES.find((s) => s.slug === serviceSlug) ?? SERVICES[0];
  const activeDay = DEMO_SCHEDULE.find((d) => d.id === dayId) ?? DEMO_SCHEDULE[0];
  const activeSlot = activeDay.slots.find((s) => s.time === slotTime) ?? activeDay.slots[0];

  const handleDaySelect = (newDayId: string) => {
    setDayId(newDayId);
    const dayObj = DEMO_SCHEDULE.find((d) => d.id === newDayId);
    const firstAvailable = dayObj?.slots.find((s) => s.available);
    if (firstAvailable) {
      setSlotTime(firstAvailable.time);
    }
  };

  const handleVehicleNext = () => {
    const check = validateVehicleStep({ brand, model, year });
    setVehicleErrors(check.errors);
    if (check.valid) {
      setStep(3);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateContactStep({ name, phone, consent });
    setContactErrors(check.errors);
    if (check.valid) {
      setStep(5);
    }
  };

  const handleReset = () => {
    setStep(1);
    setVehicleErrors({});
    setContactErrors({});
    setConsent(false);
  };

  const ticketId = createDemoTicketId(activeDay.id, activeSlot.time);

  return (
    <section id="booking" className="scroll-mt-24 bg-[#ECEEF0] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="paper-card overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10">
          {/* Header */}
          <div className="flex flex-col justify-between gap-3 border-b border-black/10 pb-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D42A20]/10 px-3 py-1 text-xs font-semibold text-[#D42A20]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Запись за минуту · Тестовые слоты (демо)</span>
              </span>
              <h2 className="font-display mt-3 text-4xl font-medium text-[#0F1114] sm:text-5xl">
                Запись по свободному времени
              </h2>
              <p className="mt-1.5 text-sm text-[#4B525C] sm:text-base">
                Четыре коротких шага. Без регистрации, без паролей и без звонка администратору.
              </p>
            </div>

            <div className="text-sm text-[#4B525C]">
              Выбрано:{" "}
              <span className="font-semibold text-[#0F1114]">
                {activeService.shortName} · {activeDay.label} {activeSlot.time}
              </span>
            </div>
          </div>

          {/* Stepper Indicator */}
          <nav aria-label="Шаги онлайн-записи" className="mt-6 grid grid-cols-5 gap-1.5 sm:gap-2.5">
            {STEPS.map((item) => {
              const Icon = item.icon;
              const isCurrent = step === item.id;
              const isDone = step > item.id;
              const canJump = item.id < step && step < 5;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={!canJump}
                  onClick={() => canJump && setStep(item.id)}
                  className={`relative flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-full px-1.5 py-2 text-xs font-semibold transition-colors sm:flex-row sm:gap-2 sm:px-3 ${
                    isCurrent
                      ? "text-white"
                      : isDone
                        ? "cursor-pointer bg-emerald-50 text-[#157A4C] hover:bg-emerald-100"
                        : "bg-[#ECEEF0] text-[#4B525C]"
                  }`}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="booking-step-pill"
                      transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                      className="absolute inset-0 rounded-full bg-[#101215]"
                      aria-hidden="true"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="relative z-10 truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Main Wizard Body */}
          <div className="mt-7 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ type: "spring", bounce: 0, duration: 0.25 }}
                  >
                    <h3 className="text-lg font-bold text-[#0F1114]">1. Выберите услугу</h3>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {SERVICES.map((service) => {
                        const selected = service.slug === serviceSlug;
                        return (
                          <button
                            key={service.slug}
                            type="button"
                            onClick={() => {
                              setServiceSlug(service.slug);
                              setStep(2);
                            }}
                            className={`btn-press flex min-h-[92px] cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-colors ${
                              selected
                                ? "border-[#D42A20] bg-[#D42A20]/[0.04] ring-1 ring-[#D42A20]"
                                : "border-black/10 bg-white hover:border-[#0F1114]/40 hover:bg-[#F7F8FA]"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="font-bold text-[#0F1114]">{service.shortName}</span>
                              <span className="shrink-0 rounded-full bg-[#ECEEF0] px-2.5 py-0.5 text-xs font-semibold text-[#4B525C] tabular-nums">
                                ~{service.durationMin} мин
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs text-[#4B525C]">{service.symptomHint}</p>
                            <p className="mt-2 text-sm font-bold text-[#D42A20] tabular-nums">
                              от {formatRub(service.priceFrom)}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ type: "spring", bounce: 0, duration: 0.25 }}
                  >
                    <h3 className="text-lg font-bold text-[#0F1114]">2. Укажите ваш автомобиль</h3>
                    <p className="mt-1 text-sm text-[#4B525C]">
                      Мастер заранее подготовит нужный подъёмник и уточнит типоразмер расходников.
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Популярные марки">
                      {POPULAR_BRANDS.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => {
                            setBrand(b);
                            setVehicleErrors((prev) => ({ ...prev, brand: undefined }));
                          }}
                          className={`btn-press min-h-[40px] cursor-pointer rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                            brand === b
                              ? "border-[#101215] bg-[#101215] text-white"
                              : "border-black/12 bg-[#ECEEF0] text-[#0F1114] hover:bg-[#E2E5E8]"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>

                    <div className="mt-4 grid gap-4 sm:grid-cols-3">
                      <div>
                        <label htmlFor="car-brand" className="block text-sm font-semibold text-[#0F1114]">
                          Марка *
                        </label>
                        <input
                          id="car-brand"
                          type="text"
                          value={brand}
                          onChange={(e) => setBrand(e.target.value)}
                          placeholder="Например, Kia"
                          aria-describedby={vehicleErrors.brand ? "car-brand-err" : undefined}
                          className="mt-1.5 min-h-[46px] w-full rounded-xl border border-black/15 bg-white px-3.5 text-base text-[#0F1114] placeholder:text-slate-400"
                        />
                        {vehicleErrors.brand && (
                          <p id="car-brand-err" role="alert" className="mt-1 text-xs font-medium text-[#D42A20]">
                            {vehicleErrors.brand}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="car-model" className="block text-sm font-semibold text-[#0F1114]">
                          Модель *
                        </label>
                        <input
                          id="car-model"
                          type="text"
                          value={model}
                          onChange={(e) => setModel(e.target.value)}
                          placeholder="Например, Rio"
                          aria-describedby={vehicleErrors.model ? "car-model-err" : undefined}
                          className="mt-1.5 min-h-[46px] w-full rounded-xl border border-black/15 bg-white px-3.5 text-base text-[#0F1114] placeholder:text-slate-400"
                        />
                        {vehicleErrors.model && (
                          <p id="car-model-err" role="alert" className="mt-1 text-xs font-medium text-[#D42A20]">
                            {vehicleErrors.model}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="car-year" className="block text-sm font-semibold text-[#0F1114]">
                          Год выпуска *
                        </label>
                        <input
                          id="car-year"
                          type="number"
                          inputMode="numeric"
                          min={1990}
                          max={2027}
                          value={year}
                          onChange={(e) => setYear(e.target.value)}
                          aria-describedby={vehicleErrors.year ? "car-year-err" : undefined}
                          className="mt-1.5 min-h-[46px] w-full rounded-xl border border-black/15 bg-white px-3.5 text-base text-[#0F1114] tabular-nums"
                        />
                        {vehicleErrors.year && (
                          <p id="car-year-err" role="alert" className="mt-1 text-xs font-medium text-[#D42A20]">
                            {vehicleErrors.year}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="btn-press inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 text-sm font-semibold text-[#0F1114] hover:bg-[#ECEEF0]"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Назад</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleVehicleNext}
                        className="btn-press inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#D42A20] px-6 text-sm font-semibold text-white hover:bg-[#B8231A]"
                      >
                        <span>Выбрать дату и время</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ type: "spring", bounce: 0, duration: 0.25 }}
                  >
                    <h3 className="text-lg font-bold text-[#0F1114]">
                      3. Выберите дату и свободное окно
                    </h3>
                    <p className="mt-1 text-sm text-[#4B525C]">
                      Показаны свободные окна постов (тестовое расписание для демонстрации).
                    </p>

                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4" role="tablist" aria-label="Дата визита">
                      {DEMO_SCHEDULE.map((day) => {
                        const active = day.id === dayId;
                        return (
                          <button
                            key={day.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => handleDaySelect(day.id)}
                            className={`relative min-h-[54px] cursor-pointer rounded-2xl border px-3.5 py-2 text-left transition-colors ${
                              active
                                ? "border-[#101215] text-white"
                                : "border-black/10 bg-[#ECEEF0] text-[#0F1114] hover:bg-[#E2E5E8]"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="booking-day-tab"
                                transition={{ type: "spring", bounce: 0, duration: 0.28 }}
                                className="absolute inset-0 rounded-2xl bg-[#101215]"
                                aria-hidden="true"
                              />
                            )}
                            <span className="relative z-10 block text-sm font-bold">{day.label}</span>
                            <span className={`relative z-10 block text-xs ${active ? "text-slate-300" : "text-[#4B525C]"}`}>
                              {day.dateLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {activeDay.slots.map((slot) => {
                        const selected = slot.time === slotTime && slot.available;
                        return (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={!slot.available}
                            onClick={() => setSlotTime(slot.time)}
                            className={`btn-press flex min-h-[64px] flex-col items-start justify-center rounded-2xl border px-3.5 py-2 text-left transition-colors ${
                              !slot.available
                                ? "cursor-not-allowed border-black/8 bg-[#ECEEF0]/60 text-slate-400"
                                : selected
                                  ? "cursor-pointer border-[#D42A20] bg-[#D42A20]/[0.06] ring-2 ring-[#D42A20]"
                                  : "cursor-pointer border-black/12 bg-white hover:border-[#0F1114]"
                            }`}
                          >
                            <span className="flex items-center gap-1.5 text-base font-bold text-[#0F1114] tabular-nums">
                              <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{slot.time}</span>
                            </span>
                            <span
                              className={`mt-0.5 text-xs font-medium ${
                                !slot.available
                                  ? "text-slate-400"
                                  : selected
                                    ? "text-[#D42A20]"
                                    : "text-[#157A4C]"
                              }`}
                            >
                              {slot.available ? `Свободно · ${slot.bay}` : "Занято"}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="btn-press inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 text-sm font-semibold text-[#0F1114] hover:bg-[#ECEEF0]"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Назад</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(4)}
                        className="btn-press inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#D42A20] px-6 text-sm font-semibold text-white hover:bg-[#B8231A]"
                      >
                        <span>Перейти к контактам</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.form
                    key="step-4"
                    onSubmit={handleContactSubmit}
                    noValidate
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ type: "spring", bounce: 0, duration: 0.25 }}
                  >
                    <h3 className="text-lg font-bold text-[#0F1114]">4. Контакты для подтверждения</h3>
                    <p className="mt-1 text-sm text-[#4B525C]">
                      Демо-форма: реальные данные не сохраняются и никуда не передаются.
                    </p>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="client-name" className="block text-sm font-semibold text-[#0F1114]">
                          Ваше имя *
                        </label>
                        <input
                          id="client-name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Например, Алексей"
                          aria-describedby={contactErrors.name ? "client-name-err" : undefined}
                          className="mt-1.5 min-h-[46px] w-full rounded-xl border border-black/15 bg-white px-3.5 text-base text-[#0F1114]"
                        />
                        {contactErrors.name && (
                          <p id="client-name-err" role="alert" className="mt-1 text-xs font-medium text-[#D42A20]">
                            {contactErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="client-phone" className="block text-sm font-semibold text-[#0F1114]">
                          Телефон *
                        </label>
                        <input
                          id="client-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(formatPhoneMask(e.target.value))}
                          placeholder="+7 (999) 000-00-00"
                          aria-describedby={contactErrors.phone ? "client-phone-err" : undefined}
                          className="mt-1.5 min-h-[46px] w-full rounded-xl border border-black/15 bg-white px-3.5 text-base text-[#0F1114] tabular-nums"
                        />
                        {contactErrors.phone && (
                          <p id="client-phone-err" role="alert" className="mt-1 text-xs font-medium text-[#D42A20]">
                            {contactErrors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <fieldset className="mt-4">
                      <legend className="text-sm font-semibold text-[#0F1114]">
                        Куда прислать подтверждение?
                      </legend>
                      <div className="mt-2 grid gap-2 sm:grid-cols-3">
                        {[
                          { id: "telegram" as const, label: "Telegram", icon: Send },
                          { id: "max" as const, label: "MAX", icon: MessageCircle },
                          { id: "call" as const, label: "Звонок мастера", icon: Phone },
                        ].map((option) => {
                          const Icon = option.icon;
                          const active = channel === option.id;
                          return (
                            <label
                              key={option.id}
                              className={`flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition-colors ${
                                active
                                  ? "border-[#101215] bg-[#101215] text-white"
                                  : "border-black/12 bg-white text-[#0F1114] hover:bg-[#ECEEF0]"
                              }`}
                            >
                              <input
                                type="radio"
                                name="confirm-channel"
                                value={option.id}
                                checked={active}
                                onChange={() => setChannel(option.id)}
                                className="sr-only"
                              />
                              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>{option.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="mt-4 rounded-2xl border border-black/10 bg-[#ECEEF0] p-3.5">
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          id="booking-consent"
                          type="checkbox"
                          checked={consent}
                          onChange={(e) => setConsent(e.target.checked)}
                          aria-describedby={contactErrors.consent ? "consent-err" : undefined}
                          className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-400 accent-[#D42A20]"
                        />
                        <span className="text-xs leading-relaxed text-[#0F1114] sm:text-sm">
                          Даю согласие на обработку персональных данных в соответствии с{" "}
                          <Link href="/privacy/" className="font-semibold text-[#D42A20] underline underline-offset-2">
                            Политикой конфиденциальности
                          </Link>{" "}
                          (в демо-версии данные остаются только в вашем браузере).
                        </span>
                      </label>
                      {contactErrors.consent && (
                        <p id="consent-err" role="alert" className="mt-2 text-xs font-medium text-[#D42A20]">
                          {contactErrors.consent}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="btn-press inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 text-sm font-semibold text-[#0F1114] hover:bg-[#ECEEF0]"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Назад</span>
                      </button>
                      <button
                        type="submit"
                        className="btn-press inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-[#D42A20] px-7 text-sm font-semibold text-white shadow-sm hover:bg-[#B8231A]"
                      >
                        <span>Подтвердить демо-запись</span>
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.form>
                )}

                {step === 5 && (
                  <motion.div
                    key="step-5"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                    className="rounded-3xl border border-[#157A4C]/25 bg-emerald-50/75 p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2 text-[#157A4C]">
                        <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                        <h3 className="text-xl font-bold">Демо-запись оформлена!</h3>
                      </div>
                      <span className="rounded-full bg-white px-3.5 py-1 text-sm font-bold text-[#0F1114] tabular-nums shadow-xs">
                        Талон #{ticketId}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-emerald-950">
                      В боевом проекте заявка мгновенно уходит мастеру-приёмщику в Telegram / CRM, а клиент получает талон с адресом.
                    </p>

                    <dl className="mt-4 grid gap-3 rounded-2xl bg-white p-4 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-[#4B525C]">Услуга</dt>
                        <dd className="font-semibold text-[#0F1114]">{activeService.name}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#4B525C]">Автомобиль</dt>
                        <dd className="font-semibold text-[#0F1114]">
                          {brand || "Kia"} {model || "Rio"}, {year} г.
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#4B525C]">Дата и время</dt>
                        <dd className="font-semibold text-[#0F1114] tabular-nums">
                          {activeDay.label} ({activeDay.dateLabel}) в {activeSlot.time} · {activeSlot.bay}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#4B525C]">Канал подтверждения</dt>
                        <dd className="font-semibold text-[#0F1114]">
                          {channel === "telegram" ? "Telegram" : channel === "max" ? "MAX" : "Звонок мастера"} ·{" "}
                          {name || "Гость"} ({phone || SITE_INFO.phoneDisplay})
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <a
                        href={SITE_INFO.channels.telegram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#101215] px-5 text-sm font-semibold text-white hover:bg-[#22262D]"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Открыть чат в Telegram</span>
                      </a>
                      <a
                        href={SITE_INFO.channels.max}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/15 bg-white px-5 text-sm font-semibold text-[#0F1114] hover:bg-[#ECEEF0]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#D42A20]" aria-hidden="true" />
                        <span>Написать в MAX</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="btn-press inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-black/15 bg-white px-5 text-sm font-semibold text-[#0F1114] hover:bg-[#ECEEF0]"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                        <span>Создать новую демо-запись</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Summary Card */}
            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-black/10 bg-[#ECEEF0] p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#4B525C]">
                  Сводка вашей записи
                </p>
                <dl className="mt-3 space-y-3 text-sm">
                  <div className="flex items-start justify-between gap-3 border-b border-black/10 pb-2.5">
                    <dt className="text-[#4B525C]">Услуга</dt>
                    <dd className="text-right font-semibold text-[#0F1114]">{activeService.shortName}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-3 border-b border-black/10 pb-2.5">
                    <dt className="text-[#4B525C]">Ориентир цены</dt>
                    <dd className="text-right font-bold text-[#D42A20] tabular-nums">
                      от {formatRub(activeService.priceFrom)}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3 border-b border-black/10 pb-2.5">
                    <dt className="text-[#4B525C]">Автомобиль</dt>
                    <dd className="text-right font-semibold text-[#0F1114]">
                      {brand || model ? `${brand} ${model} (${year})` : "Укажите на шаге 2"}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3 border-b border-black/10 pb-2.5">
                    <dt className="text-[#4B525C]">Слот</dt>
                    <dd className="text-right font-semibold text-[#0F1114] tabular-nums">
                      {activeDay.label}, {activeSlot.time} ({activeSlot.bay})
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-[#4B525C]">Адрес</dt>
                    <dd className="text-right font-medium text-[#0F1114]">{SITE_INFO.address}</dd>
                  </div>
                </dl>

                <p className="mt-4 rounded-xl bg-white p-3 text-xs leading-relaxed text-[#4B525C]">
                  Точная стоимость работ фиксируется мастером до начала ремонта. Предоплата не требуется.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
