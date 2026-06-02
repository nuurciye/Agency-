## 2026-06-02 - Accessible Modal Pattern in Vanilla JS
**Learning:** Standardizing modal accessibility in vanilla projects requires a multi-layered approach: semantic `<button>` elements for triggers, ARIA roles (`dialog`, `aria-modal`), and manual focus management (storing `activeElement` and restoring it).
**Action:** Always implement focus restoration and 'Escape' key listeners when building or updating modal components to ensure keyboard parity.
