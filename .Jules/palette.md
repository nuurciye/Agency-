## 2025-05-14 - Vanilla JS Modal Focus Management
**Learning:** In vanilla JS projects, shifting focus to a modal element immediately after setting `display: block` can fail because the element might not be "visible" or "focusable" yet according to the browser's render cycle.
**Action:** Use a small `setTimeout` (e.g., 10ms) to ensure the display state change is processed by the browser before calling `.focus()` on modal contents.
