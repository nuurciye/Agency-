## 2025-05-14 - Modal Focus Management in Vanilla JS
**Learning:** When updating the `display` property of a modal in vanilla JavaScript, immediate `.focus()` calls on child elements often fail because the element isn't yet considered focusable by the browser's rendering engine.
**Action:** Use a short `setTimeout` (e.g., 10ms) after setting `display: block` to ensure the element is correctly focused and accessible to screen readers.
