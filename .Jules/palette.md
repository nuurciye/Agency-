## 2025-05-15 - Modal Accessibility and Focus Management
**Learning:** In vanilla projects, combining semantic HTML (buttons instead of spans), ARIA roles, and manual focus management (capturing activeElement and using setTimeout for focus shifts) is critical to providing a framework-level accessibility experience.
**Action:** When implementing modals, always ensure the close trigger is a semantic <button>, add role="dialog", track the last active element, and implement an "Escape" key listener.
