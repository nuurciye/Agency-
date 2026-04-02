import { test, expect } from '@playwright/test';
import path from 'path';

const fileUrl = `file://${path.resolve('index.html')}`;

test.describe('Modal Accessibility and Interaction', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(fileUrl);
  });

  test('modal should have correct ARIA attributes', async ({ page }) => {
    const modal = page.locator('#legalModal');
    await expect(modal).toHaveAttribute('role', 'dialog');
    await expect(modal).toHaveAttribute('aria-modal', 'true');
    await expect(modal).toHaveAttribute('aria-labelledby', 'modalTitle');
  });

  test('footer buttons should open modal and manage focus', async ({ page }) => {
    const termsBtn = page.locator('.footer-btn', { hasText: 'Terms' });
    await termsBtn.focus();
    await termsBtn.click();

    const modal = page.locator('#legalModal');
    await expect(modal).toBeVisible();

    const closeBtn = modal.locator('.close-btn');
    await expect(closeBtn).toBeFocused();

    await closeBtn.click();
    await expect(modal).not.toBeVisible();
    await expect(termsBtn).toBeFocused();
  });

  test('Escape key should close modal', async ({ page }) => {
    const privacyBtn = page.locator('.footer-btn', { hasText: 'Privacy' });
    await privacyBtn.click();

    const modal = page.locator('#legalModal');
    await expect(modal).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(modal).not.toBeVisible();
    await expect(privacyBtn).toBeFocused();
  });

  test('close button should have aria-label', async ({ page }) => {
    const closeBtn = page.locator('.close-btn');
    await expect(closeBtn).toHaveAttribute('aria-label', 'Close modal');
  });
});
