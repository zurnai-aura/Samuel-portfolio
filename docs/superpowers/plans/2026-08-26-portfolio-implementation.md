# Personal Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, bilingual, multi-page personal portfolio that presents Samuel Marquez Castro as a Digital Experience Designer & Developer, with branding and UX/UI case studies at the center.

**Architecture:** A static multi-page Vite site using semantic HTML, modular CSS and vanilla JavaScript ES modules. Shared navigation, localization, project data, motion and 3D behavior are isolated behind small modules; pages remain readable without WebGL and core navigation remains usable when enhanced motion is unavailable.

**Tech Stack:** HTML5, CSS, vanilla JavaScript, Vite, GSAP with ScrollTrigger, Three.js, Vitest, Playwright, Axe Core.

**Spec:** `docs/superpowers/specs/2026-08-26-portfolio-design.md`

## Global Constraints

- Use only HTML, CSS and JavaScript for application code.
- Do not add React, TypeScript, PHP, a database or a CMS.
- Explain Vite, GSAP and Three.js to Samuel when each is introduced.
- English is the default language; Dutch is fully supported.
- French is outside version one, but locale modules must allow later extension.
- Mobile-first layouts must support mobile, tablet and desktop.
- Respect `prefers-reduced-motion` and provide a non-WebGL fallback.
- Use warm light surfaces, near-black typography and warm vermilion accents.
- Use motion only when it supports hierarchy, navigation or storytelling.
- Do not show empty or inactive social links.
- Do not fabricate project metrics, outcomes, client responsibilities or research findings.
- Never commit or push without Samuel's explicit permission.
- Before every proposed commit, report the changed files and propose the exact commit message.
- Push only after separate explicit permission.

## Target File Structure

```text
.
├── .gitignore
├── package.json
├── package-lock.json
├── vite.config.js
├── playwright.config.js
├── index.html
├── work/index.html
├── about/index.html
├── contact/index.html
├── projects/
│   ├── lumiere/index.html
│   ├── burberry-redesign/index.html
│   ├── token-platform/index.html
│   └── youtube-shorts/index.html
├── public/
│   ├── cv/
│   ├── fonts/
│   ├── images/
│   │   ├── profile/
│   │   └── projects/
│   ├── models/
│   └── social/
├── src/
│   ├── css/
│   │   ├── tokens.css
│   │   ├── reset.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   ├── pages.css
│   │   └── motion.css
│   ├── data/projects.js
│   ├── i18n/en.js
│   ├── i18n/nl.js
│   ├── js/main.js
│   ├── js/i18n.js
│   ├── js/navigation.js
│   ├── js/project-renderer.js
│   ├── js/motion-preferences.js
│   ├── js/page-motion.js
│   ├── js/three/organic-star.js
│   └── js/three/star-controller.js
├── tests/
│   ├── unit/i18n.test.js
│   ├── unit/projects.test.js
│   ├── unit/motion-preferences.test.js
│   └── e2e/
│       ├── navigation.spec.js
│       ├── localization.spec.js
│       ├── accessibility.spec.js
│       └── responsive.spec.js
└── docs/
    ├── design-direction.md
    └── superpowers/
```

The initial HTML files are real page entry points for navigation, metadata and graceful fallback. Shared JavaScript enhances them; it does not replace their essential content.

---

### Task 1: Establish the Vite project, test harness and repository exclusions

**Files:**
- Create: `.gitignore`
- Create: `package.json`
- Create: `vite.config.js`
- Create: `playwright.config.js`
- Create: `index.html`
- Create: `src/js/main.js`
- Create: `tests/e2e/navigation.spec.js`

**Interfaces:**
- Produces: npm scripts `dev`, `build`, `preview`, `test`, `test:unit`, `test:e2e`.
- Produces: Vite multi-page input entries used by every later page task.

- [x] **Step 1: Add repository exclusions**

Create `.gitignore` with:

```gitignore
.agents/
.superpowers/
skills-lock.json
node_modules/
dist/
playwright-report/
test-results/
.DS_Store
*.log
```

