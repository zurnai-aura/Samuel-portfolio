import { expect, test } from '@playwright/test';

test('home page exposes the primary navigation', async ({ page }) => {
  await page.goto('/');
  const navigation = page.locator('nav[aria-label="Primary"]');
  await expect(navigation).toBeAttached();
  await expect(navigation.locator('a[href="/work/"]')).toBeAttached();
});

test('home link identifies the current page', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('link', { name: 'Samuel Marquez Castro, home' }))
    .toHaveAttribute('aria-current', 'page');
});

test('mobile menu supports keyboard open and close', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const toggle = page.getByRole('button', { name: /menu/i });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();

  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('navigation', { name: 'Primary' })
    .getByRole('link', { name: 'Work', exact: true })).toBeFocused();

  await page.keyboard.press('Escape');

  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});
