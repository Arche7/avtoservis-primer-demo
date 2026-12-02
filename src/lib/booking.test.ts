import { describe, expect, it } from "vitest";
import {
  calculateEstimate,
  formatRub,
  normalizePhoneDigits,
  validateContactStep,
  validateVehicleStep,
} from "./booking";

describe("formatRub", () => {
  it("formats prices in Russian rubles with space grouping", () => {
    expect(formatRub(2400)).toBe("2\u00a0400\u00a0₽");
    expect(formatRub(12500)).toBe("12\u00a0500\u00a0₽");
  });
});

describe("normalizePhoneDigits", () => {
  it("normalizes 10-digit mobile numbers and 8-prefixed numbers to 11 digits starting with 7", () => {
    expect(normalizePhoneDigits("+7 (999) 123-45-67")).toBe("79991234567");
    expect(normalizePhoneDigits("8 999 123 45 67")).toBe("79991234567");
    expect(normalizePhoneDigits("9991234567")).toBe("79991234567");
  });
});

describe("validateVehicleStep", () => {
  it("rejects empty brand/model or out-of-range year", () => {
    const res = validateVehicleStep({ brand: "", model: "Rio", year: "1980" });
    expect(res.valid).toBe(false);
    expect(res.errors.brand).toBeTruthy();
    expect(res.errors.year).toBeTruthy();
  });

  it("accepts valid vehicle inputs", () => {
    const res = validateVehicleStep({ brand: "Kia", model: "Rio", year: "2020" });
    expect(res.valid).toBe(true);
    expect(res.errors).toEqual({});
  });
});

describe("validateContactStep", () => {
  it("blocks submission when consent checkbox is unchecked", () => {
    const res = validateContactStep({
      name: "Алексей",
      phone: "+7 (999) 123-45-67",
      consent: false,
    });
    expect(res.valid).toBe(false);
    expect(res.errors.consent).toMatch(/согласи/i);
  });

  it("blocks submission when phone has fewer than 11 digits", () => {
    const res = validateContactStep({
      name: "Алексей",
      phone: "+7 (999) 12",
      consent: true,
    });
    expect(res.valid).toBe(false);
    expect(res.errors.phone).toBeTruthy();
  });

  it("passes when name, phone, and unchecked-by-default consent are provided", () => {
    const res = validateContactStep({
      name: "Алексей",
      phone: "+7 (999) 123-45-67",
      consent: true,
    });
    expect(res.valid).toBe(true);
    expect(res.errors).toEqual({});
  });
});

describe("calculateEstimate", () => {
  it("applies car class multiplier and includes diagnostic disclaimer", () => {
    const sedan = calculateEstimate("to", "sedan");
    const suv = calculateEstimate("to", "suv");
    expect(sedan).not.toBeNull();
    expect(suv).not.toBeNull();
    expect(suv!.adjustedPrice).toBeGreaterThan(sedan!.adjustedPrice);
    expect(sedan!.disclaimer).toMatch(/после диагностики/i);
  });
});
