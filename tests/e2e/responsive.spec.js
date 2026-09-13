import { expect, test } from '@playwright/test';

const pages = [
  { path: '/', cta: '[data-contact-cta] a[href="/contact/"]' },
  { path: '/work/', cta: 'a[href="/projects/lumiere/"]' },
  { path: '/about/', cta: '[data-contact-cta] a[href="/contact/"]' },
  { path: '/contact/', cta: 'a[href="mailto:samuelmarquezcastro14@gmail.com"]' }
];

for (const { path, cta } of pages) {
  test(`${path} has a usable page structure without horizontal overflow`, async ({ page }) => {
    await page.goto(path);

    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator(cta).first()).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(() => (
      document.documentElement.scrollWidth > document.documentElement.clientWidth
    ));
    expect(hasHorizontalOverflow).toBe(false);
  });
}

test('home exposes stable storytelling hooks', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('[data-hero]')).toBeVisible();
  await expect(page.locator('[data-featured-work]')).toBeVisible();
  await expect(page.locator('[data-profile-intro]')).toBeVisible();
  await expect(page.locator('[data-contact-cta]')).toBeVisible();
});

test('the Selected Work heading stays in normal document flow', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'enhanced');

  await expect(page.locator('[data-featured-work] .pin-spacer')).toHaveCount(0);
  await expect(page.locator('[data-featured-work] .section-heading')).toHaveCSS('position', 'static');
});

test('home hero reveals the positioning statement through a scroll chapter', async ({ page }) => {
  await page.goto('/');

  const hero = page.locator('[data-hero-sequence]');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Designer & Developer');
  await expect(hero).toBeVisible();

  const dimensions = await hero.evaluate((element) => ({
    heroHeight: element.getBoundingClientRect().height,
    viewportHeight: window.innerHeight
  }));
  expect(dimensions.heroHeight).toBeGreaterThan(dimensions.viewportHeight * 1.5);

  await hero.evaluate((element) => {
    window.scrollTo(0, element.offsetTop + element.offsetHeight - window.innerHeight);
  });

  await expect(page.locator('[data-hero-message]')).toBeVisible();
  await expect(page.locator('[data-hero-message] a')).toHaveCount(2);
});

test('the hero sculpture is fully contained before scrolling', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, 0));

  const bounds = await page.locator('[data-hero-object]').evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return {
      top: rect.top,
      right: rect.right,
      bottom: rect.bottom,
      left: rect.left,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight
    };
  });

  expect(bounds.top).toBeGreaterThanOrEqual(0);
  expect(bounds.left).toBeGreaterThanOrEqual(0);
  expect(bounds.right).toBeLessThanOrEqual(bounds.viewportWidth);
  expect(bounds.bottom).toBeLessThanOrEqual(bounds.viewportHeight);
});

test('the core pages remain free of horizontal overflow at tablet width', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });

  for (const { path } of pages) {
    await page.goto(path);
    const hasHorizontalOverflow = await page.evaluate(() => (
      document.documentElement.scrollWidth > document.documentElement.clientWidth
    ));
    expect(hasHorizontalOverflow, `${path} overflows at tablet width`).toBe(false);
  }
});

test('About does not expose a CV download before a real file is supplied', async ({ page }) => {
  await page.goto('/about/');

  await expect(page.locator('a[download]')).toHaveCount(0);
});

test('About presents Samuel as a multidisciplinary designer and developer', async ({ page }) => {
  await page.goto('/about/');

  await expect(page.locator('[data-about-story]')).toBeVisible();
  await expect(page.locator('[data-about-skills] li')).toHaveCount(6);
  await expect(page.locator('[data-cv-status]')).toHaveText('CV coming soon');
  await expect(page.locator('[data-portrait-placeholder]')).toHaveAttribute('aria-label', /temporary portrait/i);
});

test('the complete About introduction fits in the initial desktop viewport', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/about/');

  const bounds = await page.locator('[data-profile-intro]').evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return { top: rect.top, bottom: rect.bottom, viewportHeight: window.innerHeight };
  });

  expect(bounds.top).toBeGreaterThanOrEqual(0);
  expect(bounds.bottom).toBeLessThanOrEqual(bounds.viewportHeight);
});

test('Contact offers a direct email route without publishing unfinished social links', async ({ page }) => {
  await page.goto('/contact/');

  await expect(page.locator('[data-availability]')).toBeVisible();
  await expect(page.locator('[data-contact-options]')).toBeVisible();
  await expect(page.locator('[data-social-status]')).toHaveCount(3);
  await expect(page.locator('[data-social-status] a')).toHaveCount(0);
  await expect(page.locator('[data-form-status]')).toHaveText('Contact form planned');
  await expect(page.locator('a[href="mailto:samuelmarquezcastro14@gmail.com"]')).toBeVisible();
});
