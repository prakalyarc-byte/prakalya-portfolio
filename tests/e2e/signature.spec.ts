import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('constellation and its mobile focus match reviewed visual baselines', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/connections');
  await page.getByRole('button', { name: 'Constellation View', exact: true }).click();
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.atlas-world')).toHaveAttribute('data-ready', 'true');
  for (const theme of ['light', 'dark']) {
    if (theme === 'dark') await page.getByRole('button', { name: 'Toggle color theme' }).click();
    await expect(page.locator('.atlas-canvas')).toHaveScreenshot(`constellation-${theme}.png`, {
      animations: 'disabled',
      scale: 'css',
      maxDiffPixelRatio: 0.025,
    });
  }
});

test('decision records expose grounded approaches, comparisons and trade-offs', async ({
  page,
}) => {
  await page.goto('/decisions');
  await expect(page.locator('.decision-record')).toHaveCount(8);
  const first = page.locator('.decision-record').first();
  await first.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(first.locator('.decision-body')).toBeVisible();
  await expect(first).toContainText('ANALYTICAL COMPARISON');
  await expect(first.locator('a').first()).toHaveAttribute(
    'href',
    /github\.com\/.+\/blob\/[0-9a-f]{40}\//,
  );
  await page.getByLabel('Filter decisions by project').selectOption('pcos-detection');
  await expect(page.locator('.decision-record')).toHaveCount(2);
  await page.locator('.decision-record').first().locator('summary').click();
  await expect(page.locator('.decision-record').first()).toContainText('DOCUMENTED COMPARISON');
  await page.getByRole('button', { name: 'Reset journal' }).click();
  await expect(page.locator('.decision-record')).toHaveCount(8);
  await page.getByRole('textbox', { name: 'Find a decision' }).fill('no matching decision');
  await expect(page.getByRole('status').first()).toContainText('No matching decisions');
});

test('comparison derives shared technology, distinct capabilities and role selections', async ({
  page,
}) => {
  await page.goto('/compare');
  await expect(page.locator('.comparison-table thead th')).toHaveCount(5);
  await page.getByLabel('Campus Marketplace', { exact: true }).uncheck();
  await expect(page.locator('.comparison-summary')).toContainText('Python');
  await page.getByRole('button', { name: 'Shared capabilities', exact: true }).click();
  await expect(page.locator('.comparison-table tbody')).toContainText('Programming languages');
  await page.getByRole('button', { name: 'Distinct capabilities', exact: true }).click();
  await expect(page.locator('.comparison-table tbody')).toContainText('Machine learning');
  await page.getByText('Personalize by engineering role', { exact: true }).click();
  await page.getByRole('button', { name: 'Cybersecurity', exact: true }).click();
  await page.getByRole('button', { name: 'Compare projects for this role' }).click();
  await expect(page.locator('.comparison-table thead th')).toHaveCount(3);
  await expect(page.locator('.comparison-table thead')).toContainText('Campus Marketplace');
  await page.getByRole('button', { name: 'Reset comparison' }).click();
  await expect(page.locator('.comparison-table thead th')).toHaveCount(5);
});

