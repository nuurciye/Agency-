## 2026-03-12 - [Contact Form Accessibility]
**Learning:** Forms using only placeholders for identification are inaccessible to screen reader users as they lack a semantic connection between visual cues and input fields.
**Action:** Always implement visually hidden but accessible labels using an `.sr-only` class associated with inputs via `id` and `for` attributes.
