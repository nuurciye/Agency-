## 2026-05-15 - Enhancing Vanilla Modal Accessibility
**Learning:** In vanilla JS projects without focus-trap libraries, manual focus management (storing `lastActiveElement` and focusing the close button) and global `Escape` key listeners are essential for a standard-compliant modal experience. Native CSS `:focus-visible` ensures keyboard users have clear visual feedback without affecting mouse users.
**Action:** Always implement `lastActiveElement` restoration and 'Escape' key listeners in vanilla modal implementations.
