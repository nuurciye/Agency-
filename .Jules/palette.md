## 2026-05-20 - Accessible Modal Focus Management
**Learning:** In vanilla JS projects, semantic HTML (buttons instead of spans) combined with manual focus management (capturing activeElement and using setTimeout for focus shifts) is critical to providing a framework-level accessibility experience.
**Action:** Always capture document.activeElement before opening a modal and restore it upon closure to maintain user context for keyboard navigation.
