import { expect, test } from '@playwright/test';

test('home presents the two featured projects as real case-study links', async ({ page }) => {
  await page.goto('/');

  const cards = page.locator('[data-project-card]');
  await expect(cards).toHaveCount(2);
  await expect(cards.first().getByRole('link')).toHaveAttribute('href', '/projects/lumiere/');
  await expect(cards.first().getByRole('img')).toHaveAccessibleName(/Lumière/i);
});

test('work presents every published project and responds to the language switch', async ({ page }) => {
  await page.goto('/work/');

  await expect(page.locator('[data-project-card]')).toHaveCount(3);
  await page.getByRole('button', { name: 'Nederlands' }).click();
  await expect(page.getByText('Bekijk case study').first()).toBeVisible();
});
