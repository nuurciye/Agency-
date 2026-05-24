## 2025-05-15 - Robust Modal Focus Management in Vanilla JS
**Learning:** In vanilla JavaScript projects without built-in dialog components, manual focus management is essential for accessibility. Storing `document.activeElement` before opening a modal and restoring it upon closure prevents the user's keyboard focus from being "lost" at the top of the page, which is critical for screen reader users and keyboard navigators.
**Action:** Always implement a `lastActiveElement` variable to capture focus before shifting it into a modal, and ensure it is restored in the `closeModal` routine.
