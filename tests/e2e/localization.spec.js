import { expect, test } from '@playwright/test';

test('switching to Dutch updates the page and persists after reload', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await page.getByRole('button', { name: 'Nederlands' }).click();

  await expect(page.locator('html')).toHaveAttribute('lang', 'nl');
  const menuToggle = page.locator('[data-menu-toggle]');
  await menuToggle.click();
  await expect(menuToggle).toHaveAccessibleName('Sluit menu');
  await page.keyboard.press('Escape');

  await page.reload();

  await expect(page.locator('html')).toHaveAttribute('lang', 'nl');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.getByRole('navigation', { name: 'Primary' })
    .getByRole('link', { name: 'Werk', exact: true })).toBeVisible();
});

test('switching language preserves the current pathname', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.history.pushState({}, '', '/about/'));

  await page.getByRole('button', { name: 'Nederlands' }).click();

  await expect(page).toHaveURL(/\/about\/$/);
});
