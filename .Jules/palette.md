## 2026-03-23 - Accessibility & Keyboard Navigation
**Learning:** Standard landing pages often rely on placeholders for form labels and `<span>` tags for modal close buttons, both of which are inaccessible. Using `.sr-only` labels and semantic `<button>` elements with `aria-label` is a high-impact, low-visual-change pattern for improving inclusivity.
**Action:** Always include a `.sr-only` utility class and a 'Skip to main content' link in the base template. Ensure all interactive icons are wrapped in `<button aria-label="...">`.
