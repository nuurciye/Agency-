# Palette's UX Journal

## 2025-05-14 - Modal Accessibility & Button Semantic Resets
**Learning:** In a vanilla CSS project with aggressive global button styles (like `width: 100%`), converting span-based icons to semantic `<button>` elements requires explicit CSS resets. Without these resets, the close button can break the layout or appear incorrectly. Focus management (storing the previously active element and manually shifting focus to the modal) is essential for a screen-reader-friendly experience in vanilla JS.
**Action:** When converting span-based interactive elements to buttons, always apply a CSS reset for `background`, `border`, `padding`, and `width`. Include focus management logic in the opening/closing functions.
