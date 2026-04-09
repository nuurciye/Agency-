## 2026-04-09 - Accessible Modal Design Pattern
**Learning:** In vanilla JS projects without a design system, converting decorative spans to semantic buttons requires explicit CSS resets (background, border, padding, width) to prevent global button styles from breaking the layout. Additionally, focus management (storing `lastActiveElement`) and `Escape` key listeners are essential for keyboard accessibility in non-framework environments.
**Action:** Always check for global button styles when introducing new semantic buttons and ensure focus is explicitly handled during UI transitions.
