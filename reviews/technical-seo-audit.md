# Technical SEO Code Audit — Автосервис Пример (Демо)

**Stack:** Next.js 15.5.29 App Router (`output: "export"`, static SSG)  
**Scope:** Root layout, metadata, JSON-LD, `robots.txt`, routes `/`, `/price/`, `/services/[slug]/`, `/promo/`, `/privacy/`.

## Findings & Status

1. **Закрытие демо от индексации (`Observed`)**
   - `src/app/layout.tsx:21-25`: `robots: { index: false, follow: false, nocache: true }`
   - `public/robots.txt:1-2`: `User-agent: *` / `Disallow: /`
   - *Deployment note:* При передаче проекта реальному автосервису заменить `index: false` на `true`, убрать `Disallow: /` в `public/robots.txt` и добавить `sitemap.ts`.

2. **Структурированная разметка AutoRepair (`Observed`)**
   - `src/components/JsonLdAutoRepair.tsx:3-65`: валидный JSON-LD `@type: "AutoRepair"` с адресом в Люберцах, координатами, графиком 08:00–21:00, телефоном и каталогом услуг (`OfferCatalog`).

3. **Семантика заголовков и атрибуты `alt` (`Observed`)**
   - Каждая страница (`/`, `/price/`, `/services/[slug]/`, `/promo/`, `/privacy/`, `not-found`) рендерит ровно один `<h1>`.
   - Все иллюстрации в `src/components/TrustSection.tsx` используют описательные `alt`-тексты и явные размеры `width={640} height={400}`.

4. **Единый NAP (Name, Address, Phone) (`Observed`)**
   - `src/data/autoservice.ts:56-68` централизует название, адрес `г. Люберцы, ул. Примерная, д. 12`, телефон `+7 (495) 000-00-00` и часы `Ежедневно 08:00–21:00` во всех компонентах и JSON-LD.

5. **Вес и производительность (`Observed`)**
   - `out/index.html`: 107 КБ (лимит брифа 1,5 МБ соблюдён с 5x+ запасом; First Load JS — 172 КБ).
   - Иконка сайта: добавлен `src/app/icon.svg` во избежание 404-запросов браузера.
