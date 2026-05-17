## 2025-05-14 - Accessible Contact Forms and Focus States
**Learning:** Found that the landing page used placeholders as the only way to identify form inputs, which is an accessibility anti-pattern. Additionally, global 'outline: none' was used on inputs, making keyboard navigation impossible.
**Action:** Always implement visually hidden labels (.sr-only) for inputs that rely on placeholders, and use :focus-visible for high-contrast focus rings to support keyboard users without affecting mouse users' aesthetics.
