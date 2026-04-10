# Palette's UX Journal

This journal records critical UX and accessibility learnings.

## 2025-04-10 - [Semantic Button Conversion with Global CSS Constraints]
**Learning:** In projects where global element selectors (like `button`) enforce layout-breaking styles (e.g., `width: 100%`), converting a non-semantic inline element (like a `<span>` close icon) to a semantic `<button>` requires an explicit CSS reset for properties like width, background, and border to prevent layout shifts.
**Action:** When improving accessibility by switching to semantic interactive elements, always verify if existing global styles conflict with the micro-UX placement and apply targeted resets if necessary.
