## 2026-05-18 - Improving Accessibility and Modal UX
**Learning:** Vanilla JavaScript projects often lack basic accessibility features like ARIA roles on modals and focus management. Using a semantic `<button>` instead of a `<span>` for close triggers and implementing focus restoration significantly improves the keyboard and screen reader experience.
**Action:** Always check for missing labels on form inputs and ensure modals handle focus correctly by shifting focus on open and restoring it on close.
