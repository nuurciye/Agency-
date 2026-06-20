## 2025-05-14 - Modal Accessibility and Form Validation
**Learning:** In vanilla projects, combining semantic HTML (buttons instead of spans), ARIA roles, and manual focus management (capturing activeElement and using setTimeout for focus shifts) is critical to providing a framework-level accessibility experience.
**Action:** Always implement `role="dialog"` and `aria-modal="true"` for modals, and ensure focus is trapped/restored correctly.

## 2025-05-14 - surgical PRs
**Learning:** In this repository, global reformatting generates excessive diff noise that violates the 50-line PR limit.
**Action:** Use targeted edits and `replace_with_git_merge_diff` instead of global formatting tools like `prettier --write .` unless specifically requested.
