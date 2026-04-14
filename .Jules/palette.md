# Palette's UX Journal

## 2025-05-14 - Accessible Modal Focus Management in Vanilla JS
**Learning:** For static sites without UI libraries, robust modal accessibility requires three pillars: 1) Storing `document.activeElement` before opening to restore focus on close, 2) Using semantic `<button>` elements for close icons with explicit CSS resets (to avoid global button styles), and 3) Explicit `Escape` key listeners. This "invisible" UX makes the interface significantly more usable for screen reader and keyboard users.
**Action:** Always implement the `lastActiveElement` pattern and `Escape` key listener for any custom overlay or modal components.

## 2025-05-14 - Keyboard Visibility on Dark Themes
**Learning:** Default browser focus outlines often have poor contrast on dark-themed landing pages (#0f172a). Using `:focus-visible` with a brand-aligned accent color (like `--accent-secondary`) provides a high-contrast indicator that respects the design for mouse users while ensuring keyboard navigability.
**Action:** Define a global `:focus-visible` style early in the development of dark-themed projects to ensure accessibility is baked in.
