## 2026-05-20 - Modal Accessibility & Focus Management
**Learning:** In vanilla JS projects, focus management (storing `lastActiveElement` and restoring it on close) is critical for keyboard accessibility when using `display: block/none` modals. Using `setTimeout` (10ms) is necessary to focus elements inside a modal immediately after changing its display property.
**Action:** Always implement a `lastActiveElement` pattern and provide an Escape key listener for modal dialogs.
