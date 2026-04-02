## 2025-05-15 - [Accessible Modal and Semantic Buttons]
**Learning:** Converting `<a>` and `<span>` elements used for interaction into semantic `<button>` elements is critical for accessibility but requires explicit CSS resets (background, border, padding, width) because global `button` styles often enforce properties like `width: 100%` or specific backgrounds that break the desired UI.
**Action:** Always include a CSS reset for custom button types (like `.footer-btn` or `.close-btn`) to ensure they maintain their intended visual appearance while providing proper semantic roles.
