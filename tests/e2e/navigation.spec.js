import { expect, test } from '@playwright/test';

test('home page exposes the primary navigation', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Work' })).toBeVisible();
});
