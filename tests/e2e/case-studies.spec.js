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

    await page.locator('footer').scrollIntoViewIfNeeded();
    await expect.poll(() => page.locator('img').evaluateAll((images) =>
      images.filter((image) => !image.complete || image.naturalWidth === 0).length
    )).toBe(0);
  });
}

test('the PHP project renders as a compact case study', async ({ page }) => {
  await page.goto('/projects/token-platform/');

  await expect(page.getByRole('heading', { level: 1, name: 'Token Platform' })).toBeVisible();
  await expect(page.locator('[data-case-summary]')).toBeVisible();
  await expect(page.locator('[data-case-process]')).toBeVisible();
  await expect(page.locator('[data-case-outcome]')).toBeVisible();
});

test('the Burberry case study presents approved process and application visuals', async ({ page }) => {
  await page.goto('/projects/burberry-redesign/');

  const heroTopSpacing = await page.evaluate(() => {
    const header = document.querySelector('.site-header').getBoundingClientRect();
    const backLink = document.querySelector('.case-back').getBoundingClientRect();
    return backLink.top - header.bottom;
  });
  expect(heroTopSpacing).toBeLessThanOrEqual(224);

  const hero = page.locator('[data-burberry-hero] img');
  await expect(hero).toBeVisible();
  await expect(hero).toHaveAttribute('width', '1600');
  await expect(hero).toHaveAttribute('height', '1200');
  await expect(page.locator('[data-burberry-wordmark]')).toHaveText('BURBERRY');
  await expect.poll(() => page.locator('[data-burberry-wordmark]').evaluate((wordmark) =>
    getComputedStyle(wordmark).fontFamily
  )).toContain('Bodoni 72');

  const sketch = page.locator('[data-burberry-sketch] img');
  await expect(sketch).toBeVisible();
  await expect(sketch).toHaveAttribute('loading', 'lazy');

  const applications = page.locator('[data-burberry-applications] img');
  await expect(applications).toHaveCount(3);
  await expect(applications.first()).toHaveAttribute('loading', 'lazy');
  await expect.poll(() => applications.evaluateAll((images) =>
    images.every((image) => getComputedStyle(image).objectFit === 'contain')
  )).toBe(true);
  await expect.poll(() => applications.evaluateAll((images) => images.every((image) => {
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0);
    return context.getImageData(0, 0, 1, 1).data[3] === 0;
  }))).toBe(true);

  const applicationSpacing = await page.locator('.burberry-applications').evaluate((section) =>
    Number.parseFloat(getComputedStyle(section).rowGap)
  );
  expect(applicationSpacing).toBeLessThanOrEqual(64);
  await applications.last().scrollIntoViewIfNeeded();

  await expect.poll(() => page.locator('[data-burberry-visuals] img').evaluateAll((images) =>
    images.every((image) => image.complete && image.naturalWidth > 0 && image.alt.trim().length > 0)
  )).toBe(true);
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
