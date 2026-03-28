## 2025-05-15 - Accessible Modal Pattern
**Learning:** In this codebase, a broad `button` CSS selector is used which applies heavy styling (padding, background, 100% width) to all buttons. When converting non-semantic elements (like `<span>` close icons) to semantic `<button>` elements for accessibility, it is critical to explicitly reset these styles to avoid visual regressions.

**Action:** When adding icon-only buttons or small interactive elements using the `<button>` tag, always include a CSS reset for `background`, `border`, `padding`, and `width: auto` to bypass the global button styles. Use `:focus-visible` to ensure high-contrast focus indicators for keyboard users without affecting mouse users.