- [x] **Step 2: Define the package and scripts**

Create `package.json` with exact initial dependencies:

```json
{
  "name": "samuel-portfolio",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "npm run test:unit && npm run test:e2e",
    "test:unit": "vitest run",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "gsap": "^3.13.0",
    "three": "^0.185.1"
  },
  "devDependencies": {
    "@axe-core/playwright": "^4.10.2",
    "@playwright/test": "^1.62.0",
    "vite": "^8.1.0",
    "vitest": "^4.1.0"
  }
}
```

Before installing, verify current compatible versions against official package documentation and update this file only when compatibility requires it. Explain that Vite is the development/build tool and does not change the application languages.

- [x] **Step 3: Install dependencies**

Run: `npm install`

Expected: `package-lock.json` is created and npm exits with code 0. If network access requires approval, request it rather than replacing npm with CDN scripts.

Run: `npx playwright install chromium`

Expected: the Chromium test browser installs successfully. Explain that Playwright uses this browser only for automated quality checks.

- [x] **Step 4: Configure explicit multi-page entries**

Create `vite.config.js`:

```js
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html')
      }
    }
  }
});
```

Add each remaining HTML entry to this input map in the task that creates that page. This keeps every intermediate build valid.

- [x] **Step 5: Add the initial smoke test**

Create `tests/e2e/navigation.spec.js`:

```js
import { expect, test } from '@playwright/test';

test('home page exposes the primary navigation', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Work' })).toBeVisible();
});
```

Create `playwright.config.js`:

```js
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  use: { baseURL: 'http://127.0.0.1:4173' },
  webServer: {
    command: 'npm run build && npm run preview -- --host 127.0.0.1',
    port: 4173,
    reuseExistingServer: !process.env.CI
  },
  projects: [
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-chromium', use: { ...devices['Pixel 7'] } }
  ]
});
```

- [x] **Step 6: Verify the expected initial failure**

Run: `npm run test:e2e -- navigation.spec.js`

Expected: FAIL because the accessible primary navigation does not exist yet.

- [x] **Step 7: Add the minimal semantic shell**

Create `index.html` with a skip link, named primary navigation, `main`, footer and `<script type="module" src="/src/js/main.js"></script>`. Add real links to `/work/`, `/about/` and `/contact/`; do not use `href="#"`.

Create `src/js/main.js` with no behavior beyond a strict module entry:

```js
document.documentElement.classList.add('js');
```

- [x] **Step 8: Verify setup**

Run: `npm run test:e2e -- navigation.spec.js`

Expected: PASS on desktop and mobile Chromium.

Run: `npm run build`

Expected: exit code 0 and `dist/index.html` exists.

- [x] **Step 9: Prepare the Git checkpoint**

Report every changed file and propose: `chore: initialize Vite portfolio foundation`

Do not run `git add`, `git commit` or `git push` until Samuel gives explicit permission. Push requires separate explicit permission.

---

### Task 2: Finalize and encode the visual design tokens

**Files:**
- Create: `src/css/tokens.css`
- Create: `src/css/reset.css`
- Create: `src/css/base.css`
- Modify: `src/js/main.js`
- Modify: `docs/design-direction.md`
- Create: `tests/e2e/accessibility.spec.js`

**Interfaces:**
- Produces CSS custom properties consumed by every component and page.
- Produces font roles `--font-sans` and `--font-serif`.

- [x] **Step 1: Validate the proposed font combination with real copy**

Use Geist as the primary sans-serif and Instrument Serif as the editorial accent. Compare the English and Dutch hero, project title, body paragraph and metadata at mobile and desktop widths. Reject the pair only if Dutch diacritics, available weights or rendering quality fail.

Explain to Samuel that Geist handles interface clarity and Instrument Serif is restricted to short editorial accents.

- [x] **Step 2: Add a failing token contract test**

Create `tests/e2e/accessibility.spec.js`:

