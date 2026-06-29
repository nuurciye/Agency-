## 2025-05-14 - Accessible Modal Focus Management in Vanilla JS
**Learning:** In vanilla JS projects, implementing a fully accessible modal requires manual focus management: capturing `document.activeElement` before opening, shifting focus into the modal (e.g., to the close button), and restoring focus upon closure. This prevents the "focus trap" where keyboard users lose their place in the DOM.
**Action:** Always pair modal visibility toggles with `lastActiveElement` tracking and `element.focus()` calls to ensure seamless keyboard navigation.
