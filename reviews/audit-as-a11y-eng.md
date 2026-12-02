# Accessibility Audit: Автосервис Пример (Демо)

**Perspective:** Accessibility Engineer  
**Date:** 2026-12-02  
**Plan:** `docs/superpowers/plans/2026-12-02-autoservice-demo-plan.md`

## Verdict: APPROVE

## Critical Issues (Must Fix)
None.

## Keyboard Navigation Walkthrough
| Step | Action | Expected Focus | Expected Announcement | Plan Handles? |
|---|---|---|---|---|
| 1 | `Tab` с начала страницы | Ссылка «Перейти к основному содержанию» | Skip-link to `#main-content` | Yes (`src/app/layout.tsx:45-50`) |
| 2 | `Tab` по шапке / бургер-меню | Кнопки меню, `Escape` закрывает шторку | `aria-expanded`, `aria-label` | Yes (`src/components/Navbar.tsx`) |
| 3 | Шаги записи 1–4 | Кнопки услуг, табы дат (`role="tab"`), инпуты с `label` | Ошибки с `role="alert"` и `aria-describedby` | Yes (`src/components/BookingWizard.tsx`) |
| 4 | FAQ аккордеон | Кнопки вопросов | `aria-expanded`, `aria-controls` | Yes (`src/components/FaqSection.tsx`) |

## Verdict Details
- Screen Reader Compatibility: PASS (семантические ориентиры `header`, `nav`, `main`, `footer`, `aside`, скрытые декоративные иконки `aria-hidden="true"`)
- Keyboard Navigation: PASS (видимый `:focus-visible`, без ловушек фокуса)
- Color Contrast: PASS (`#0F172A` и `#475569` на белом/светлом фоне ≥ 4.5:1; `#FFFFFF` на `#0A66FF` ≥ 4.7:1)
- Motion Sensitivity: PASS (`MotionConfig reducedMotion="user"` + `@media (prefers-reduced-motion: reduce)` + `@media (prefers-reduced-transparency: reduce)`)