```js
import { expect, test } from '@playwright/test';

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
```

- [x] **Step 3: Run the test and confirm failure**

Run: `npm run test:e2e -- accessibility.spec.js`

Expected: FAIL because the CSS custom properties are absent.

- [x] **Step 4: Implement tokens and base styles**

Create `src/css/tokens.css` with:

```css
:root {
  --color-canvas: #f3f0e8;
  --color-surface: #e7e3da;
  --color-ink: #11110f;
  --color-muted: #68645d;
  --color-accent: #e44727;
  --color-accent-strong: #9f2918;
  --color-dark: #151412;
  --color-on-dark: #f7f3eb;
  --font-sans: 'Geist Variable', Arial, sans-serif;
  --font-serif: 'Instrument Serif', Georgia, serif;
  --space-section: clamp(7rem, 14vw, 13rem);
  --page-gutter: clamp(1rem, 3vw, 3rem);
  --content-max: 90rem;
  --reading-max: 44rem;
  --radius-media: 0.75rem;
  --focus-ring: 0 0 0 3px var(--color-canvas), 0 0 0 5px var(--color-accent-strong);
}
```

Install `@fontsource-variable/geist` and `@fontsource/instrument-serif`. Vite copies their WOFF2 assets into the local production build with `font-display: swap`. Use the accent color decoratively and for large text only; use `--color-accent-strong` for small interactive text and focus indicators.

Create a small reset in `reset.css` and mobile-first type rules in `base.css`. Import them from `src/js/main.js` in this order:

```js
import '@fontsource-variable/geist/wght.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '../css/tokens.css';
import '../css/reset.css';
import '../css/base.css';

document.documentElement.classList.add('js');
```

- [x] **Step 5: Update the design reference**

Replace the provisional color and font language in `docs/design-direction.md` with the exact tokens above and the validated Geist/Instrument Serif roles.

- [x] **Step 6: Verify tokens and basic contrast**

Run: `npm run test:e2e -- accessibility.spec.js`

Expected: PASS.

Use a WCAG contrast checker during implementation to verify normal body text, muted text, focus rings and dark-section text. Never use `--color-accent` for normal-size text if it fails 4.5:1.

- [x] **Step 7: Prepare the Git checkpoint**

Report every changed file and propose: `feat: establish portfolio design system`

Wait for explicit commit permission; do not push without separate permission.

---

### Task 3: Build shared navigation, footer and responsive layout primitives

**Files:**
- Create: `src/css/layout.css`
- Create: `src/css/components.css`
- Create: `src/js/navigation.js`
- Modify: `src/js/main.js`
- Modify: all page HTML entry files
- Modify: `tests/e2e/navigation.spec.js`

**Interfaces:**
- Produces: `initNavigation(root = document)`.
- Consumes: CSS design tokens from Task 2.

- [x] **Step 1: Extend navigation tests**

Add tests that the mobile menu opens with a button, moves focus into the menu, closes with Escape and restores focus. Test that the active page uses `aria-current="page"`.

```js
test('mobile menu supports keyboard open and close', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Open menu' });
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});
```

- [x] **Step 2: Verify test failure**

Run: `npm run test:e2e -- navigation.spec.js`

Expected: FAIL because the menu button and behavior do not exist.

- [x] **Step 3: Implement the navigation module**

Create `src/js/navigation.js`:

```js
export function initNavigation(root = document) {
  const toggle = root.querySelector('[data-menu-toggle]');
  const panel = root.querySelector('[data-menu-panel]');
  if (!toggle || !panel) return;

  const close = () => {
    toggle.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    toggle.focus();
  };

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    if (open) panel.querySelector('a')?.focus();
  });

  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) close();
  });
}
```

Import and call `initNavigation()` from `main.js`.

- [x] **Step 4: Add responsive layout and shared chrome**

Create reusable classes for `.site-shell`, `.page-grid`, `.reading-width`, `.section-space`, `.site-header`, `.site-footer`, `.project-grid`, `.skip-link` and visible focus states. Use semantic header, nav, main and footer markup in every HTML entry.

