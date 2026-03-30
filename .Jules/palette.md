## 2026-03-30 - Modal Accessibility and Focus Management
**Learning:** Implementing `role="dialog"` and `aria-modal="true"` is essential for screen reader users to understand the modal context. Proper focus management (storing the active element, focusing the close button, and restoring focus) ensures a seamless keyboard navigation experience, while global 'Escape' key handling provides a standard and expected interaction.
**Action:** Always include ARIA attributes, semantic buttons for close icons, and focus management logic when implementing or updating modals.
