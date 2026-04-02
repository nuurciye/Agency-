## 2026-02-13 - [Modal Accessibility and Focus Management]
**Learning:** In vanilla JS, focus management is essential for screen reader and keyboard users. Storing the `lastActiveElement` before opening a modal and restoring it upon closing ensures the user's workflow is not interrupted.
**Action:** Always implement `lastActiveElement` storage when building custom modals or overlays.

## 2026-02-13 - [CSS Button Reset Pattern]
**Learning:** Global button selectors in `styles.css` (e.g., `button { width: 100% }`) can break micro-UI components like modal close buttons when converted to semantic buttons.
**Action:** Use explicit resets (background: none, border: none, width: auto) for icon-only buttons to override broad global styles.
