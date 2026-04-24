## 2025-05-15 - Targeted UX Enhancements vs. Global Formatting

**Learning:** In repositories with strict PR size limits (e.g., 50 lines), global auto-formatting (like `prettier --write .`) can consume the entire diff budget, making it impossible to submit meaningful logic changes.

**Action:** Use manual, targeted edits with `replace_with_git_merge_diff` instead of global formatting tools. If formatting is needed, apply it only to the specific lines being modified.

## 2025-05-15 - Native Modal Accessibility and Focus Management

**Learning:** Improving modal accessibility requires more than just ARIA roles; it requires active focus management (saving the trigger, focusing the close button, restoring focus) and keyboard event listeners (Escape key). Without these, the modal remains a keyboard trap or a confusing experience for screen reader users.

**Action:** Always implement a complete focus management cycle (Save-Open-Focus-Close-Restore) when building or enhancing modals in vanilla JavaScript.
