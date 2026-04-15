## 2026-05-15 - Global Selector Side Effects on Semantic Elements
**Learning:** In projects with aggressive global element selectors (e.g., `button { width: 100% }`), converting non-semantic elements like spans to semantic buttons can cause unexpected layout breakages.
**Action:** Always include CSS resets (background, border, width, padding) when introducing small interactive buttons to ensure they don't inherit global "action button" styles.

## 2026-05-15 - Headless Focus-Visible Verification
**Learning:** Programmatically calling `.focus()` in Playwright doesn't always trigger `:focus-visible` styles in headless mode, which can lead to false negatives during visual verification.
**Action:** Use `page.keyboard.press('Tab')` to simulate real user keyboard interaction when verifying focus rings and accessibility indicators.