- [x] **Step 5: Verify shared navigation**

Run: `npm run test:e2e -- navigation.spec.js`

Expected: PASS on desktop and mobile projects.

- [ ] **Step 6: Prepare the Git checkpoint**

Propose: `feat: add responsive site navigation and layout`

Wait for explicit permission before committing or pushing.

---

### Task 4: Implement bilingual content and language persistence

**Files:**
- Create: `src/i18n/en.js`
- Create: `src/i18n/nl.js`
- Create: `src/js/i18n.js`
- Create: `tests/unit/i18n.test.js`
- Create: `tests/e2e/localization.spec.js`
- Modify: every HTML entry with `data-i18n` keys
- Modify: `src/js/main.js`

**Interfaces:**
- Produces: `createTranslator({ locales, defaultLocale, storage })`.
- Produces translator methods: `getLocale()`, `setLocale(locale)`, `translate(key)`, `apply(root)`.
- Fallback locale: `en`.

- [x] **Step 1: Write failing unit tests**

Create `tests/unit/i18n.test.js`:

```js
import { describe, expect, it } from 'vitest';
import { createTranslator } from '../../src/js/i18n.js';

const locales = {
  en: { nav: { work: 'Work' } },
  nl: { nav: { work: 'Werk' } }
};

describe('translator', () => {
  it('falls back to English for an unsupported locale', () => {
    const translator = createTranslator({ locales, defaultLocale: 'en' });
    translator.setLocale('fr');
    expect(translator.getLocale()).toBe('en');
    expect(translator.translate('nav.work')).toBe('Work');
  });

  it('returns the key when a translation is missing in all locales', () => {
    const translator = createTranslator({ locales, defaultLocale: 'en' });
    expect(translator.translate('missing.key')).toBe('missing.key');
  });
});
```

- [x] **Step 2: Verify failure**

Run: `npm run test:unit -- i18n.test.js`

Expected: FAIL because `createTranslator` does not exist.

- [x] **Step 3: Implement the translator**

Implement dot-path lookup, English fallback, guarded localStorage access, document `lang` updates and replacement of `[data-i18n]` text. Preserve the current pathname when switching language.

```js
export function createTranslator({ locales, defaultLocale = 'en', storage = globalThis.localStorage } = {}) {
  let locale = defaultLocale;
  const lookup = (source, path) => path.split('.').reduce((value, key) => value?.[key], source);

  return {
    getLocale: () => locale,
    setLocale(nextLocale) {
      locale = Object.hasOwn(locales, nextLocale) ? nextLocale : defaultLocale;
      try { storage?.setItem('portfolio-locale', locale); } catch {}
      return locale;
    },
    translate(key) {
      return lookup(locales[locale], key) ?? lookup(locales[defaultLocale], key) ?? key;
    },
    apply(root = document) {
      root.documentElement?.setAttribute('lang', locale);
      root.querySelectorAll?.('[data-i18n]').forEach((element) => {
        element.textContent = this.translate(element.dataset.i18n);
      });
    }
  };
}
```

- [x] **Step 4: Add complete English and Dutch locale objects**

Define the same key shape in both locale files for navigation, Home, Work, About, Contact, project metadata, actions, accessibility labels and footer copy. Add a unit assertion that recursively compares both key sets.

- [x] **Step 5: Add browser-level locale tests**

Test that switching to Dutch changes `html[lang]`, updates `Work` to `Werk`, persists after reload and retains the current About pathname.

- [x] **Step 6: Verify localization**

Run: `npm run test:unit -- i18n.test.js`

Expected: PASS.

Run: `npm run test:e2e -- localization.spec.js`

Expected: PASS on desktop and mobile Chromium.

- [ ] **Step 7: Prepare the Git checkpoint**

Propose: `feat: add English and Dutch localization`

Wait for explicit permission before committing or pushing.

---

### Task 5: Model project data and render flexible project cards

