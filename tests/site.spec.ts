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
  '/privacy',
  '/terms',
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

test('Arabic security page is translated, indexable and has all hreflang alternates', async ({
  page,
}) => {
  await page.goto('/ar/security');
  await expect(page.locator('main#main')).not.toHaveAttribute('lang', /.+/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /^index/);
  for (const l of ['en', 'ur', 'es', 'fr'])
    await expect(page.locator(`link[rel="alternate"][hreflang="${l}"]`)).toHaveCount(1);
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
    await page.getByLabel('Team size').selectOption({ index: 2 });
    await page
      .getByRole('textbox', { name: 'Message' })
      .fill('Hello, this is an automated test message.');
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
  const dialog = page.getByRole('dialog', { name: 'Cookies on coconutos.app' });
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
  await page.goto('/careers');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});

test('portal mock reads "2 approvals" with a space', async ({ page }) => {
  await page.goto('/client-portal');
  const count = page.locator('[data-approvals]').first();
  await expect(count).toBeVisible();
  expect((await count.innerText()).replace(/\s+/g, ' ').trim()).toBe('2 approvals');
});

test.describe('every page is translated', () => {
  test('language menus offer all five languages', async ({ page }) => {
    await page.goto('/security');
    await page.getByRole('button', { name: /^EN/ }).click();
    const names = await page.getByRole('menu').getByRole('menuitem').allInnerTexts();
    expect(names.map((n) => n.trim())).toEqual([
      'English',
      'العربية',
      'اردو',
      'Español',
      'Français',
    ]);
    const footer = page.locator('footer').getByRole('list', { name: 'Language' });
    await expect(footer.getByRole('link')).toHaveCount(5);
  });

  for (const [loc, dir] of [
    ['ar', 'rtl'],
    ['ur', 'rtl'],
    ['es', 'ltr'],
    ['fr', 'ltr'],
  ] as const) {
    test(`/${loc}/how-it-works renders its own language, no English note`, async ({ page }) => {
      await page.goto(`/${loc}/how-it-works`);
      await expect(page.locator('html')).toHaveAttribute('lang', loc);
      await expect(page.locator('html')).toHaveAttribute('dir', dir);
      await expect(page.locator('[data-english-note]')).toHaveCount(0);
      const h1 = await page.locator('h1').first().innerText();
      await page.goto('/how-it-works');
      expect(h1).not.toBe(await page.locator('h1').first().innerText());
    });
  }

  test('translated legal pages say the English version applies', async ({ page }) => {
    await page.goto('/ur/privacy');
    await expect(page.locator('[data-legal-draft]')).toContainText('انگریزی ورژن لاگو ہوگا');
    await page.goto('/privacy');
    await expect(page.locator('[data-legal-draft]')).not.toContainText('translation');
  });
});

test('privacy and terms are real, draft-marked and noindex', async ({ page }) => {
  for (const [path, h1] of [
    ['/privacy', 'Privacy policy'],
    ['/terms', 'Terms'],
  ] as const) {
    await page.goto('/');
    await page
      .locator('footer')
      .getByRole('link', { name: h1 === 'Terms' ? 'Terms' : 'Privacy' })
      .first()
      .click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.locator('h1')).toHaveText(h1);
    await expect(page.locator('[data-legal-draft]')).toContainText('Draft – pending legal review');
    // Check the HTML the server sends, which is what crawlers read. (After a client-side
    // navigation the previous page's robots tag can linger in the live DOM.)
    const html = await (await page.request.get(path)).text();
    const robots = html.match(/<meta name="robots" content="([^"]*)"/g) ?? [];
    expect(robots).toHaveLength(1);
    expect(robots[0]).toContain('noindex');
  }
  await page.goto('/contact');
  await expect(page.locator('form').getByRole('link', { name: 'privacy policy' })).toHaveAttribute(
    'href',
    '/privacy',
  );
});

test('the footer never links to a coming-soon page', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page
    .locator('footer a[href]')
    .evaluateAll((as) => as.map((a) => new URL((a as HTMLAnchorElement).href).pathname));
  for (const dead of ['/careers', '/help', '/status', '/data-processing'])
    expect(hrefs).not.toContain(dead);
  // Blog is linked only once a post is published (it depends on the Sanity dataset the build used).
  await page.goto('/blog');
  const hasPosts = (await page.locator('main article').count()) > 0;
  if (hasPosts) expect(hrefs).toContain('/blog');
  else expect(hrefs).not.toContain('/blog');
});

