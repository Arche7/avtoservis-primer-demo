import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { name: "mobile-360", width: 360, height: 780 },
  { name: "mobile-375", width: 375, height: 812 },
  { name: "ipad-portrait", width: 768, height: 1024 },
  { name: "ipad-landscape", width: 1024, height: 768 },
  { name: "laptop-1440", width: 1440, height: 900 },
];

test.describe("Responsive layout, SEO & zero console errors", () => {
  for (const vp of VIEWPORTS) {
    test(`renders cleanly without horizontal overflow at ${vp.name}`, async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("pageerror", (err) => consoleErrors.push(err.message));

      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "networkidle" });

      const h1 = page.locator("h1");
      await expect(h1).toBeVisible();
      await expect(h1).toContainText("Люберцах");

      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(overflow).toBe(false);

      if (["mobile-375", "ipad-portrait", "laptop-1440"].includes(vp.name)) {
        await page.screenshot({
          path: `/Users/cherycolombo/.gemini/antigravity/brain/4d11838f-7c83-4885-a763-44fb152c6b43/scratch/${vp.name}.png`,
          fullPage: true,
        });
      }

      // Check all images have non-empty alt text and load properly
      const brokenOrMissingAlt = await page.evaluate(() => {
        return Array.from(document.querySelectorAll("img"))
          .filter((img) => !img.getAttribute("alt")?.trim() || !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));
      });
      expect(brokenOrMissingAlt).toEqual([]);

      expect(consoleErrors).toEqual([]);
    });
  }

  test("has noindex meta, JSON-LD AutoRepair schema, and robots.txt Disallow", async ({
    page,
    request,
  }) => {
    await page.goto("/");
    const robotsContent = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robotsContent).toContain("noindex");

    const jsonLdText = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLdText).toBeTruthy();
    const parsed = JSON.parse(jsonLdText!);
    expect(parsed["@type"]).toBe("AutoRepair");
    expect(parsed.address.addressLocality).toBe("Люберцы");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsBody = await robotsRes.text();
    expect(robotsBody).toContain("Disallow: /");
  });
});

test.describe("Booking wizard, calculator, and secondary pages", () => {
  test("completes 5-step slot booking and enforces PDn consent checkbox", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    // Dismiss cookie banner if visible so it doesn't overlap bottom buttons
    const acceptCookies = page.getByRole("button", { name: "Только необходимые" });
    if (await acceptCookies.isVisible()) {
      await acceptCookies.click();
    }

    // Step 1: Select Плановое ТО
    await page.locator("#booking").getByRole("button", { name: /Плановое ТО/i }).click();

    // Step 2: Vehicle validation + input
    await page.getByRole("button", { name: "Выбрать дату и время" }).click();
    await expect(page.getByRole("alert").first()).toBeVisible();

    await page.getByRole("button", { name: "Kia", exact: true }).click();
    await page.getByLabel("Модель *").fill("Rio");
    await page.getByLabel("Год выпуска *").fill("2020");
    await page.getByRole("button", { name: "Выбрать дату и время" }).click();

    // Step 3: Select day and time slot
    await page.getByRole("tab", { name: /Завтра/i }).click();
    await page.getByRole("button", { name: /10:30/i }).click();
    await page.getByRole("button", { name: "Перейти к контактам" }).click();

    // Step 4: Consent must be unchecked and required
    const consentCheckbox = page.locator("#booking-consent");
    await expect(consentCheckbox).not.toBeChecked();

    await page.getByLabel("Ваше имя *").fill("Алексей");
    await page.getByLabel("Телефон *").fill("9991234567");
    await page.getByRole("button", { name: "Подтвердить демо-запись" }).click();
    await expect(page.locator("#consent-err")).toBeVisible();

    await consentCheckbox.check();
    await page.getByRole("button", { name: "Подтвердить демо-запись" }).click();

    // Step 5: Ticket issued
    await expect(page.getByRole("heading", { name: "Демо-запись оформлена!" })).toBeVisible();
    await expect(page.locator("#booking")).toContainText("Талон #ПР-");
  });

  test("calculator updates estimate by car class, studio switcher works, and secondary routes load", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    // Test studio angle switcher from GT7 / Porsche hero
    await page.getByRole("tab", { name: "02 · Тормоза" }).click();
    await expect(page.locator("section").first()).toContainText("Пост №3");

    const calc = page.locator("#calculator");
    await expect(calc).toContainText("2\u00a0400\u00a0₽");
    await calc.getByRole("button", { name: /Внедорожник/i }).click();
    await expect(calc).toContainText("3\u00a0400\u00a0₽");

    for (const route of ["/price/", "/services/to/", "/promo/", "/privacy/"]) {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
    }

    // Price search filter
    await page.goto("/price/");
    await page.getByLabel("Поиск по работам").fill("кондиционер");
    await expect(page.locator("main")).toContainText("дозаправка");
  });
});
