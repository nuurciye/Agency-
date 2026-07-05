## 2025-05-14 - Accessible Modal Pattern in Vanilla JS
**Learning:** In vanilla JS projects, a framework-level accessible modal experience requires a combination of semantic HTML (<button> instead of <span>), ARIA roles (role="dialog", aria-modal="true"), and explicit focus management (capturing activeElement, using setTimeout for focus shifts, and restoring focus).
**Action:** Always implement this three-pillar approach (Structure, Roles, Focus) for any modal or overlay components in framework-less environments.
