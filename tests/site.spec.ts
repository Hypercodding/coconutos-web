import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const ROUTES = [
  '/',
  '/how-it-works',
  '/whatsapp',
  '/client-portal',
  '/pricing',
  '/security',
  '/design-partners',
  '/contact',
  '/accessibility',
  '/blog',
];
const LOCALES = ['en', 'ar'] as const;
const url = (locale: string, path: string) =>
  locale === 'en' ? path : path === '/' ? `/${locale}` : `/${locale}${path}`;

async function seriousViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();
  return results.violations
    .filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => ({
      id: v.id,
      impact: v.impact,
      help: v.help,
      targets: v.nodes.slice(0, 5).map((n) => n.target.join(' ')),
    }));
}

for (const locale of LOCALES) {
  test.describe(`${locale} pages`, () => {
    for (const path of ROUTES) {
      test(`${url(locale, path)} loads, has one h1 and no serious axe violations`, async ({
        page,
      }) => {
        const res = await page.goto(url(locale, path));
        expect(res?.status()).toBe(200);
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        await expect(page.locator('html')).toHaveAttribute('dir', locale === 'ar' ? 'rtl' : 'ltr');
        await expect(page.locator('h1')).toHaveCount(1);
        await expect(page.locator('main#main')).toBeVisible();
        expect(await seriousViolations(page)).toEqual([]);
      });
    }
  });
}

test('untranslated Arabic page marks its English body and is noindex', async ({ page }) => {
  await page.goto('/ar/security');
  await expect(page.locator('main#main')).toHaveAttribute('lang', 'en');
  await expect(page.locator('main#main')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});

test('translated Arabic pricing is indexable with hreflang alternates', async ({ page }) => {
  await page.goto('/ar/pricing');
  await expect(page.locator('main#main')).not.toHaveAttribute('lang', /.+/);
  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveCount(1);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /^index/);
});

test('skip link is the first tab stop and moves focus to main', async ({ page }) => {
  await page.goto('/pricing');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to main content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.locator('main#main')).toBeFocused();
});

test.describe('mobile', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  for (const locale of LOCALES) {
    test(`menu opens and closes with the keyboard (${locale})`, async ({ page }) => {
      await page.goto(url(locale, '/'));
      const name = locale === 'ar' ? 'افتح القائمة' : 'Open menu';
      const trigger = page.getByRole('button', { name });
      await trigger.focus();
      await page.keyboard.press('Enter');
      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible();
      await expect(
        dialog.getByRole('link', { name: locale === 'ar' ? /الأسعار/ : 'Pricing' }).first(),
      ).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
      await expect(trigger).toBeFocused();
    });
  }

  test('home has no serious axe violations at phone width', async ({ page }) => {
    await page.goto('/');
    expect(await seriousViolations(page)).toEqual([]);
  });
});

test.describe('contact form', () => {
  test('shows an error summary and per-field errors', async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: 'Send message' }).click();
    const summary = page.getByRole('alert').filter({ hasText: /Please fix/ });
    await expect(summary).toBeVisible();
    await expect(summary).toBeFocused();
    await expect(page.getByLabel('Your name')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByText('Add your name').first()).toBeVisible();
    await expect(page.getByText('Add your email address').first()).toBeVisible();
    // Summary links move focus to the field.
    await summary.getByRole('link', { name: /Your name/ }).click();
    await expect(page.getByLabel('Your name')).toBeFocused();
    // Errors are announced next to the field and the field describes itself with them.
    await page.getByLabel('Email').fill('not-an-email');
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(
      page.getByText('Add an @ and a domain, like nadia@harbour.com').first(),
    ).toBeVisible();
  });

  test('sends a valid message (dry run)', async ({ page }) => {
    await page.goto('/contact');
    await page.getByLabel('Your name').fill('Test Person');
    await page.getByLabel('Email').fill('test@example.com');
    await page.getByLabel('What is it about?').selectOption({ index: 1 });
    await page.getByLabel('Message').fill('Hello, this is an automated test message.');
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page.getByText(/Thank you\. Your message is on its way/)).toBeVisible({
      timeout: 15_000,
    });
  });
});

test('cookie settings reopen the consent dialog and remember the choice', async ({
  page,
  context,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Cookie settings' }).click();
  const dialog = page.getByRole('dialog', { name: 'Cookies on coconutos.com' });
  await expect(dialog).toBeVisible();
  for (const name of ['Accept all', 'Reject all', 'Settings'])
    await expect(dialog.getByRole('button', { name })).toBeVisible();
  await dialog.getByRole('button', { name: 'Reject all' }).click();
  await expect(dialog).toBeHidden();
  const cookie = (await context.cookies()).find((c) => c.name === 'coconut_consent');
  expect(cookie?.value).toMatch(/a0/);
});

test('unknown paths render the branded 404', async ({ page }) => {
  const res = await page.goto('/this-page-does-not-exist');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toHaveCount(1);
});

test('coming-soon placeholders are noindex', async ({ page }) => {
  await page.goto('/privacy');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});