test('Sign in is hidden while NEXT_PUBLIC_APP_URL is unset', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Sign in' })).toHaveCount(0);
});

test.describe('phone chat: the newest message is fully visible', () => {
  for (const width of [390, 768, 1024, 1440]) {
    test(`at ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      // /whatsapp (v2) shows the chat in a card next to the client record, not in a phone frame.
      for (const path of ['/']) {
        await page.goto(path);
        const screens = page.locator('[data-phone-screen]');
        const n = await screens.count();
        for (let i = 0; i < n; i++) {
          const screen = screens.nth(i);
          if (!(await screen.isVisible())) continue;
          await screen.scrollIntoViewIfNeeded();
          const box = await screen.evaluate((el) => {
            const s = el.getBoundingClientRect();
            const items = el.firstElementChild!.children;
            const last = items[items.length - 1]!.getBoundingClientRect();
            return { top: s.top, bottom: s.bottom, lastTop: last.top, lastBottom: last.bottom };
          });
          expect(box.lastBottom).toBeLessThanOrEqual(box.bottom + 0.5);
          expect(box.lastTop).toBeGreaterThanOrEqual(box.top);
        }
      }
    });
  }
});

test.describe('home on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test('the phone mock peeks above the fold and the moments carousel moves', async ({ page }) => {
    await page.goto('/');
    const top = await page
      .locator('[data-phone-screen]')
      .first()
      .evaluate((el) => {
        return el.closest('[dir="ltr"]')!.getBoundingClientRect().top;
      });
    expect(top).toBeLessThan(844 - 666 * 0.35);
    const carousel = page.getByRole('region', { name: 'The quote and the payment' });
    const next = carousel.getByRole('button', { name: 'Next' });
    await expect(carousel.getByRole('button', { name: 'Previous' })).toBeDisabled();
    await next.click();
    await expect(carousel.getByRole('button', { name: 'Previous' })).toBeEnabled();
  });
});

test.describe('pricing page', () => {
  test('desktop: compare table with the highlighted plan and screen-reader text', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/pricing#compare');
    const head = page.locator('table[data-compare] thead th').nth(3);
    await expect(head).toHaveText('Pro');
    await expect(head).toHaveAttribute('data-pro', 'yes');
    // "Not included" is a visible dash with screen-reader text.
    await expect(page.locator('[data-cell="no"]').first()).toContainText('Not included');
  });

  test('phone: the table scrolls sideways inside its region, not the page', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/pricing#compare');
    await expect(page.locator('table[data-compare]')).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('billing, currency and the calculator', async ({ page }) => {
    await page.goto('/pricing');
    const pro = page.locator('article.plan2').nth(2);
    await expect(pro).toContainText('$35');
    await page.getByRole('radio', { name: /Yearly/ }).click();
    await expect(pro).toContainText('$29');
    await page.getByRole('radio', { name: 'USD' }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('radio', { name: 'PKR' })).toHaveAttribute('aria-checked', 'true');
    await expect(pro).toContainText('Billed PKR 35,000 a year per person');
    await page.getByRole('radio', { name: 'USD' }).click();
    await page.getByRole('radio', { name: 'Monthly' }).click();
    await page.getByRole('button', { name: '10', exact: true }).click();
    await expect(page.locator('.prc-rc')).toContainText('$3,500');
  });

  test('home teaser links to the compare table', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Compare all features' }).click();
    await expect(page).toHaveURL(/\/pricing#compare$/);
  });
});

test.describe('home lifecycle scroll story', () => {
  test('desktop: scrolling through the pinned section steps through the stages', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/en');
    const active = () =>
      page.locator('[aria-labelledby="life"] [role="tab"][data-state="active"]').innerText();
    const rootPos = () =>
      page.evaluate(
        () =>
          getComputedStyle(
            document.querySelector('[aria-labelledby="life"] [role="tablist"]')!.parentElement!
              .parentElement!,
          ).position,
      );
    await expect.poll(rootPos).toBe('sticky');
    const track = await page.evaluate(() => {
      const list = document.querySelector('[aria-labelledby="life"] [role="tablist"]')!;
      const root = list.parentElement!.parentElement!; // sticky wrapper (heading + tabs)
      const t = root.parentElement!; // tall track
      return {
        top: t.getBoundingClientRect().top + scrollY,
        h: t.offsetHeight,
        root: root.offsetHeight,
      };
    });
    const seen = new Set<string>();
    for (let k = 0; k <= 6; k++) {
      await page.evaluate(
        (y) => window.scrollTo(0, y),
        track.top - 96 + (k / 6) * (track.h - track.root),
      );
      await page.waitForTimeout(250);
      seen.add((await active()).split('\n')[1] ?? '');
    }
    expect(seen.size).toBeGreaterThanOrEqual(5);
    await page.getByRole('tab', { name: /Invoice/ }).click();
    await expect.poll(active).toContain('Invoice');
    // Long jumps land on the clicked stage (a native smooth scroll used to stop a stage short).
    await page.evaluate(
      (y) => window.scrollTo({ top: y, behavior: 'instant' }),
      track.top - 96 + 10,
    );
    await page.getByRole('tab', { name: /Support/ }).click();
    await expect.poll(active, { timeout: 3000 }).toContain('Support');
    await page.getByRole('tab', { name: /Lead/ }).click();
    await expect.poll(active, { timeout: 3000 }).toContain('Lead');
  });

  test('reduced motion keeps plain tabs, no pinning', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/en');
    await page.waitForLoadState('networkidle');
    const pos = await page.evaluate(
      () =>
        getComputedStyle(
          document.querySelector('[aria-labelledby="life"] [role="tablist"]')!.parentElement!
            .parentElement!,
        ).position,
    );
    expect(pos).not.toBe('sticky');
    await page.getByRole('tab', { name: /Contract/ }).click();
    await expect(page.getByRole('tabpanel')).toBeVisible();
  });
});

test.describe('search and AI visibility', () => {
  test('llms.txt describes Coconut OS in one line and links every page', async ({ request }) => {
    const res = await request.get('/llms.txt');
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toMatch(/^# Coconut OS\n\n> Coconut OS is client-management software/);
    for (const path of ['/how-it-works', '/whatsapp', '/client-portal', '/pricing', '/about'])
      expect(body).toContain(path);
  });

  test('/en redirects permanently and no page links to it', async ({ page, request }) => {
    const res = await request.get('/en/pricing', { maxRedirects: 0 });
    expect(res.status()).toBe(308);
    expect(res.headers()['location']).toMatch(/\/pricing$/);
    await page.goto('/ar/pricing');
    const hrefs = await page
      .locator('a[href]')
      .evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    expect(hrefs.filter((h) => h === '/en' || h?.startsWith('/en/'))).toEqual([]);
    expect(hrefs).toContain('/pricing');
  });

  test('every FAQ answer is in the HTML and matches the FAQPage data', async ({ request }) => {
    // The v2 WhatsApp, Security and Client portal pages have no FAQ section, so they emit no FAQPage data.
    for (const path of ['/', '/pricing']) {
      const html = await (await request.get(path)).text();
      const visible = html.replace(/<script[\s\S]*?<\/script>/g, '');
      const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
        .map((m) => JSON.parse(m[1]!))
        .flat();
      const faq = lds.find((x) => x['@type'] === 'FAQPage');
      expect(faq, path).toBeTruthy();
      for (const q of faq.mainEntity) {
        const start = (q.acceptedAnswer.text as string).slice(0, 30).replace(/’/g, '&#x27;');
        expect(
          visible.includes(start) || visible.includes(q.acceptedAnswer.text.slice(0, 30)),
          `${path}: ${q.name}`,
        ).toBe(true);
      }
    }
  });

  test('sample data in mock-ups is kept out of search snippets', async ({ page }) => {
    await page.goto('/');
    const leaks = await page.evaluate(() => {
      const copy = document.body.cloneNode(true) as HTMLElement;
      copy.querySelectorAll('script, [data-nosnippet]').forEach((e) => e.remove());
      return ['Faisal', 'Margalla', '2,146,000'].filter((s) => copy.textContent!.includes(s));
    });
    expect(leaks).toEqual([]);
  });

  test('the brand lives on one domain', async ({ request }) => {
    for (const path of ['/', '/contact', '/privacy', '/accessibility', '/llms.txt']) {
      expect(await (await request.get(path)).text(), path).not.toContain('coconutos.com');
    }
  });

  test('About page names the company and its founders', async ({ page }) => {
    await page.goto('/about');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main')).toContainText('Coconut OS is client-management software');
    for (const name of ['Tahir Bhatti', 'Muhammad Hammad', 'Khaleeq Marth'])
      await expect(page.locator('main')).toContainText(name);
  });
});
