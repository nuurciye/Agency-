## 2025-05-14 - Modal Focus Management & Visible Focus Indicator Persistence

**Learning:** In vanilla JavaScript environments where elements are toggled between `display: none` and `display: block`, programmatic `.focus()` calls fail if executed immediately because the element is not yet considered focusable by the browser's layout engine. Additionally, site-wide accessibility improvements like `:focus-visible` rings often conflict with legacy CSS resets (e.g., `outline: none` on inputs), requiring high-specificity overrides.

**Action:** Always wrap post-visibility focus shifts in a short `setTimeout` (10ms+) to ensure the DOM is ready. When implementing site-wide focus indicators in a brownfield project, use `!important` on the `:focus-visible` rule to guarantee consistent visibility across all interactive components without hunting down every legacy `outline: none` declaration.