**Files:**
- Create: `src/data/projects.js`
- Create: `src/js/project-renderer.js`
- Create: `tests/unit/projects.test.js`
- Modify: `work/index.html`
- Modify: `index.html`
- Modify: `src/css/components.css`

**Interfaces:**
- Produces: `projects` array.
- Produces: `getPublishedProjects(projects)`, `getFeaturedProjects(projects)` and `renderProjectCards({ container, projects, locale })`.
- Project shape: `{ slug, year, disciplines, featured, published, order, href, media, copy }`.

- [x] **Step 1: Write failing project-order tests**

```js
import { describe, expect, it } from 'vitest';
import { getFeaturedProjects } from '../../src/js/project-renderer.js';

describe('featured projects', () => {
  it('returns only published featured projects in configured order', () => {
    const input = [
      { slug: 'b', published: true, featured: true, order: 2 },
      { slug: 'hidden', published: false, featured: true, order: 0 },
      { slug: 'a', published: true, featured: true, order: 1 }
    ];
    expect(getFeaturedProjects(input).map(({ slug }) => slug)).toEqual(['a', 'b']);
  });
});
```

- [x] **Step 2: Verify failure**

Run: `npm run test:unit -- projects.test.js`

Expected: FAIL because the project renderer does not exist.

- [x] **Step 3: Implement project data and selectors**

Add the four known projects. Set Lumière and Burberry to `featured: true`; set YouTube to `published: false` until content quality is approved. Do not invent client outcomes or statistics.

- [x] **Step 4: Implement accessible project-card rendering**

Each card must use a real link, localized visible title and discipline, fixed media dimensions, meaningful alt text and a `data-project-card` hook. If media is missing, render an intentional branded neutral media state without a broken image icon.

- [x] **Step 5: Verify data and rendering**

Run: `npm run test:unit -- projects.test.js`

Expected: PASS.

Run: `npm run test:e2e -- navigation.spec.js`

Expected: existing navigation tests remain green.

- [ ] **Step 6: Prepare the Git checkpoint**

Propose: `feat: add flexible portfolio project data`

Wait for explicit permission before committing or pushing.

---

### Task 6: Build Home, Work, About and Contact page content

**Files:**
- Modify: `index.html`
- Modify: `work/index.html`
- Modify: `about/index.html`
- Modify: `contact/index.html`
- Create: `src/css/pages.css`
- Modify: `src/i18n/en.js`
- Modify: `src/i18n/nl.js`
- Create: `tests/e2e/responsive.spec.js`

**Interfaces:**
- Consumes: navigation, translator, project data and project-card renderer.
- Produces stable section hooks used later by GSAP: `[data-hero]`, `[data-featured-work]`, `[data-profile-intro]`, `[data-contact-cta]`.

- [x] **Step 1: Write page-presence and overflow tests**

```js
import { expect, test } from '@playwright/test';

for (const path of ['/', '/work/', '/about/', '/contact/']) {
  test(`${path} has no horizontal overflow`, async ({ page }) => {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow).toBe(false);
  });
}
```

Add assertions for a single visible `h1`, a reachable main landmark and the expected primary CTA on each page.

- [x] **Step 2: Verify failure**

Run: `npm run test:e2e -- responsive.spec.js`

Expected: FAIL for missing pages or required content.

- [x] **Step 3: Implement Home in the approved AIDA flow**

- Attention: position, name and a fallback-first 3D stage.
- Interest: featured work.
- Desire: short profile statement and process-led project storytelling.
- Action: high-contrast contact CTA and footer.

Keep the hero heading within two to three lines at target widths and do not add stats, pill tags or decorative badges.

- [x] **Step 4: Implement Work, About and Contact**

Use real known content only. About includes a reserved portrait figure and CV link that stays hidden until actual files are supplied. Contact uses an obfuscated visible email approach only if it remains keyboard- and copy-friendly; otherwise use a direct `mailto:` link.

- [x] **Step 5: Verify layout and semantics**

