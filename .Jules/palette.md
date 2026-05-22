## 2025-05-14 - Modal Focus Management in Vanilla JS
**Learning:** In vanilla JS projects with dynamic display properties, programmatically shifting focus to an element immediately after changing its display (e.g., from 'none' to 'block') requires a short `setTimeout` to ensure the element is focusable in the DOM.
**Action:** Use a 10ms `setTimeout` when shifting focus to elements inside newly visible modals.
