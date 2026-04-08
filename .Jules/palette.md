## 2025-05-14 - Semantic Button Reset Pattern
**Learning:** In this codebase, the global `button` selector in `styles.css` enforces `width: 100%`. When converting non-semantic elements (like `<span>` close icons) to semantic `<button>` elements, they will expand to full width unless explicitly reset with `width: auto`.
**Action:** Always apply a comprehensive CSS reset (`background: none`, `border: none`, `padding: 0`, `width: auto`) when using `<button>` for icon-only or absolutely positioned controls to maintain visual parity with the original non-semantic design.