Run: `npm run test:e2e -- responsive.spec.js`

Expected: PASS on desktop and mobile Chromium.

Run: `npm run build`

Expected: exit code 0.

- [x] **Step 6: Present the static pages for Samuel's visual checkpoint**

Review desktop, tablet and mobile before introducing animation. Obtain approval for hierarchy and content order.

- [x] **Step 7: Prepare the Git checkpoint**

Propose: `feat: build core portfolio pages`

Wait for explicit permission before committing or pushing.

---

### Task 7: Build reusable case-study pages

**Files:**
- Modify: all `projects/*/index.html`
- Modify: `src/data/projects.js`
- Modify: `src/css/pages.css`
- Create: `tests/e2e/case-studies.spec.js`

**Interfaces:**
- Consumes: localized project data.
- Produces shared hooks: `[data-case-hero]`, `[data-case-summary]`, `[data-case-process]`, `[data-case-outcome]`, `[data-next-project]`.

- [x] **Step 1: Write failing case-study tests**

Test Lumière and Burberry for one `h1`, role/discipline/year metadata, process content, valid next-project navigation and no broken images. Test that the PHP and YouTube routes render a compact case or an intentional unpublished state rather than a broken page.

- [x] **Step 2: Verify failure**

Run: `npm run test:e2e -- case-studies.spec.js`

Expected: FAIL because case pages are not implemented.

- [x] **Step 3: Implement the case-study structure**

Use semantic sections and figures. Preserve the sequence: introduction, summary, context, research, process, design decisions, result, reflection, next project. Omit irrelevant sections per project rather than filling them with generic copy.

- [x] **Step 4: Add verified initial content**

For Lumière, include clearly labeled reserved media slots until Samuel supplies approved exports; text must reflect the known research, personas, user flows, low-/mid-/high-fidelity work and clickable prototype. For Burberry, reflect research, sketches, logo decisions, color and final applications. Clearly state that Lumière's brand identity was pre-existing.

- [x] **Step 5: Verify case studies**

Run: `npm run test:e2e -- case-studies.spec.js`

Expected: PASS.

Run: `npm run build`

Expected: exit code 0.

- [x] **Step 6: Prepare the Git checkpoint**

Propose: `feat: add reusable portfolio case studies`

Wait for explicit permission before committing or pushing.

---

### Task 8: Add reduced-motion-aware GSAP motion and page transitions

**Files:**
- Create: `src/js/motion-preferences.js`
- Create: `src/js/page-motion.js`
- Create: `src/css/motion.css`
- Create: `tests/unit/motion-preferences.test.js`
- Modify: `src/js/main.js`
- Modify: `tests/e2e/accessibility.spec.js`

**Interfaces:**
- Produces: `getMotionPreference(matchMedia) -> { reduce: boolean, finePointer: boolean }`.
- Produces: `initPageMotion({ root, gsap, ScrollTrigger, preferences }) -> cleanup()`.

- [x] **Step 1: Write failing preference tests**

```js
import { expect, it } from 'vitest';
import { getMotionPreference } from '../../src/js/motion-preferences.js';

it('reports reduced motion and disables pointer enhancements', () => {
  const matchMedia = (query) => ({ matches: query.includes('prefers-reduced-motion') });
  expect(getMotionPreference(matchMedia)).toEqual({ reduce: true, finePointer: false });
});
```

- [x] **Step 2: Verify failure**

Run: `npm run test:unit -- motion-preferences.test.js`

Expected: FAIL because the module does not exist.

- [x] **Step 3: Implement motion preferences and GSAP lifecycle**

Register ScrollTrigger once. Use `gsap.context()` per page and return a cleanup function that reverts context and kills only triggers created by this module. Do not globally kill unrelated animations.

- [x] **Step 4: Add approved motion patterns**

- Hero copy reveal without blocking initial reading.
- Project image scale from approximately `0.96` to `1`.
- Keep the featured-project heading in normal document flow so it never overlaps later content.
- Lightweight parallax for eligible media.
- Underline/arrow hover responses using CSS for simple interactions.
- Case pages use opacity/position reveals only; no aggressive pinning.

