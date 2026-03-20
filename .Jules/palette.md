## 2026-05-20 - [Accessibility Enhancement for Form and Modal]
**Learning:** Vanilla HTML projects often miss basic accessibility patterns like semantic buttons for close icons and connected labels for form fields, relying instead on placeholders which are insufficient for screen readers.
**Action:** Always check for `<span>` or `<div>` elements with `onclick` and replace them with `<button>`. Use `.sr-only` for labels when the design calls for a "label-less" look.
