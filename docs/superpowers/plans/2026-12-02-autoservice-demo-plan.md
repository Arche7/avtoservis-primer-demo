# Avtoservis Primer Demo Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Собрать и опубликовать на GitHub Pages высококонверсионный демо-сайт вымышленного автосервиса «Автосервис Пример» (Люберцы) с онлайн-записью по слотам, Liquid Glass UI, плавными пружинными анимациями Motion, адаптацией под телефон/iPad/ноутбук и полным соответствием юридическим и SEO-требованиям брифа.

**Architecture:** Статический Next.js App Router (`output: 'export'`) с клиентской машиной состояний 5-шаговой записи и калькулятора, локальными векторными/графическими ассетами (масса главной значительно ниже 1,5 МБ), централизованным JSON-LD `AutoRepair` и `noindex, nofollow` для закрытого показа владельцам автосервисов.

**Tech Stack:** Next.js 16 (App Router, `output: 'export'`), TypeScript, Tailwind CSS v4, `motion` (`motion/react`), `lucide-react`, Vitest (unit tests), Playwright (E2E + responsive visual verification), GitHub Actions -> GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-02-autoservice-demo-design.md`

## Global Constraints
- Вымышленный бренд: «Автосервис Пример», адрес `г. Люберцы, ул. Примерная, д. 12`, телефон `+7 (495) 000-00-00`, часы `Ежедневно 08:00–21:00`, ИНН `0000000000` / ОГРН `0000000000000` с пометкой «Демо».
- Запрещено использовать реальные названия, логотипы и фото чужих автосервисов; без регистрации с паролем; WhatsApp не является основным каналом (используются Звонок, Telegram, MAX, VK).
- Форма записи работает на тестовых данных; чекбокс согласия на ПДн строго без предзаполнения, ссылка на `/privacy` на том же домене.
- Все страницы закрыты от индексации (`noindex, nofollow` + `robots.txt` `Disallow: /`).
- Адаптив обязателен для 360–414 px (телефон), 768–1024 px (iPad), 1280–1440 px (ноутбук) без горизонтального скролла (`scrollWidth <= clientWidth`).
- Все анимации на `transform`/`opacity` с поддержкой `prefers-reduced-motion` и тач-таргетами ≥ 44×44 px.

## Review Focus
- Ширина 360 px и 375 px: ни один элемент (слоты, таблица цен, шаги записи, телефон, кнопка карты) не вызывает горизонтальный скролл.
- Попытка отправить запись без галочки согласия на ПДн или с невалидным телефоном показывает понятную ошибку рядом с полем и блокирует переход к подтверждению.
- Повторная/быстрая смена шага записи, вкладки прайса или аккордеона FAQ не ломает состояние и плавно прерывает анимацию (`MotionConfig`).
- GitHub Pages `basePath` (`/repo-name`): все внутренние ссылки (`Link`), ассеты и `robots.txt` корректно резолвятся как локально (`/`), так и под подпутём.
- На всех `<img>` / SVG задан осмысленный `alt` или `aria-hidden="true"` для декоративных иконок; у каждой страницы ровно один `<h1>`.

---

### Task 1: Инициализация проекта Next.js + Tailwind + Motion + Vitest

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `vitest.config.ts`, `src/app/globals.css`

- [ ] **Step 1: Инициализировать Next.js проект и установить зависимости (`motion`, `lucide-react`, `vitest`, `@playwright/test`)**
- [ ] **Step 2: Настроить `next.config.ts` с `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true` и поддержкой `NEXT_PUBLIC_BASE_PATH`**
- [ ] **Step 3: Проверить сборку пустого каркаса (`npm run build`)**

---

### Task 2: Доменные данные и чистая логика записи/калькулятора + Unit-тесты

**Files:**
- Create: `src/data/autoservice.ts`, `src/lib/booking.ts`, `src/lib/booking.test.ts`

**Interfaces:**
- Produces: `SITE_INFO`, `SERVICES`, `PRICE_CATEGORIES`, `DEMO_SLOTS`, `REVIEWS`, `PROMOS`, `FAQS`, `CAR_CLASSES`, `validateBookingStep()`, `calculateEstimate()`, `formatRub()`

- [ ] **Step 1: Написать падающие unit-тесты в `src/lib/booking.test.ts` для валидации шагов записи (без согласия ПДн, короткий телефон, корректные данные) и расчёта стоимости калькулятора**
- [ ] **Step 2: Запустить `npx vitest run` — убедиться что тесты падают**
- [ ] **Step 3: Реализовать `src/data/autoservice.ts` (тексты по `landing-page-copy`: конкретика без воды и клише) и `src/lib/booking.ts`**
- [ ] **Step 4: Запустить `npx vitest run` — убедиться что все тесты проходят**

---

### Task 3: Дизайн-система Liquid Glass, типографика, SEO-разметка и App Shell

**Files:**
- Create: `src/app/globals.css`, `src/app/layout.tsx`, `src/components/JsonLdAutoRepair.tsx`, `src/components/Navbar.tsx`, `src/components/MobileActionDock.tsx`, `src/components/Footer.tsx`, `src/components/CookieBanner.tsx`

- [ ] **Step 1: Настроить токены Liquid Glass и fallback для `prefers-reduced-motion` / `prefers-reduced-transparency` в `src/app/globals.css`**
- [ ] **Step 2: Настроить `src/app/layout.tsx` со шрифтами `Manrope` и `Golos Text` (`cyrillic`), `MotionConfig reducedMotion="user"`, `robots: { index: false, follow: false }` и `JsonLdAutoRepair`**
- [ ] **Step 3: Собрать `Navbar`, `MobileActionDock` (44px+ тач-таргеты), `Footer` (единый адрес, ИНН/ОГРН-демо, каналы Звонок/Telegram/MAX/VK, ссылка `/privacy`) и `CookieBanner` (без тёмных паттернов)**

---

### Task 4: Hero-экран и 5-шаговая онлайн-запись по слотам

**Files:**
- Create: `src/components/HeroSection.tsx`, `src/components/BookingWizard.tsx`, `src/components/WorkshopIllustrations.tsx`

- [ ] **Step 1: Собрать `HeroSection` (на 360–414 px без скролла видны H1 с услугой и Люберцами, кнопка «Записаться», телефон в 1 касание и часы работы; справа на iPad/ноутбуке — живые ближайшие окна на сегодня с прямым переходом в выбранный слот)**
- [ ] **Step 2: Собрать `BookingWizard` (5 шагов: Услуга → Авто: марка, модель, год → Дата и свободное время → Имя и телефон + чекбокс ПДн без предзаполнения → Подтверждение с талоном и выбором уведомления в Telegram/MAX; кнопка «Назад» на каждом шаге, индикатор прогресса, `aria-live` для ошибок)**
- [ ] **Step 3: Собрать лёгкие SVG-иллюстрации постов сервиса и мастеров в `WorkshopIllustrations.tsx` с явным бейджем «Демо-иллюстрация» и `alt`-описаниями**

---

### Task 5: Прайс на главной, калькулятор, доверие, контакты с картой и FAQ

**Files:**
- Create: `src/components/PricingPreview.tsx`, `src/components/PriceCalculator.tsx`, `src/components/TrustSection.tsx`, `src/components/ContactsMapSection.tsx`, `src/components/FaqSection.tsx`, `src/app/page.tsx`

- [ ] **Step 1: Реализовать `PricingPreview` (6–8 основных работ с «от N ₽» + переход в полный прайс) и `PriceCalculator` (выбор класса авто и услуги, пометка «точная цена после диагностики», кнопка «Записаться с этим расчётом» передаёт услугу прямо в `BookingWizard`)**
- [ ] **Step 2: Реализовать `TrustSection` (гарантия 12 мес / 20 000 км, иллюстрации боксов и мастеров с пометкой «Демо», отзывы с источниками Яндекс Карты / 2ГИС, карточка реквизитов-заглушек)**
- [ ] **Step 3: Реализовать `ContactsMapSection` (встроенный виджет Яндекс.Карт с fallback-кнопкой «Построить маршрут», подробное описание заезда, единые контакты + Telegram/MAX/VK) и `FaqSection` (доступный аккордеон)**
- [ ] **Step 4: Собрать главную страницу `src/app/page.tsx`**

---

### Task 6: Внутренние страницы (`/price`, `/services/[slug]`, `/promo`, `/privacy`, `robots.txt`)

**Files:**
- Create: `src/app/price/page.tsx`, `src/components/FullPriceClient.tsx`, `src/app/services/[slug]/page.tsx`, `src/app/promo/page.tsx`, `src/app/privacy/page.tsx`, `src/app/not-found.tsx`, `public/robots.txt`

- [ ] **Step 1: Реализовать `/price` с поиском и фильтром по категориям**
- [ ] **Step 2: Реализовать `/services/[slug]` через `generateStaticParams()` для всех 6 услуг (ТО, диагностика, ходовая, тормоза, кондиционеры, шиномонтаж — на каждой H1, описание, таблица цен, кнопка записи)**
- [ ] **Step 3: Реализовать `/promo`, `/privacy` (политика ПДн на своём домене с демо-уведомлением), `not-found.tsx` и `public/robots.txt`**
- [ ] **Step 4: Проверить полную статическую сборку `npm run build` и замерить вес выходного `out/index.html` и ассетов**

---

### Task 7: Аудит SEO, доступности и самопроверка по чек-листу брифа

**Files:**
- Create: `reviews/audit-as-a11y-eng.md`, `reviews/technical-seo-audit.md`

- [ ] **Step 1: Выполнить проверку кода по критериям `technical-seo-code-audit` (`noindex`, `robots.txt`, JSON-LD `AutoRepair`, `H1`, `alt`, единые контакты)**
- [ ] **Step 2: Выполнить проверку доступности по `audit-as-a11y-eng` (контраст, `aria-label`, focus states, клавиатурная навигация)**
- [ ] **Step 3: Устранить любые найденные недочёты**

---

### Task 8: Playwright E2E, визуальная проверка 375/768/1024/1440 px и деплой на GitHub Pages

**Files:**
- Create: `playwright.config.ts`, `tests/e2e.spec.ts`, `.github/workflows/deploy.yml`

- [ ] **Step 1: Настроить Playwright и написать E2E-тесты: прохождение 5 шагов записи, проверка ошибки без чекбокса ПДн, работа калькулятора и фильтров `/price`, отсутствие горизонтального скролла на 375 px, 768 px, 1024 px, 1440 px, проверка 0 console errors**
- [ ] **Step 2: Запустить `npm run build` и прогнать `npx playwright test` на собранной статике + снять скриншоты ключевых экранов и проверить глазами**
- [ ] **Step 3: Инициализировать git, настроить GitHub Actions workflow для GitHub Pages (`actions/deploy-pages`), создать репозиторий через `gh repo create`, запушить, дождаться деплоя и проверить живую ссылку в браузере**
