## 2025-05-14 - Accessible Modal and Form Patterns
**Learning:** Placeholders are not a substitute for semantic labels, as they fail to provide persistent context and are often ignored by screen readers. Modals without focus management (trap/restore) and 'Escape' key support create significant barriers for keyboard users.
**Action:** Always implement .sr-only labels for form fields and ensure modals utilize role="dialog", aria-modal="true", and explicit focus restoration to the trigger element on close.
