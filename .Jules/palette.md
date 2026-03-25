# Palette's UX Journal

## 2026-03-25 - Enhancing Modal Accessibility and Global Navigation
**Learning:** When converting a legacy `<span>` close icon to a semantic `<button>`, explicit CSS resets (background: none, border: none, padding: 0) are essential to prevent inheriting global button styles that can disrupt the visual layout. Additionally, a global "Escape" key listener provides a significant accessibility boost for modals with minimal code.
**Action:** Always use semantic buttons for interactive icons and ensure `:focus-visible` is implemented to provide clear keyboard navigation markers without affecting mouse users.
