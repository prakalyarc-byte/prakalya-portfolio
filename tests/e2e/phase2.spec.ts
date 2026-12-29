import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { graphNodes } from '../../src/lib/graph';

const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
async function settleAtlas(page: import('@playwright/test').Page) {
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.atlas-world')).toHaveAttribute('data-ready', 'true');
  await page.waitForFunction(
    () =>
      !document
        .querySelector('.atlas-world')
        ?.getAnimations({ subtree: true })
        .some((a) => a.constructor.name === 'CSSTransition'),
  );
}

test('Atlas search, categories, expansion, pan, zoom, reset and keyboard access', async ({
  page,
}) => {
  await page.goto('/connections');
  await settleAtlas(page);
  await page.getByRole('button', { name: 'All nodes', exact: true }).click();
  await expect(page.locator('.atlas-node')).toHaveCount(graphNodes.length);
  await page.getByRole('button', { name: 'Zoom graph in', exact: true }).click();
  await expect(page.getByLabel('Graph zoom')).toHaveText('115%');
  await page.getByRole('region', { name: 'Engineering Atlas interactive map' }).focus();
  await page.keyboard.press('ArrowRight');
  expect(await page.locator('.atlas-canvas').evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  await page.getByRole('button', { name: 'Reset graph view' }).click();
  await expect(page.getByLabel('Graph zoom')).toHaveText('100%');
  await page.getByLabel('Filter Atlas by category').selectOption('backend');
  await page.locator('.atlas-node').getByText('Spring Boot', { exact: true }).click();
  await expect(page.locator('.atlas-inspector h2')).toHaveText('Spring Boot');
  await expect(page.locator('.atlas-inspector')).toContainText('Campus Marketplace');
  await page.getByRole('textbox', { name: 'Search engineering graph' }).fill('Python');
  await page
    .locator('.graph-text-list')
    .getByRole('button', { name: 'Python', exact: true })
    .click();
  await expect(page.locator('.atlas-inspector')).toContainText('connects 3 reviewed projects');
  await page.locator('.atlas-node.selected').focus();
  await page.keyboard.press('ArrowLeft');
  expect(await page.locator('.atlas-world button:focus').count()).toBe(1);
});

test('Atlas measured labels and panels remain separate and bounded at every required width', async ({
  page,
}) => {
  test.setTimeout(180000);
  await page.goto('/connections');
  await page.getByRole('button', { name: 'All nodes', exact: true }).click();
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await settleAtlas(page);
    await expect(async () => {
      const result = await page.evaluate(() => {
        const nodes = [
          ...document.querySelectorAll('.atlas-node > span:last-child,.atlas-category-heading'),
        ].map((el) => {
          const b = el.getBoundingClientRect();
          return { label: el.textContent, x: b.x, y: b.y, w: b.width, h: b.height };
        });
        const collisions = nodes.flatMap((a, i) =>
          nodes
            .slice(i + 1)
            .filter(
              (b) =>
                a.x < b.x + b.w - 1 &&
                a.x + a.w > b.x + 1 &&
                a.y < b.y + b.h - 1 &&
                a.y + a.h > b.y + 1,
            )
            .map((b) => [a.label, b.label]),
        );
        const panel = document.querySelector('.atlas-inspector')!.getBoundingClientRect();
        return {
          collisions,
          overflow: document.documentElement.scrollWidth > innerWidth + 1,
          panelInside: panel.left >= 0 && panel.right <= innerWidth + 1,
        };
      });
      expect(result, `${width}px`).toEqual({ collisions: [], overflow: false, panelInside: true });
    }).toPass({ timeout: 10000 });
  }
});

test('Atlas focused views match reviewed visual baselines in both themes', async ({ page }) => {
  test.setTimeout(120000);
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/connections');
    await settleAtlas(page);
    for (const theme of ['light', 'dark']) {
      if (theme === 'dark') {
        await page.getByRole('button', { name: 'Toggle color theme' }).click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      }
      await page.locator('.atlas-canvas').evaluate((el) =>
        window.scrollTo({
          top: el.getBoundingClientRect().top + scrollY - 110,
          behavior: 'instant',
        }),
      );
      const clip = await page.locator('.atlas-canvas').boundingBox();
      expect(clip).not.toBeNull();
      await expect(page).toHaveScreenshot(`atlas-${width}-${theme}.png`, {
        clip: clip!,
        animations: 'disabled',
        caret: 'initial',
        scale: 'css',
        maxDiffPixelRatio: 0.025,
      });
    }
    await page.getByRole('button', { name: 'Toggle color theme' }).click();
  }
});

