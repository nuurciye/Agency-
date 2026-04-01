## 2026-05-20 - [Semantic Button Conversion]
**Learning:** Converting `<span>` close icons or `<a>` triggers to semantic `<button>` elements requires explicit CSS resets (background: none, border: none, padding: 0, width: auto) when global `button` styles enforce `width: 100%`.
**Action:** Always check global button styles before converting inline elements to buttons to prevent layout breakage.

## 2026-05-20 - [Modal Accessibility]
**Learning:** Implementing `role="dialog"`, `aria-modal="true"`, and a global 'Escape' key listener transforms a basic div-based modal into a standard-compliant accessible component.
**Action:** Include ARIA attributes and keyboard listeners as a standard part of any modal implementation or enhancement.
