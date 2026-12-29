import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { resumeDocument } from '../../src/content/profile';

const slugs = ['eco-loop-building-agents', 'aarta', 'campus-marketplace', 'pcos-detection'];
test('all public routes, metadata and downloadable assets respond', async ({ request }) => {
  for (const path of [
    '/',
    '/work',
    '/explore',
    '/connections',
    '/evolution',
    '/about',
    '/resume',
    '/contact',
    '/recruiter',
    ...slugs.map((s) => `/work/${s}`),
  ]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    const body = await response.text();
    expect(body).toContain('<h1');
    expect(body).toContain(`https://prakalya.dev${path === '/' ? '' : path}`);
  }
  for (const path of [
    '/sitemap.xml',
    '/robots.txt',
    '/icon.svg',
    '/opengraph-image',
    '/Prakalya-K-R-Resume.pdf',
    '/data/inventory.json',
  ])
    expect((await request.get(path)).status(), path).toBe(200);
  const missing = await request.get('/unmapped-connection');
  expect(missing.status()).toBe(404);
  const home = await request.get('/');
  expect(home.headers()['x-content-type-options']).toBe('nosniff');
  expect(home.headers()['x-frame-options']).toBe('DENY');
});
test('home renders the identity and accessible fingerprint controls', async ({
  page,
  isMobile,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Prakalya K R.' })).toBeVisible();
  if (isMobile) {
    await page
      .locator('.hero-sculpture')
      .getByRole('button', { name: 'Enable 3D fingerprint' })
      .click();
    await expect(page.locator('.hero-sculpture .fingerprint')).toHaveAttribute(
      'data-renderer',
      'webgl',
      { timeout: 15000 },
    );
  }
  await page.getByRole('button', { name: 'Explore the fingerprint', exact: true }).first().click();
  await page
    .locator('.fingerprint-inspector')
    .getByRole('button', { name: 'Eco-Loop', exact: true })
    .click();
  await expect(page.locator('.fingerprint-inspector')).toContainText('EnergyPlus');
  await page.getByRole('button', { name: 'Pause fingerprint motion' }).first().click();
  await expect(page.getByRole('button', { name: 'Play fingerprint motion' }).first()).toBeVisible();
  await page.getByRole('button', { name: 'Reset fingerprint' }).first().click();
  await expect(page.locator('.fingerprint-inspector')).toContainText('Each bundle is a project');
  expect(errors).toEqual([]);
});
test('search, technology filtering and interest highlighting keep the archive useful', async ({
  page,
}) => {
  await page.goto('/work');
  await page.getByRole('button', { name: 'AI & machine learning', exact: true }).click();
  await expect(page.locator('.project-feature')).toHaveCount(4);
  await expect(page.locator('.project-muted')).toHaveCount(1);
  await page.getByRole('searchbox').count();
  await page.getByRole('textbox', { name: 'Search projects' }).fill('Django');
  await expect(page.locator('.project-feature')).toHaveCount(1);
  await expect(page.locator('.project-feature')).toContainText('PCOS');
  await page.getByRole('textbox', { name: 'Search projects' }).fill('');
  await page.getByLabel('Filter projects by technology').selectOption('java');
  await expect(page.locator('.project-feature')).toHaveCount(1);
  await expect(page.locator('.project-feature')).toContainText('Campus');
  await page.getByRole('textbox', { name: 'Search projects' }).fill('no-such-project');
  await expect(page.getByText('No projects match those filters.')).toBeVisible();
  await page.getByRole('button', { name: 'Reset search' }).click();
  await expect(page.locator('.project-feature')).toHaveCount(4);
});
for (const slug of slugs)
  test(`four Under the Hood layers: ${slug}`, async ({ page }) => {
    await page.goto(`/work/${slug}`);
    await expect(page.getByRole('tab', { name: '01 Experience' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await page.getByRole('button', { name: 'Reveal the engineering layer' }).click();
    await expect(page.getByRole('button', { name: 'Close discovery layer' })).toBeVisible();
    await page.getByRole('tab', { name: '02 Architecture' }).click();
    const nodes = page.locator('.architecture-node');
    await nodes.last().click();
    await expect(page.locator('.architecture-detail a')).toHaveAttribute(
      'href',
      /\/blob\/[0-9a-f]{40}\//,
    );
    await page.getByRole('tab', { name: '03 Source' }).click();
    await expect(page.locator('.source-excerpt')).toHaveCount(2);
    await page.getByRole('tab', { name: '04 Evidence' }).click();
    await expect(page.locator('.evidence-caveat')).toContainText(
      'upstream test suites were not rerun',
    );
  });
test('recorded simulation supports scrubbing, stepping, playback, zones and reset', async ({
  page,
}) => {
  await page.goto('/explore?project=eco-loop-building-agents');
  await expect(page.locator('.replay-readouts')).toBeVisible();
  const range = page.getByRole('slider', { name: 'Recorded simulation sample' });
  await range.focus();
  await range.press('End');
  await expect(range).toHaveValue('671');
  await range.press('Home');
  await range.press('ArrowRight');
  await expect(range).toHaveValue('1');
  await page.getByRole('button', { name: 'Next recorded sample' }).click();
  await expect(range).toHaveValue('2');
  await page.getByLabel('Zone', { exact: true }).selectOption('2');
  await expect(page.locator('.replay-readouts')).toContainText('SPACE2-1');
  await page.getByRole('button', { name: 'Play replay' }).click();
  await expect.poll(() => range.inputValue()).not.toBe('2');
  await page.getByRole('button', { name: 'Pause', exact: true }).click();
  await page.getByRole('button', { name: 'Reset replay' }).click();
  await expect(range).toHaveValue('0');
  await page.getByText('Read the recorded trade-off and control boundaries').click();
  await expect(page.locator('.demo-disclosure')).toContainText('comfort_budget_pass flag is false');
});
test('security exhibit selects fixtures, variants and gating evidence', async ({ page }) => {
  await page.goto('/explore?project=aarta');
  await expect(page.locator('.demo-status')).toContainText('SIMULATED');
  await page.getByLabel('Research variant').selectOption('AARTA-NoGating');
  await page.getByRole('button', { name: '04 Confidence gating' }).click();
  await expect(page.locator('.fixture-evidence')).toContainText(
    'Eligible for simulated validation',
  );
  await page.getByLabel('Bundled scenario').selectOption('network_misconfiguration');
  await expect(page.locator('.fixture-evidence')).toContainText('net-001');
  await expect(page.locator('.demo-caveat')).toContainText('false-positive rate is 100%');
});
test('request exhibit follows authorization and entity relationships', async ({ page }) => {
  await page.goto('/explore?project=campus-marketplace');
  await page.getByLabel('Application action').selectOption('2');
  await page.getByRole('button', { name: '04 Rules & authorization' }).click();
  await expect(page.locator('.request-explanation')).toContainText('verify listing ownership');
  await page.getByRole('button', { name: 'wishlists', exact: true }).click();
  await expect(page.locator('.entity-explorer')).toContainText('Each user/item pair is unique');
  await page.getByRole('button', { name: 'Animate request' }).click();
  await expect(page.getByRole('button', { name: 'Pause trace' })).toBeVisible();
});
test('model observatory preserves deployment distinction and exposes errors', async ({ page }) => {
  await page.goto('/explore?project=pcos-detection');
  await expect(page.locator('.model-bar-row')).toHaveCount(13);
  await expect(page.locator('.model-bar-row.deployed')).toContainText('Random Forest');
  await page.getByLabel('Compare', { exact: true }).selectOption('Recall');
  await expect(page.locator('.model-bar-row').first()).toContainText('Gaussian NB');
  await page.getByRole('button', { name: '6 False negatives', exact: true }).click();
  await expect(page.locator('.cell-explanation')).toContainText('6 supplied positive records');
  await page.getByRole('button', { name: 'Forest feature importance' }).click();
  await expect(page.getByAltText(/impurity-based Random Forest/)).toBeVisible();
});
test('connections provide evidence and project navigation without canvas precision', async ({
  page,
}) => {
  await page.goto('/connections');
  await page.getByRole('textbox', { name: 'Search engineering graph' }).fill('Python');
  await page
    .locator('.graph-text-list')
    .getByRole('button', { name: 'Python', exact: true })
    .click();
  await expect(page.locator('.graph-inspector')).toContainText('connects 3 reviewed projects');
  await expect(page.locator('.graph-inspector .source-link').first()).toHaveAttribute(
    'href',
    /\/blob\//,
  );
  await page.locator('.graph-inspector').getByRole('link', { name: 'Case study' }).first().click();
  await expect(page).toHaveURL(/\/work\//);
});
test('timeline filters distinguish public repository dates', async ({ page }) => {
  await page.goto('/evolution');
  await page.getByLabel('Year', { exact: true }).selectOption('2025');
  await expect(page.locator('.timeline-entry')).toHaveCount(1);
  await expect(page.locator('.timeline-entry')).toContainText('Bull Machines');
  await page.getByLabel('Year', { exact: true }).selectOption('2026');
  await expect(page.locator('.timeline-entry')).toHaveCount(4);
  await expect(page.locator('.timeline-entry').first()).toContainText(
    'not the beginning of development',
  );
});
test('local assistant answers with evidence and abstains on unknown claims', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Which projects use Python?' }).click();
  await expect(page.locator('.conversation-answer')).toContainText(
    'Eco-Loop, AARTA, PCOS Detection',
  );
  await expect(page.locator('.answer-sources a')).toHaveCount(3);
  await page.getByLabel('Ask about Prakalya’s engineering work').fill('What is her salary?');
  await page.getByRole('button', { name: 'Ask question', exact: true }).click();
  await expect(page.locator('.conversation-answer')).toContainText('enough reviewed evidence');
});
test('command search traps focus, navigates and closes with Escape', async ({ page }) => {
  await page.goto('/');
  const dialog = page.getByRole('dialog');
  // Establish interactivity before exercising the document-level shortcut.
  await page.getByRole('button', { name: /^Search portfolio/ }).click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Close search', exact: true }).click();
  await expect(dialog).not.toBeVisible();
  await page.keyboard.press('Control+k');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('textbox', { name: 'Search portfolio' }).fill('resume');
  await expect(dialog.getByRole('link', { name: /Résumé/ })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
});
test('theme persists and navigation remains keyboard accessible', async ({ page, isMobile }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Toggle color theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('.header-tools [data-theme-icon="sun"]')).toBeVisible();
  await page.getByRole('button', { name: 'Toggle color theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  if (isMobile) {
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'About' })
      .click();
    await expect(page).toHaveURL('/about');
  }
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
});
test('static graphics and reduced-motion experiences retain professional content', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/?static=1');
  await expect(page.getByRole('heading', { name: 'Prakalya K R.' })).toBeVisible();
  await expect(page.locator('.hero-sculpture .fingerprint-fallback')).toBeVisible();
  await expect(page.locator('.fingerprint-canvas canvas')).toHaveCount(0);
  await expect(page.getByRole('link', { name: /Download résumé/ }).first()).toHaveAttribute(
    'href',
    resumeDocument.href,
  );
});
test('reviewed activity remains visible if integration fails', async ({ page }) => {
  await page.route('**/api/activity', (route) => route.abort());
  await page.goto('/');
  await page.locator('.activity-section').scrollIntoViewIfNeeded();
  await expect(page.locator('.activity-list>a')).toHaveCount(4);
  await expect(page.locator('.activity-section')).toContainText('Reviewed snapshot');
});
test('no horizontal overflow at required responsive widths', async ({ page }) => {
  test.setTimeout(180000);
  for (const width of [320, 375, 390, 430, 768, 844, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: width === 844 ? 390 : 900 });
    for (const path of [
      '/',
      '/work',
      '/evolution',
      '/explore?project=pcos-detection',
      '/connections',
      '/work/campus-marketplace',
    ]) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(overflow, `${path} at ${width}px`).toBe(false);
    }
  }
});
test('core pages have no automated WCAG A/AA violations', async ({ page }) => {
  test.setTimeout(120000);
  for (const path of [
    '/',
    '/work',
    '/about',
    '/contact',
    '/connections',
    '/resume',
    '/recruiter',
  ]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'])
      .analyze();
    expect(
      results.violations,
      `${path}: ${JSON.stringify(results.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })))}`,
    ).toEqual([]);
  }
});

