## 2025-05-15 - Modal Accessibility Patterns
**Learning:** Standard modal implementations often neglect focus management and keyboard interaction, which are critical for screen reader and keyboard-only users. Semantic buttons and ARIA roles ensure the dialog is correctly identified and operable.
**Action:** Always use semantic `<button>` elements for modal triggers and close controls, implement focus restoration to the trigger element on close, and ensure the 'Escape' key is a global listener when the modal is active.
