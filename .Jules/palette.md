## 2026-05-20 - Accessible Modal Focus Management
**Learning:** In vanilla JavaScript projects, manual focus management is essential for modal accessibility. Storing the `lastActiveElement` and restoring it on close, combined with an immediate (or slightly delayed) focus shift to the primary modal action (like the close button), ensures a seamless experience for keyboard and screen reader users.
**Action:** Always implement a `lastActiveElement` pattern when creating custom modal or overlay components to maintain focus parity.
