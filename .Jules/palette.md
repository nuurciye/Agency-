# Palette's UX Journal

This journal contains critical UX and accessibility learnings discovered during the development of CreatorFlow AI.

## 2025-05-15 - Global CSS selector conflicts with semantic elements
**Learning:** In this project, a global `button` selector in `styles.css` enforces `width: 100%`, which breaks the layout when converting small interactive elements (like close icons or inline links) to semantic `<button>` elements.
**Action:** Always include explicit CSS resets (`width: auto`, `background: none`, etc.) when introducing new `<button>` elements that aren't intended to be full-width CTA buttons.
