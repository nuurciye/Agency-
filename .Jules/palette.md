## 2026-05-20 - Accessible Vanilla Modal Pattern
**Learning:** In vanilla JS projects, implementing a semantic `<button>` for the close trigger, adding ARIA roles (`dialog`, `aria-modal`), and manually managing focus (restoring `activeElement`) provides a significant accessibility boost for minimal code.
**Action:** Always use `<button>` instead of `<span>` for interactive elements and encapsulate focus restoration in `closeModal` functions.
