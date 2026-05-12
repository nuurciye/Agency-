## 2025-05-14 - Modal Focus Management and Targeted Edits
**Learning:** In vanilla JavaScript projects with strict PR line limits, global reformatting creates excessive diff noise. Implementing accessible modals requires not just ARIA roles but active focus management (restoration and initial focus shift) to ensure a seamless keyboard experience.
**Action:** Use targeted edits instead of global formatting tools. Always store the last active element before opening a modal and restore it on close to maintain user context.
