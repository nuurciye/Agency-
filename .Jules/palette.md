## 2026-05-07 - Modal and Form Accessibility
**Learning:** In vanilla JavaScript projects without a focus-trap library, manual focus management (storing `lastActiveElement`, shifting focus on open, and restoring on close) combined with an 'Escape' key listener is essential for making modals accessible. Using `setTimeout` (even 10ms) is often necessary to ensure elements are focusable after being set to `display: block`.
**Action:** Always implement this manual focus-restoration pattern when creating modals from scratch to ensure a smooth keyboard navigation experience.
