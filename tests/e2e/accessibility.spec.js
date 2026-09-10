import { expect, test } from '@playwright/test';

function relativeLuminance(hex) {
  const channels = hex.match(/[\da-f]{2}/gi).map((channel) => Number.parseInt(channel, 16) / 255);
  const [red, green, blue] = channels.map((channel) => (
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  ));

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(first, second) {
  const lighter = Math.max(relativeLuminance(first), relativeLuminance(second));
  const darker = Math.min(relativeLuminance(first), relativeLuminance(second));

  return (lighter + 0.05) / (darker + 0.05);
}

test('design tokens and document language are applied', async ({ page }) => {
  await page.goto('/');

  const tokens = await page.locator('html').evaluate((element) => {
    const styles = getComputedStyle(element);

    return {
      background: styles.getPropertyValue('--color-canvas').trim(),
      ink: styles.getPropertyValue('--color-ink').trim(),
      accent: styles.getPropertyValue('--color-accent').trim()
    };
  });

  expect(tokens).toEqual({
    background: '#f3f0e8',
    ink: '#11110f',
    accent: '#e44727'
  });
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('the sans and editorial fonts load for portfolio copy', async ({ page }) => {
  await page.goto('/');

  const loaded = await page.evaluate(async () => {
    await document.fonts.ready;

    const families = Array.from(document.fonts, (font) => ({
      family: font.family.replaceAll('"', ''),
      status: font.status
    }));

    return {
      sans: families.some(({ family, status }) => family === 'Geist Variable' && status === 'loaded'),
      serif: families.some(({ family, status }) => family === 'Instrument Serif' && status === 'loaded')
    };
  });

  expect(loaded).toEqual({ sans: true, serif: true });
});

test('approved foreground and surface color pairs meet WCAG contrast', async ({ page }) => {
  await page.goto('/');

  const colors = await page.locator('html').evaluate((element) => {
    const styles = getComputedStyle(element);
    const read = (token) => styles.getPropertyValue(token).trim();

    return {
      canvas: read('--color-canvas'),
      ink: read('--color-ink'),
      muted: read('--color-muted'),
      accent: read('--color-accent'),
      accentStrong: read('--color-accent-strong'),
      dark: read('--color-dark'),
      onDark: read('--color-on-dark')
    };
  });

  expect(contrastRatio(colors.ink, colors.canvas)).toBeGreaterThanOrEqual(7);
  expect(contrastRatio(colors.muted, colors.canvas)).toBeGreaterThanOrEqual(4.5);
  expect(contrastRatio(colors.accentStrong, colors.canvas)).toBeGreaterThanOrEqual(4.5);
  expect(contrastRatio(colors.ink, colors.accent)).toBeGreaterThanOrEqual(4.5);
  expect(contrastRatio(colors.onDark, colors.dark)).toBeGreaterThanOrEqual(7);
});

test('the hero heading stays within three lines without horizontal overflow', async ({ page }) => {
  await page.goto('/');

  const layout = await page.locator('h1').evaluate((heading) => {
    const styles = getComputedStyle(heading);
    const lineHeight = Number.parseFloat(styles.lineHeight);
    const lineCount = Math.round(heading.getBoundingClientRect().height / lineHeight);

    return {
      lineCount,
      hasHorizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
    };
  });

  expect(layout.lineCount).toBeLessThanOrEqual(3);
  expect(layout.hasHorizontalOverflow).toBe(false);
});

test('reduced motion keeps content visible without pinned scroll chapters', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
  await expect(page.locator('[data-featured-work]')).toBeVisible();
  await expect(page.locator('[data-profile-intro]')).toBeVisible();
  await expect(page.locator('.pin-spacer')).toHaveCount(0);
  await expect(page.locator('[data-star-fallback]')).toBeVisible();
  await expect(page.locator('[data-star-stage] canvas')).toHaveCount(0);
});

test('the hero provides a stable organic fallback before 3D enhancement', async ({ page }) => {
  await page.goto('/');

  const fallback = page.locator('[data-star-fallback]');
  await expect(fallback).toBeVisible();
  await expect(fallback).toHaveAttribute('src', '/images/organic-star-fallback.webp');
  await expect(fallback).toHaveAttribute('width', '960');
  await expect(fallback).toHaveAttribute('height', '960');

  const isLoaded = await fallback.evaluate((image) => image.complete && image.naturalWidth > 0);
  expect(isLoaded).toBe(true);
});

test('the portfolio remains usable when 3D enhancement is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'deviceMemory', { configurable: true, value: 2 });
  });
  await page.goto('/');

  await expect(page.locator('[data-star-fallback]')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const menuToggle = page.locator('[data-menu-toggle]');
  if (await menuToggle.isVisible()) await menuToggle.click();
  await expect(page.getByRole('navigation')).toBeVisible();
  await expect(page.locator('[data-star-stage] canvas')).toHaveCount(0);
});
