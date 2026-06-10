## 2025-05-14 - Modal Focus Management in Vanilla JS
**Learning:** In vanilla JavaScript projects, manual focus management is essential for accessibility. Specifically, capturing the `document.activeElement` before opening a modal and restoring it on close ensures a seamless experience for keyboard and screen reader users.
**Action:** Always encapsulate focus restoration logic within the main `closeModal` function so it's triggered by all exit paths (button click, Escape key, backdrop click).
