## 2025-01-24 - Accessible Modal and Form Patterns in Vanilla Projects
**Learning:** In vanilla projects, combining semantic HTML (buttons instead of spans), ARIA roles, and manual focus management (capturing activeElement and using setTimeout for focus shifts) is critical to providing a framework-level accessibility experience.
**Action:** Use the `.sr-only` class for placeholder-heavy designs to ensure screen reader compatibility without altering the visual aesthetic. Always restore focus to the trigger element when closing modals.
