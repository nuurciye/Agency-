## 2025-05-14 - Vanilla JS Modal Focus Management
**Learning:** In vanilla JS projects without focus trap libraries, manual focus management (storing `lastActiveElement`, focusing the first interactive element on open, and restoring on close) is essential for keyboard accessibility. A small `setTimeout` (10ms) is often necessary after changing `display: block` to ensure the element is focusable in the next tick.
**Action:** Always implement `lastActiveElement` tracking and `setTimeout` focus shifting for dynamic UI components in vanilla projects.
