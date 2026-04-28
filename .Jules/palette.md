# Palette's UX Journal

## 2026-04-28 - Modal Accessibility & Focus Management
**Learning:** In vanilla JS landing pages, modals often lack basic keyboard accessibility. Implementing ARIA roles, converting icons to semantic buttons, and managing focus (initial focus + restoration) significantly improves the experience for keyboard and screen reader users without impacting the visual design.
**Action:** Use a short setTimeout when programmatically focusing elements immediately after changing display styles to ensure the browser has updated the element's focusability.

## 2026-04-28 - Focus Visible Styles
**Learning:** Default focus rings are often hard to see on dark-themed landing pages with custom background colors.
**Action:** Always implement high-contrast :focus-visible styles (e.g., 2px solid accent color with 4px offset) to ensure clear navigation feedback for keyboard users.
