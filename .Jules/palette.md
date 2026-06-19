## 2025-05-14 - Accessible Modal Focus Management
**Learning:** In vanilla JS projects, accessibility for modals often lacks critical features like focus trapping, focus restoration, and Escape key support. Using semantic `<button>` elements for close controls and manually managing `document.activeElement` is essential for a screen-reader friendly experience.
**Action:** Always capture the trigger element before opening a modal and restore focus to it upon closing. Pair this with `:focus-visible` styles to provide clear feedback for keyboard users.
