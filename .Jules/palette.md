## 2025-05-14 - Modal Accessibility and Focus Management
**Learning:** In vanilla projects with global element selectors (like `button { width: 100% }`), converting non-semantic elements to semantic ones for accessibility (e.g., `<span>` to `<button>`) requires explicit CSS resets to avoid breaking the layout. Additionally, focus management is crucial for modal UX to prevent keyboard focus from getting lost.
**Action:** Always include a CSS reset block for accessible icon-buttons and implement a focus-restoration pattern using a `lastActiveElement` variable.
