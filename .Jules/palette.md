
## 2025-05-14 - [Modal Focus Management & Accessible Forms]
**Learning:** In vanilla JS projects, manual focus management is critical for accessibility. Storing the 'lastActiveElement' before opening a modal and restoring it on close prevents keyboard users from losing their place. Pairing visually hidden labels (.sr-only) with placeholders maintains design aesthetics while satisfying screen reader requirements.
**Action:** Always implement focus traps (or at least start/end focus shifts) for modals and ensure every input has a linked label, even if visually hidden.
