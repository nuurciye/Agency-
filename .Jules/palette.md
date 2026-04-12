## 2026-04-12 - Improving Modal Accessibility and Keyboard UX

**Learning:** When implementing modals in vanilla JavaScript projects, focus management is often overlooked. Simply showing/hiding a `div` is insufficient for accessibility; focus must be explicitly trapped or directed to ensure screen reader and keyboard users can navigate the modal and return to their previous context. Additionally, icon-only controls (like a '×' close button) must be semantic `<button>` elements with clear `aria-label` attributes, as `<span>` elements with `onclick` are not discoverable by keyboard users in the natural tab order.

**Action:** Always implement a 'focus sandwich' pattern: store `activeElement` before opening, focus the primary control (often the close button or first input) upon opening, and restore focus to the stored element upon closing. Ensure all decorative elements are hidden from screen readers using `aria-hidden="true"`.
