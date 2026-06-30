## 2025-05-14 - Accessible Forms and Focus Visibility
**Learning:** Even in minimalist vanilla designs, omitting labels or suppressing default focus indicators significantly degrades accessibility for screen reader and keyboard users. Using `.sr-only` labels provides necessary context without altering the visual design, and `:focus-visible` ensures clear navigation cues only when needed.
**Action:** Always include visually hidden labels for icon-only or placeholder-only inputs and never use `outline: none` without providing a high-contrast alternative.
