## 2025-05-14 - Modal Focus Management in Vanilla JS
**Learning:** In vanilla JS projects, accessibility for modals requires manual focus management: capturing the last active element, shifting focus to the modal (usually the close button) on open, and restoring focus on close. A small timeout (e.g., 10ms) is often necessary after setting `display: block` to ensure the element is focusable.
**Action:** Always implement a `lastActiveElement` variable and use `setTimeout` for focusing modal elements in non-framework projects.
