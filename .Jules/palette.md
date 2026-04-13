## 2025-05-15 - [Accessible Modal & Focus Visible]
**Learning:** In vanilla JS projects with global button styles (like `width: 100%`), converting a non-semantic element (like a `span`) to a `<button>` for accessibility requires an explicit CSS reset for layout and appearance. Additionally, implementing `:focus-visible` across the app provides a superior UX by showing focus rings only to keyboard users, maintaining a clean look for mouse users while ensuring accessibility.

**Action:** Always check global element styles when introducing semantic components, and prefer `:focus-visible` over `:focus` for interactive elements to balance aesthetics and accessibility.
