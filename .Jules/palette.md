## 2026-02-13 - [Modal Accessibility and Focus Management]
**Learning:** When managing modal focus restoration in vanilla projects, encapsulate the restoration logic within a single `closeModal` function shared by all closing triggers (close button, Escape key, and backdrop clicks) to ensure consistent accessibility behavior.
**Action:** Always capture the `activeElement` before opening a modal and restore it upon closing to maintain keyboard navigation flow.
