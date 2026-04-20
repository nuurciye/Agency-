## 2026-05-15 - [Accessible Focus Indicators]
**Learning:** For dark-themed high-contrast UIs like CreatorFlow, standard browser focus rings often lack sufficient contrast or clash with the design. Using a custom `:focus-visible` style with a secondary accent color (`var(--accent-secondary)`) and `outline-offset` provides clear navigation cues for keyboard users without affecting mouse-driven visual aesthetics.
**Action:** Always implement `:focus-visible` with `outline: 2px solid var(--accent-secondary)` and `outline-offset: 2px` for all interactive elements in this design system.