- [x] **Step 5: Add reduced-motion E2E coverage**

Use `page.emulateMedia({ reducedMotion: 'reduce' })`; assert the page has no active pinned spacer and content is visible immediately.

- [x] **Step 6: Verify motion behavior**

Run: `npm run test:unit -- motion-preferences.test.js`

Expected: PASS.

Run: `npm run test:e2e -- accessibility.spec.js`

Expected: PASS in normal and reduced-motion contexts.

- [x] **Step 7: Prepare the Git checkpoint**

Propose: `feat: add accessible portfolio motion system`

Wait for explicit permission before committing or pushing.

---

### Task 9: Implement the organic star Three.js experience and fallback

**Files:**
- Create: `src/js/three/organic-star.js`
- Create: `src/js/three/star-controller.js`
- Create: `public/images/organic-star-fallback.webp`
- Modify: `index.html`
- Modify: `src/js/main.js`
- Modify: `src/css/components.css`
- Modify: `tests/e2e/accessibility.spec.js`

**Interfaces:**
- Produces: `createOrganicStar({ canvas, mobile }) -> { mesh, scene, camera, renderer, resize(), render(), dispose() }`.
- Produces: `initStarController({ container, preferences }) -> Promise<cleanup>`.

- [x] **Step 1: Add fallback-first E2E tests**

Assert that the hero contains a meaningful fallback image before enhancement. Add a test that blocks the Three.js module request and confirms the hero and navigation remain usable.

- [x] **Step 2: Verify failure**

Run: `npm run test:e2e -- accessibility.spec.js`

Expected: FAIL because the fallback and controller are absent.

- [x] **Step 3: Create the organic geometry**

Build a rounded star-like mesh procedurally from a radial profile, smooth its normals and deform vertices with a restrained sinusoidal S-curve. Use a matte material and at most two lights. Keep renderer pixel ratio capped at `Math.min(devicePixelRatio, 1.5)`.

- [x] **Step 4: Implement progressive loading and lifecycle**

Only dynamically import Three.js when all conditions pass: the hero is near the viewport, reduced motion is off, WebGL is available and device memory is not known to be severely constrained. Dispose geometry, material, renderer and observers during cleanup.

- [x] **Step 5: Connect restrained interaction**

Scroll controls slow rotation and deformation. Fine-pointer cursor input may add a small eased tilt. Mobile uses scroll-only movement with lower segment counts. No interaction may capture scrolling or pointer clicks.

- [x] **Step 6: Verify failure tolerance and performance**

Run: `npm run test:e2e -- accessibility.spec.js`

Expected: PASS with Three.js available and blocked.

Inspect memory after navigation away and back; confirm canvases do not accumulate and animation frames stop after cleanup.

- [ ] **Step 7: Present the 3D checkpoint**

Show desktop and mobile variants to Samuel. Confirm the object feels organic, soft and complementary before proceeding.

- [ ] **Step 8: Prepare the Git checkpoint**

Propose: `feat: add organic portfolio hero sculpture`

Wait for explicit permission before committing or pushing.

---

### Task 10: Integrate final project assets, CV, portrait and metadata

**Files:**
- Add approved files under: `public/images/profile/`, `public/images/projects/`, `public/cv/`, `public/social/`
- Modify: all page HTML metadata
- Modify: `src/data/projects.js`
- Modify: `src/i18n/en.js`
- Modify: `src/i18n/nl.js`
- Create: `tests/e2e/metadata.spec.js`

**Interfaces:**
- Consumes only user-approved source material.
- Produces final responsive media references and page metadata.

- [ ] **Step 1: Inventory user-supplied assets**

Record each source's project, rights/ownership, language, intended section, crop needs and export resolution. Do not download client-owned imagery from unrelated websites as a substitute.

- [ ] **Step 2: Create optimized derivatives**

