## 2026-05-06 - Modal Accessibility and Focus Management
**Learning:** Users navigating by keyboard often get stuck in modals if focus isn't managed (shifting to the modal on open and restoring it on close) and if the 'Escape' key isn't supported for closure.
**Action:** Always use semantic buttons for close controls, implement focus traps or focus management logic, and ensure global keyboard listeners handle common modal interactions like 'Escape'.
