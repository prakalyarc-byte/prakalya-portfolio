import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';
import { profile } from '../../src/content/projects';
import { resumeDocument } from '../../src/content/profile';

test('current LinkedIn and updated résumé reach every professional page and structured data', async ({
  page,
  request,
}) => {
  test.setTimeout(90000);
  for (const path of [
    '/',
    '/about',
    '/contact',
    '/recruiter',
    '/resume',
    '/work/eco-loop-building-agents',
    '/evolution',
  ]) {
    await page.goto(path);
    const linkedin = page.locator('a[href*="linkedin.com/in/"]');
    expect(await linkedin.count(), path).toBeGreaterThan(0);
    for (const link of await linkedin.all())
      await expect(link).toHaveAttribute('href', profile.linkedin);
    for (const link of await page.locator('a[href*="Prakalya-K-R-Resume.pdf"]').all())
      await expect(link).toHaveAttribute('href', resumeDocument.href);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1),
      path,
    ).toBe(false);
  }
  const response = await request.get(resumeDocument.href);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/pdf');
  expect(
    createHash('sha256')
      .update(await response.body())
      .digest('hex'),
  ).toBe(resumeDocument.sha256);
  const stableDownload = await request.get('/Prakalya-K-R-Resume.pdf');
  expect(
    createHash('sha256')
      .update(await stableDownload.body())
      .digest('hex'),
  ).toBe(resumeDocument.sha256);
  for (const privatePath of ['/Resume.pdf', '/source-materials/Resume.pdf']) {
    expect((await request.get(privatePath)).status()).toBe(404);
  }
  await page.goto('/');
  const person = await page
    .locator('script[type="application/ld+json"]')
    .evaluate((el) => JSON.parse(el.textContent || '{}'));
  expect(person.sameAs).toContain(profile.linkedin);
  await page.getByRole('button', { name: 'Where can I find your LinkedIn profile?' }).click();
  await expect(
    page.locator('.conversation-answer').getByRole('link', { name: 'LinkedIn profile' }),
  ).toHaveAttribute('href', profile.linkedin);
});

test('résumé skills and project periods match the latest authoritative PDF', async ({ page }) => {
  await page.goto('/resume');
  await expect(page.getByRole('main')).toContainText('PyTorch');
  await expect(page.getByRole('main')).toContainText('Flyway, JUnit, Playwright');
  for (const period of [
    'July–August 2026',
    'May 2026–present',
    'March–June 2026',
    'February–April 2026',
  ])
    await expect(page.getByRole('main')).toContainText(period);
  await page.goto('/recruiter');
  await page.getByText('Skills from my updated résumé', { exact: true }).click();
  await expect(page.locator('.graph-text-list')).toContainText('PyTorch');
  await page.goto('/evolution');
  await page.getByLabel('Year', { exact: true }).selectOption('2026');
  await expect(page.locator('.timeline-entry')).toHaveCount(4);
  await expect(page.locator('.timeline-entry').filter({ hasText: 'Eco-Loop' })).toContainText(
    'July–August 2026',
  );
  await expect(page.locator('.timeline-entry').first()).toContainText(
    'not the beginning of development',
  );
});
