## 2025-05-15 - Accessible Modal Focus Management
**Learning:** In vanilla JavaScript projects, modal accessibility requires manual orchestration of focus: capturing the `activeElement` before opening, shifting focus to a semantic close button (often requiring a `setTimeout` to ensure the element is focusable after display change), and restoring focus upon closure.
**Action:** Always pair `role="dialog"` and `aria-modal="true"` with manual focus trapping and an 'Escape' key listener for a complete accessible experience.
