## 2026-02-13 - Modal Accessibility Pattern
**Learning:** In vanilla JavaScript projects, providing a framework-level modal experience requires manual coordination of ARIA roles, semantic elements (buttons vs spans), and explicit focus management (capturing activeElement and using setTimeout for focus shifts).
**Action:** Always pair modal display logic with a 'focus restoration' variable to ensure keyboard users don't lose their place in the DOM after closing a dialog.
