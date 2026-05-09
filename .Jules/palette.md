## 2025-05-09 - Modal Focus Management
**Learning:** Programmatically shifting focus to a newly displayed modal element in vanilla JS requires a slight delay (e.g., `setTimeout`) to ensure the element is focusable in the DOM. Restoring focus to the `lastActiveElement` is critical for keyboard users to maintain their place in the document.
**Action:** Always implement `lastActiveElement` tracking and `setTimeout(() => el.focus(), 10)` when managing modal visibility transitions.
