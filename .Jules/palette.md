
## 2026-06-01 - Accessible Modals and Forms in Vanilla JS
**Learning:** In vanilla JavaScript projects, robust modal accessibility requires manual focus management (storing and restoring `document.activeElement`) and explicit ARIA roles/attributes to ensure a parity experience for screen reader and keyboard users.
**Action:** Always pair modal visibility toggles with focus shifts to the primary interactive element (like a close button) and implement 'Escape' key listeners for intuitive dismissal.
