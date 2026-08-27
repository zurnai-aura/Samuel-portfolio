import { expect, test } from '@playwright/test';

const publishedCases = [
  {
    path: '/projects/lumiere/',
    title: 'Lumière Cinema App',
    nextPath: '/projects/burberry-redesign/'
  },
  {
    path: '/projects/burberry-redesign/',
    title: 'Burberry Logo Redesign',
    nextPath: '/projects/token-platform/'
  }
];

for (const project of publishedCases) {
  test(`${project.title} presents a complete case-study narrative`, async ({ page }) => {
    await page.goto(project.path);

    await expect(page.getByRole('heading', { level: 1, name: project.title })).toBeVisible();
    await expect(page.locator('[data-case-summary]')).toBeVisible();
    await expect(page.locator('[data-case-process]')).toBeVisible();
    await expect(page.locator('[data-case-outcome]')).toBeVisible();
    await expect(page.locator('[data-case-meta] > div')).toHaveCount(3);

    const nextProject = page.locator('[data-next-project]');
    await expect(nextProject).toHaveAttribute('href', project.nextPath);

    const brokenImages = await page.locator('img').evaluateAll((images) =>
      images.filter((image) => !image.complete || image.naturalWidth === 0).length
    );
    expect(brokenImages).toBe(0);
  });
}

test('the PHP project renders as a compact case study', async ({ page }) => {
  await page.goto('/projects/token-platform/');

  await expect(page.getByRole('heading', { level: 1, name: 'Token Platform' })).toBeVisible();
  await expect(page.locator('[data-case-summary]')).toBeVisible();
  await expect(page.locator('[data-case-process]')).toBeVisible();
  await expect(page.locator('[data-case-outcome]')).toBeVisible();
});

test('process cards align with every edge of the process grid', async ({ page }) => {
  await page.goto('/projects/lumiere/');

  const alignment = await page.locator('.case-process__grid').evaluate((grid) => {
    const gridLeft = grid.getBoundingClientRect().left;
    const cardLefts = [...grid.children].map((card) => card.getBoundingClientRect().left);

    return {
      paddingInlineStart: getComputedStyle(grid).paddingInlineStart,
      firstCardOffset: Math.round(cardLefts[0] - gridLeft),
      thirdCardOffset: Math.round(cardLefts[2] - gridLeft)
    };
  });

  expect(alignment).toEqual({
    paddingInlineStart: '0px',
    firstCardOffset: 1,
    thirdCardOffset: 1
  });
});

test('the YouTube project has an intentional unpublished state', async ({ page }) => {
  await page.goto('/projects/youtube-shorts/');

  await expect(page.getByRole('heading', { level: 1, name: 'YouTube Shorts' })).toBeVisible();
  await expect(page.locator('[data-unpublished-project]')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Back to work' })).toHaveAttribute('href', '/work/');
});
