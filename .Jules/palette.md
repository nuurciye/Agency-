
## 2026-04-02 - Modal Accessibility & Button Semantic Refactoring
**Learning:** In this vanilla CSS codebase, a global `button` selector enforces `width: 100%`. When refactoring inline elements (like footer links or span-based close icons) to semantic `button` elements, explicit CSS resets for `width`, `background`, and `padding` are required to prevent layout breakage.
**Action:** Always check global button styles before refactoring interactive elements to semantic buttons; apply a reset class or specific overrides to maintain visual consistency.
