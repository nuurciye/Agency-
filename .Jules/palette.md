## 2025-05-14 - Modal Focus Management and Keyboard Navigation
**Learning:** In vanilla JavaScript projects, manual focus management is crucial for accessibility. Browsers do not automatically move focus to or from modal dialogs, leading to a "focus trap" or loss of context for keyboard and screen reader users. Using `document.activeElement` to store the trigger and `setTimeout` to delay focus shifts until after the modal is displayed ensures a smooth experience.
**Action:** Always implement a focus capture/restore pattern and Escape key listeners when creating custom modals or overlays.
