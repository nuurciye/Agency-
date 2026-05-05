## 2025-05-05 - Accessible Modal Pattern
**Learning:** For vanilla JS applications, programmatic focus management (storing `activeElement` and using `setTimeout` for focus shifting) is essential for screen reader and keyboard accessibility, as CSS `display: block` changes don't automatically manage focus.
**Action:** Always implement `lastActiveElement` tracking and `Escape` key listeners for modal components to maintain user context.
