## 2026-04-23 - Accessible Modal Focus Management in Vanilla JS
**Learning:** Implementing accessible modals in vanilla JS requires explicit focus management: capturing the `activeElement` before opening, focusing the primary action (like a close button) upon opening, and restoring focus on closure. Additionally, global key listeners for 'Escape' are critical for keyboard users.
**Action:** Use a global `lastActiveElement` variable to track and restore focus when toggling modal visibility in projects without framework-level focus management.
