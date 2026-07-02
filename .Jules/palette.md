## 2025-05-14 - Accessible Modal and Form Patterns
**Learning:** Combining semantic HTML (buttons instead of spans), ARIA roles (dialog, aria-modal), and manual focus management (capturing activeElement and using setTimeout for focus shifts) is critical to providing a framework-level accessibility experience in vanilla JS.
**Action:** Always include a `.sr-only` utility class for hidden labels and implement `focus-visible` for high-contrast keyboard navigation without impacting mouse users.
