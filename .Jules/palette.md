# Palette's Journal - CreatorFlow AI

## 2026-05-15 - [Improving Modal Accessibility & Mobile UX]
**Learning:** When converting span-based close icons to semantic buttons, explicit CSS resets (background: none, border: none, padding: 0) are required to avoid inheriting global button styles that cause visual regressions.
**Action:** Always include a CSS reset for icon-only buttons to ensure they remain visually identical to the previous implementation while gaining accessibility benefits.

**Learning:** Mobile responsiveness strategy includes hiding large non-essential visual elements (like .hero-visual) at the 768px breakpoint to eliminate vertical gaps.
**Action:** Audit mobile layouts for excessive white space caused by desktop-only decorative elements.