test('project studies morph through accessible controls and ordinary scrolling', async ({
  page,
  isMobile,
}) => {
  await page.goto('/');
  for (const slug of slugs) {
    const chapter = page.locator(`[data-morph="${slug}"]`);
    await chapter.locator('button').click();
    await expect(page.locator('.fingerprint-compact')).toHaveAttribute('data-form', slug);
  }
  if (!isMobile) {
    await page.locator('[data-morph="eco-loop-building-agents"]').scrollIntoViewIfNeeded();
    await expect(page.locator('.fingerprint-compact')).toHaveAttribute(
      'data-form',
      'eco-loop-building-agents',
    );
  }
});

test('WebGL initialization failure keeps a functional SVG alternative', async ({ page }) => {
  await page.addInitScript('HTMLCanvasElement.prototype.getContext = function() { return null; }');
  await page.goto('/');
  await page.waitForTimeout(1100);
  await expect(page.locator('.hero-sculpture .fingerprint')).toHaveAttribute(
    'data-renderer',
    'svg',
  );
  await expect(page.locator('.hero-sculpture .fingerprint-fallback')).toBeVisible();
  await page
    .locator('.hero-sculpture')
    .getByRole('button', { name: 'Explore the fingerprint', exact: true })
    .click();
  await page
    .locator('.fingerprint-inspector')
    .getByRole('button', { name: 'AARTA', exact: true })
    .click();
  await expect(page.locator('.hero-sculpture .fingerprint')).toHaveAttribute('data-form', 'aarta');
  await expect(
    page.locator('.fingerprint-inspector').getByRole('link', { name: 'Explore the case study' }),
  ).toHaveAttribute('href', '/work/aarta');
});

test('internal links, fragments and local assets resolve', async ({ page, request }) => {
  test.setTimeout(120000);
  const paths = new Set<string>();
  for (const path of [
    '/',
    '/work',
    '/about',
    '/resume',
    '/contact',
    '/connections',
    '/evolution',
    ...slugs.map((slug) => `/work/${slug}`),
  ]) {
    await page.goto(path);
    const links = await page
      .locator('a[href]')
      .evaluateAll((elements) => elements.map((a) => a.getAttribute('href')!));
    for (const href of links) {
      if (href.startsWith('#'))
        expect(
          await page.locator(`[id="${href.slice(1)}"]`).count(),
          `${path}${href}`,
        ).toBeGreaterThan(0);
      else if (href.startsWith('/')) paths.add(href.split('#')[0]);
    }
  }
  for (const path of paths) expect((await request.get(path)).status(), path).toBe(200);
});
