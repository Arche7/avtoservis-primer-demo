import { CAR_CLASSES, SERVICES, type CarClassOption, type ServiceItem } from "@/data/autoservice";

export interface VehicleInput {
  brand: string;
  model: string;
  year: string;
}

export interface ContactInput {
  name: string;
  phone: string;
  consent: boolean;
}

export interface ValidationResult<K extends string> {
  valid: boolean;
  errors: Partial<Record<K, string>>;
}

export interface EstimateResult {
  service: ServiceItem;
  carClass: CarClassOption;
  basePrice: number;
  adjustedPrice: number;
  rangeMax: number;
  disclaimer: string;
}

export function formatRub(amount: number): string {
  const formatted = new Intl.NumberFormat("ru-RU").format(Math.round(amount));
  return `${formatted}\u00a0₽`;
}

export function normalizePhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10 && digits.startsWith("9")) {
    return `7${digits}`;
  }
  if (digits.length === 11 && digits.startsWith("8")) {
    return `7${digits.slice(1)}`;
  }
  return digits;
}

export function formatPhoneMask(raw: string): string {
  const digits = normalizePhoneDigits(raw);
  if (!digits) return "";
  const body = digits.startsWith("7") ? digits.slice(1, 11) : digits.slice(0, 10);
  if (body.length === 0) return "+7 ";
  if (body.length <= 3) return `+7 (${body}`;
  if (body.length <= 6) return `+7 (${body.slice(0, 3)}) ${body.slice(3)}`;
  if (body.length <= 8) return `+7 (${body.slice(0, 3)}) ${body.slice(3, 6)}-${body.slice(6)}`;
  return `+7 (${body.slice(0, 3)}) ${body.slice(3, 6)}-${body.slice(6, 8)}-${body.slice(8, 10)}`;
}

export function validateVehicleStep(input: VehicleInput): ValidationResult<"brand" | "model" | "year"> {
  const errors: Partial<Record<"brand" | "model" | "year", string>> = {};
  if (input.brand.trim().length < 2) {
    errors.brand = "Укажите марку автомобиля (например, Kia)";
  }
  if (input.model.trim().length < 1) {
    errors.model = "Укажите модель автомобиля (например, Rio)";
  }
  const yearNum = Number(input.year.trim());
  if (!Number.isInteger(yearNum) || yearNum < 1990 || yearNum > 2027) {
    errors.year = "Введите год выпуска от 1990 до 2027";
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactStep(input: ContactInput): ValidationResult<"name" | "phone" | "consent"> {
  const errors: Partial<Record<"name" | "phone" | "consent", string>> = {};
  if (input.name.trim().length < 2) {
    errors.name = "Введите ваше имя (минимум 2 символа)";
  }
  const digits = normalizePhoneDigits(input.phone);
  if (digits.length !== 11 || !digits.startsWith("7")) {
    errors.phone = "Укажите корректный российский номер телефона (11 цифр)";
  }
  if (!input.consent) {
    errors.consent = "Необходимо отметить согласие на обработку персональных данных";
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function calculateEstimate(
  serviceSlug: string,
  carClassId: CarClassOption["id"],
): EstimateResult | null {
  const service = SERVICES.find((s) => s.slug === serviceSlug);
  const carClass = CAR_CLASSES.find((c) => c.id === carClassId);
  if (!service || !carClass) return null;

  const adjustedPrice = Math.round((service.priceFrom * carClass.multiplier) / 100) * 100;
  const rangeMax = Math.round((adjustedPrice * 1.35) / 100) * 100;

  return {
    service,
    carClass,
    basePrice: service.priceFrom,
    adjustedPrice,
    rangeMax,
    disclaimer: "Ориентировочный расчёт (демо). Точная цена согласуется после диагностики на подъёмнике.",
  };
}

export function createDemoTicketId(dateId: string, time: string): string {
  const cleanTime = time.replace(":", "");
  const suffix = dateId.slice(0, 2).toUpperCase();
  return `ПР-${suffix}${cleanTime}`;
}