test('constellation settles without label collisions and retains evidence controls', async ({
  page,
}) => {
  test.setTimeout(180000);
  await page.goto('/connections');
  await page.getByRole('button', { name: 'Constellation View', exact: true }).click();
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.atlas-world')).toHaveAttribute('data-ready', 'true');
    await expect(async () => {
      const result = await page.evaluate(() => {
        const boxes = Array.from(document.querySelectorAll('.atlas-node')).map((e) => {
          const b = e.getBoundingClientRect();
          return { id: e.getAttribute('data-node-id'), x: b.x, y: b.y, w: b.width, h: b.height };
        });
        const collisions = boxes.flatMap((a, i) =>
          boxes
            .slice(i + 1)
            .filter(
              (b) =>
                a.x < b.x + b.w - 1 &&
                a.x + a.w > b.x + 1 &&
                a.y < b.y + b.h - 1 &&
                a.y + a.h > b.y + 1,
            )
            .map((b) => [a.id, b.id]),
        );
        const inspector = document.querySelector('.atlas-inspector')!.getBoundingClientRect();
        return {
          collisions,
          overflow: document.documentElement.scrollWidth > innerWidth + 1,
          inspectorInside: inspector.left >= 0 && inspector.right <= innerWidth + 1,
        };
      });
      expect(result, `${width}px`).toEqual({
        collisions: [],
        overflow: false,
        inspectorInside: true,
      });
    }).toPass({ timeout: 12000 });
  }
  await page.getByRole('button', { name: 'Focus', exact: true }).click();
  await expect(page.locator('.atlas-inspector')).toContainText('connects 3 reviewed projects');
  await page.getByRole('button', { name: 'Zoom graph in' }).click();
  await expect(page.getByLabel('Graph zoom')).toHaveText('115%');
  await page.getByRole('button', { name: 'Fit graph to screen' }).click();
  await page.getByRole('button', { name: 'Reset graph view' }).click();
  await page.getByRole('button', { name: 'Categorized map', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Categorized map', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('work and professional links fit short laptop viewports without shrinking body copy', async ({
  page,
}) => {
  test.setTimeout(120000);
  for (const width of [1024, 1280, 1440])
    for (const height of [529, 600, 720]) {
      await page.setViewportSize({ width, height });
      await page.goto('/');
      await page.evaluate(() => document.fonts.ready);
      for (const selector of [
        '.hero-actions a',
        '.hero-socials a[href*="github.com"]',
        '.hero-socials a[href*="linkedin.com"]',
      ]) {
        const boxes = await page.locator(selector).evaluateAll((es) =>
          es.map((e) => ({
            label: e.textContent,
            top: e.getBoundingClientRect().top,
            bottom: e.getBoundingClientRect().bottom,
          })),
        );
        for (const box of boxes) {
          expect(box.top, `${width}x${height}: ${box.label}`).toBeGreaterThanOrEqual(0);
          expect(box.bottom, `${width}x${height}: ${box.label}`).toBeLessThanOrEqual(height);
        }
      }
      expect(
        await page
          .locator('.hero-description')
          .evaluate((el) => parseFloat(getComputedStyle(el).fontSize)),
      ).toBeGreaterThanOrEqual(16);
    }
});

test('new routes, notes, command search and academic privacy response remain accessible', async ({
  page,
}) => {
  test.setTimeout(180000);
  for (const path of [
    '/decisions',
    '/compare',
    '/notes',
    '/notes/permission-before-action',
    '/notes/identity-and-ownership',
    '/notes/beyond-the-best-score',
    '/notes/confidence-and-evidence',
  ]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
      'href',
      `https://prakalya.dev${path}`,
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1),
      path,
    ).toBe(false);
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
      path,
    ).toEqual([]);
  }
  await page.goto('/');
  await page
    .getByRole('textbox', { name: 'Ask about Prakalya’s engineering work' })
    .fill('What is your CGPA?');
  await page.locator('.conversation-form button').click();
  await expect(page.locator('.conversation-answer')).toContainText(
    'My academic grade information is not publicly displayed. Please contact me directly for additional academic details.',
  );
  await page.getByRole('button', { name: /Search portfolio/ }).click();
  await page.getByRole('textbox', { name: 'Search portfolio', exact: true }).fill('Comparison');
  await page.locator('.command-results').getByRole('link').first().click();
  await expect(page).toHaveURL(/\/compare$/);
});

test('new experiences retain dark theme and reduced-motion usability', async ({ page }) => {
  test.setTimeout(180000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/decisions', '/compare', '/notes', '/connections']) {
    await page.goto(path);
    if ((await page.locator('html').getAttribute('data-theme')) !== 'dark')
      await page.getByRole('button', { name: 'Toggle color theme' }).click();
    if (path === '/decisions')
      await page.locator('.decision-record').first().locator('summary').click();
    if (path === '/connections')
      await page.getByRole('button', { name: 'Constellation View', exact: true }).click();
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
      path,
    ).toEqual([]);
  }
});

test('genuine walkthrough loads on demand with captions, transcript and native playback', async ({
  page,
}) => {
  await page.goto('/work/eco-loop-building-agents');
  const video = page.locator('video');
  await expect(video).toHaveAttribute('preload', 'none');
  await expect(video).toHaveAttribute('controls', '');
  await expect(video.locator('track')).toHaveAttribute('src', '/media/eco-loop-walkthrough.vtt');
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await video.scrollIntoViewIfNeeded();
  await video.evaluate((v: HTMLVideoElement) => v.play());
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(0);
  expect(await video.evaluate((v: HTMLVideoElement) => v.duration)).toBeGreaterThan(52);
  await video.evaluate((v: HTMLVideoElement) => {
    v.pause();
    v.currentTime = 47;
  });
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.textTracks[0].cues?.length ?? 0))
    .toBeGreaterThan(0);
  await page.getByText('Read the descriptive transcript', { exact: true }).click();
  await expect(page.locator('.project-walkthrough')).toContainText('comfort-budget flag is false');
  expect(await page.locator('.transcript-line').count()).toBe(7);
});
