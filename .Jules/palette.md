## 2025-05-15 - Accessible Modal Pattern in Vanilla JS
**Learning:** In projects without UI frameworks, modals often lack basic accessibility. A robust pattern includes: 1) ARIA dialog roles, 2) Converting spans/icons to semantic buttons with aria-labels, 3) Explicitly storing `document.activeElement` to restore focus on close, and 4) A global 'Escape' key listener.
**Action:** Use the `lastActiveElement` pattern and semantic close buttons for all future modal implementations in vanilla projects to ensure keyboard and screen reader parity.
