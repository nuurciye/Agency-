## 2026-05-28 - Accessible Modals in Vanilla JS
**Learning:** Proper modal accessibility requires more than just showing/hiding a `div`. It necessitates semantic buttons for controls, ARIA roles (`dialog`, `aria-modal`), and explicit focus management to ensure keyboard and screen reader users can navigate and exit the modal predictably.
**Action:** Always implement a `lastActiveElement` pattern to restore focus after closing a modal, and ensure a keyboard listener for the `Escape` key is present.