test('typography, hero actions and professional routes remain readable at mobile and desktop widths', async ({
  page,
}) => {
  test.setTimeout(180000);
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole('heading', { name: 'Prakalya K R.' })).toBeVisible();
    const sizes = await page.evaluate(() =>
      Object.fromEntries(
        [
          ['body', 'body'],
          ['description', '.hero-description'],
          ['action', '.hero-actions .button'],
          ['projectDescription', '.project-heading > p:not(.project-short)'],
          ['projectTitle', '.project-heading h3'],
          ['metadata', '.project-tech'],
        ].map(([id, selector]) => [
          id,
          parseFloat(getComputedStyle(document.querySelector(selector)!).fontSize),
        ]),
      ),
    );
    expect(sizes.body).toBeGreaterThanOrEqual(16);
    expect(sizes.description).toBeGreaterThanOrEqual(16);
    expect(sizes.action).toBeGreaterThanOrEqual(15);
    expect(sizes.projectDescription).toBeGreaterThanOrEqual(16);
    expect(sizes.projectTitle).toBeGreaterThanOrEqual(30);
    expect(sizes.metadata).toBeGreaterThanOrEqual(12);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1),
      `home overflow ${width}`,
    ).toBe(false);
  }
  await page.goto('/recruiter');
  await expect(page.getByRole('heading', { name: 'Prakalya K R.' })).toBeVisible();
  await expect(page.locator('.recruiter-contact')).toContainText('Hyderabad');
  await expect(page.locator('.recruiter-facts')).toContainText('Bull Machines');
  await expect(page.locator('.recruiter-project')).toHaveCount(4);
  await page.getByRole('button', { name: 'Full-stack engineering', exact: true }).click();
  await expect(page.locator('.recruiter-project').first()).toContainText('Campus Marketplace');
});

test('fingerprint skill spotlight also works in the non-WebGL alternative', async ({
  page,
  request,
}) => {
  await page.goto('/?static=1');
  await page
    .locator('.hero-sculpture')
    .getByRole('button', { name: 'Explore the fingerprint', exact: true })
    .click();
  await page.getByLabel('Highlight a fingerprint technology').first().selectOption('python');
  await expect(page.locator('.hero-sculpture .fingerprint-fallback')).toHaveAttribute(
    'src',
    /technology-python/,
  );
  expect((await request.get('/art/technology-python')).status()).toBe(200);
  expect((await request.get('/art/technology-unreviewed')).status()).toBe(404);
  await page
    .locator('.fingerprint-inspector')
    .getByRole('button', { name: 'AARTA', exact: true })
    .click();
  await expect(page.locator('.hero-sculpture .fingerprint')).toHaveAttribute('data-form', 'aarta');
});

test('exhibit resets restore choices, and architecture tracing remains optional', async ({
  page,
}) => {
  await page.goto('/explore?project=aarta');
  await page.getByLabel('Research variant').selectOption('AARTA-NoGating');
  await page.getByRole('button', { name: '04 Confidence gating' }).click();
  await page.getByRole('button', { name: 'Reset security exhibit' }).click();
  await expect(page.getByLabel('Research variant')).toHaveValue('AARTA');
  await page.goto('/explore?project=campus-marketplace');
  await page.getByLabel('Application action').selectOption('2');
  await page.getByRole('button', { name: 'Reset request exhibit' }).click();
  await expect(page.getByLabel('Application action')).toHaveValue('0');
  await page.goto('/explore?project=pcos-detection');
  await page.getByLabel('Compare', { exact: true }).selectOption('Recall');
  await page.getByRole('button', { name: 'Reset model observatory' }).click();
  await expect(page.getByLabel('Compare', { exact: true })).toHaveValue('Accuracy');
  await page.goto('/work/aarta');
  await page.getByRole('tab', { name: '02 Architecture' }).click();
  await page.getByRole('button', { name: 'Trace architecture', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Pause architecture trace' })).toBeVisible();
  await page.getByRole('button', { name: 'Reset architecture trace' }).click();
  await expect(page.locator('.architecture-node').first()).toHaveAttribute('aria-pressed', 'true');
});

test('project transitions preserve deep links and browser back navigation', async ({
  page,
  request,
}) => {
  await page.goto('/work');
  await page.locator('[data-project="aarta"] .project-visual').click();
  await expect(page).toHaveURL(/\/work\/aarta$/);
  await expect(page.locator('.case-intro h1')).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/work$/);
  for (const path of [
    '/sitemap.xml',
    '/fonts/Manrope-latin-variable.woff2',
    '/work/aarta/opengraph-image',
    '/work/pcos-detection/opengraph-image',
  ])
    expect((await request.get(path)).status(), path).toBe(200);
});

test('dark and reduced-motion views retain accessible professional content and exhibits', async ({
  page,
}) => {
  test.setTimeout(240000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Toggle color theme' }).click();
  for (const path of [
    '/',
    '/connections',
    '/recruiter',
    ...['eco-loop-building-agents', 'aarta', 'campus-marketplace', 'pcos-detection'].map(
      (id) => `/explore?project=${id}`,
    ),
  ]) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    if (path.startsWith('/explore')) await expect(page.locator('.demo-status')).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'])
      .analyze();
    expect(
      results.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
      path,
    ).toEqual([]);
  }
});
