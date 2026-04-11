## 2025-05-14 - Modal Accessibility and Focus Management
**Learning:** In this vanilla CSS environment, global selector styling for `button` enforces `width: 100%`, which breaks the layout of icon-based buttons (like modal close buttons) if converted from non-semantic elements like `span`.
**Action:** When introducing semantic buttons for icons or small controls, always include an explicit reset for `width: auto`, `background: none`, and `padding: 0` to override global button defaults.
