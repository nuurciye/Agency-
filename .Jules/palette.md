## 2025-05-15 - [Accessible Modal Focus & Reset Patterns]

**Learning:** In projects with aggressive global button styles (e.g., `width: 100%`), converting icon-only elements (like modal close "X") to semantic buttons requires explicit resets and specific sizing (40x40px minimum tap target) to prevent layout distortion and ensure `:focus-visible` rings are centered and clearly visible.
**Action:** Always check global button selectors before semantic conversions; apply flex centering and fixed dimensions to icon buttons to preserve intent while gaining accessibility.