Generate AVIF/WebP plus a fallback format where browser support requires it. Preserve originals outside the served asset path. Use descriptive filenames and explicit width/height attributes.

- [ ] **Step 3: Add the portrait and CV safely**

Use a professional portrait only on About. Review the public CV for address, birth date, private telephone number and other unnecessary personal data before linking it.

- [ ] **Step 4: Add page metadata tests**

For every public page, assert a unique non-empty title, meta description, canonical URL strategy, Open Graph title/image and exactly one `h1`.

- [ ] **Step 5: Verify final content integration**

Run: `npm run test:e2e -- metadata.spec.js`

Expected: PASS.

Run: `npm run build`

Expected: exit code 0 with no unresolved asset warnings.

- [ ] **Step 6: Prepare the Git checkpoint**

Propose: `content: add portfolio projects and profile assets`

Wait for explicit permission before committing or pushing.

---

### Task 11: Audit accessibility, responsiveness, performance and browser quality

**Files:**
- Modify: implementation files identified by audit results
- Modify: `tests/e2e/accessibility.spec.js`
- Modify: `tests/e2e/responsive.spec.js`
- Create: `docs/qa-report.md`

**Interfaces:**
- Produces a verified production build and written audit record.

- [ ] **Step 1: Run the complete automated suite**

Run: `npm test`

Expected: all Vitest and Playwright tests pass with zero failures.

- [ ] **Step 2: Run Axe on every public route**

Use `@axe-core/playwright` with WCAG 2.2 A/AA tags. Fail the test on serious or critical violations and document justified lower-impact findings rather than suppressing them silently.

- [ ] **Step 3: Audit representative viewports**

Check at minimum 360×800, 768×1024, 1024×768 and 1440×900. Verify navigation, hero line count, project media, case-study reading width, language switch and footer. Confirm no horizontal overflow.

- [ ] **Step 4: Run the web-design-guidelines audit**

Read and apply the installed `web-design-guidelines` skill to the finished implementation. Record each finding, affected file and resolution in `docs/qa-report.md`.

- [ ] **Step 5: Inspect performance**

Run Lighthouse against the production preview. Investigate any major regression in Largest Contentful Paint, Cumulative Layout Shift, Interaction to Next Paint or JavaScript weight. Prioritize removal or deferral of non-essential 3D/motion work over hiding metrics.

- [ ] **Step 6: Fix findings and rerun verification**

Run: `npm test && npm run build`

Expected: exit code 0, zero failing tests and a successful production build.

- [ ] **Step 7: Present the final review**

Show desktop, tablet and mobile results, the QA report, known limitations and the exact production verification output to Samuel.

- [ ] **Step 8: Prepare the final Git checkpoint**

Report all final changes and propose: `feat: complete responsive personal portfolio`

Wait for explicit commit permission. After a permitted commit, request separate explicit permission before any `git push`.

---

### Task 12: Decide hosting and prepare deployment without publishing prematurely

**Files:**
- Create or modify deployment configuration only after the hosting target is chosen
- Modify: `README.md`

**Interfaces:**
- Consumes: verified `dist/` output from Task 11.
- Produces: documented build and deployment instructions for the chosen host.

- [ ] **Step 1: Compare hosting options with Samuel**

Compare GitHub Pages, Cloudflare Pages, Netlify and another option only if it materially fits the requirements. Evaluate custom-domain support, HTTPS, Vite multi-page routing, deployment workflow and cost.

- [ ] **Step 2: Document the selected workflow**

Add exact local setup, `npm run dev`, `npm test`, `npm run build` and deployment steps to `README.md`. Do not publish while merely documenting.

- [ ] **Step 3: Verify the host-specific preview**

Deploy to a preview or local host-equivalent environment only after explicit authorization. Verify direct navigation to nested pages, asset paths, language persistence and metadata.

- [ ] **Step 4: Request production authorization**

Summarize the destination, branch, build output and public URL behavior. Publish or push only after Samuel explicitly approves that exact action.
