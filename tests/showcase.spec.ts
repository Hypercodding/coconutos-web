import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/* The interactive product showcase under the home hero. Tests run with reduced motion (no autoplay). */

const demo = (page: Page) => page.locator('section.sc');
const tab = (page: Page, name: RegExp) => demo(page).getByRole('tab', { name });
const url = (page: Page) => demo(page).locator('.sc-url');
/** The demo's dialog, not the cookie banner (which is also a dialog where analytics are on). */
const dialog = (page: Page) => page.getByRole('dialog').filter({ hasNotText: 'Cookies on' });

async function serious(page: Page) {
  const r = await new AxeBuilder({ page })
    .include('section.sc')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();
  return r.violations
    .filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => ({ id: v.id, targets: v.nodes.slice(0, 3).map((n) => n.target.join(' ')) }));
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await demo(page).scrollIntoViewIfNeeded();
});

test('modules are keyboard tabs: arrows, Home and End switch the view and the address', async ({
  page,
}) => {
  await tab(page, /Today/).focus();
  await page.keyboard.press('ArrowDown');
  await expect(tab(page, /Sales/)).toHaveAttribute('aria-selected', 'true');
  await expect(tab(page, /Sales/)).toBeFocused();
  await expect(url(page)).toHaveText('studio.coconutos.app/sales');
  await page.keyboard.press('End');
  await expect(tab(page, /Client portal/)).toHaveAttribute('aria-selected', 'true');
  await expect(url(page)).toHaveText('studio.coconutos.app/p/harborview');
  await page.keyboard.press('Home');
  await expect(tab(page, /Today/)).toHaveAttribute('aria-selected', 'true');
  await expect(demo(page).getByRole('tabpanel')).toContainText('Good morning, Maya');
});

test('one shared record: countersign, invoice, client payment and confirmation agree everywhere', async ({
  page,
}) => {
  const d = demo(page);
  await expect(d.getByText('USD 38.4K').first()).toBeVisible();
  await d.getByRole('button', { name: 'Countersign', exact: true }).click();

  await tab(page, /Projects/).click();
  await expect(d.getByRole('tabpanel')).toContainText('P-0058');

  await tab(page, /Finance/).click();
  await d.getByRole('button', { name: 'Review and send' }).click();
  const dlg = dialog(page);
  await expect(dlg).toBeVisible();
  await expect(dlg).toContainText('USD 8,584');
  await page.keyboard.press('Escape');
  await expect(dlg).toBeHidden();
  await d.getByRole('button', { name: 'Review and send' }).click();
  await dlg.getByRole('button', { name: 'Approve and send' }).click();
  await expect(d.locator('.sc-table')).toContainText('Sent');

  await tab(page, /Client portal/).click();
  await d.getByRole('button', { name: /Pay USD 8,584/ }).click();
  await tab(page, /Finance/).click();
  await expect(d.locator('.sc-table')).toContainText('Paid by client');
  await d.getByRole('button', { name: 'Record payment' }).click();
  await dlg.getByRole('button', { name: 'Confirm payment' }).click();
  await expect(d.locator('.sc-table')).toContainText('Stopped when paid');

  await tab(page, /Today/).click();
  await expect(d.getByRole('tabpanel')).toContainText('USD 47K');
  await expect(d.getByRole('tabpanel')).toContainText('paid their deposit');

  await d.getByRole('button', { name: 'Reset demo' }).click();
  await expect(d.getByRole('button', { name: 'Countersign', exact: true })).toBeVisible();
  await expect(d.getByRole('tabpanel')).toContainText('USD 38.4K');
});

test('AI drafts are reviewed and edited by a person before anything goes out', async ({ page }) => {
  const d = demo(page);
  await d.getByRole('button', { name: 'Review draft' }).click();
  const dlg = page.getByRole('dialog', { name: /Payment reminder/ });
  const box = dlg.getByRole('textbox');
  // Focus moves into the dialog, and stays trapped there while it is open.
  expect(await dlg.evaluate((el) => el.contains(document.activeElement))).toBe(true);
  await box.fill('Edited by Maya');
  await expect(dlg).toContainText('nothing is sent');
  await dlg.getByRole('button', { name: /Approve and schedule/ }).click();
  await expect(d.getByRole('tabpanel')).toContainText('Reminder approved');
  await expect(d.getByRole('button', { name: 'Review draft' })).toHaveCount(0);
});

test('guided tour: no autoplay with reduced motion, steps both ways, ends with the CTAs', async ({
  page,
}) => {
  const d = demo(page);
  await d.getByRole('button', { name: 'See how it works' }).click();
  await expect(d.locator('.sc-tour-k')).toHaveText('Step 1 of 7');
  await expect(tab(page, /Sales/)).toHaveAttribute('aria-selected', 'true');
  await page.waitForTimeout(2500);
  await expect(d.locator('.sc-tour-k')).toHaveText('Step 1 of 7');
  await expect(d.locator('[data-hl]')).toHaveAttribute('data-tour', 'take');

  const next = d.locator('.sc-tour').getByRole('button', { name: 'Next' });
  await next.click();
  await next.click();
  await expect(d.locator('.sc-tour-k')).toHaveText('Step 3 of 7');
  await expect(tab(page, /Today/)).toHaveAttribute('aria-selected', 'true');
  await d.locator('.sc-tour').getByRole('button', { name: 'Back' }).click();
  await expect(d.locator('.sc-tour-k')).toHaveText('Step 2 of 7');
  for (let i = 0; i < 6; i++) await next.click();
  await expect(
    d.getByRole('heading', { name: 'One client. One record. One workspace.' }),
  ).toBeVisible();
  await expect(d.getByRole('link', { name: 'Join the private beta' })).toBeVisible();
  await expect(d.getByRole('link', { name: 'Book a demo' })).toBeVisible();
  // The journey left every module consistent: the deposit is paid and the ticket answered.
  await tab(page, /Finance/).click();
  await expect(d.locator('.sc-table')).toContainText('Paid');
  await expect(await serious(page)).toEqual([]);
  await d.getByRole('button', { name: 'Explore on your own' }).click();
  await expect(d.getByRole('button', { name: 'See how it works' })).toBeVisible();
});

test('showcase has no serious axe violations, with the tour and a dialog open', async ({
  page,
}) => {
  expect(await serious(page)).toEqual([]);
  await demo(page).getByRole('button', { name: 'See how it works' }).click();
  expect(await serious(page)).toEqual([]);
  await demo(page).locator('.sc-tour').getByRole('button', { name: 'Exit tour' }).click();
  await demo(page).getByRole('button', { name: 'Reset demo' }).click();
  await demo(page).getByRole('button', { name: 'Review draft' }).click();
  expect(await serious(page)).toEqual([]);
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('no sideways scroll, 44 px tabs, sheet dialog fits', async ({ page }) => {
    test.setTimeout(90_000);
    for (const path of ['/ar', '/ur', '/']) {
      await page.goto(path);
      await demo(page).scrollIntoViewIfNeeded();
      for (let i = 1; i < 6; i++) {
        await demo(page).locator('[role="tab"]').nth(i).click();
        const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        expect(over, `${path} tab ${i}`).toBeLessThanOrEqual(0);
      }
      const h = await demo(page)
        .locator('[role="tab"]')
        .evaluateAll((els) => Math.min(...els.map((e) => e.getBoundingClientRect().height)));
      expect(h).toBeGreaterThanOrEqual(44);
    }
    // Open a draft as a bottom sheet (whichever language the locale cookie now serves).
    await demo(page).locator('[role="tab"]').first().click();
    await demo(page).locator('.sc-tasks .sc-b.ai').click();
    // Poll: the sheet settles a frame or two after it opens.
    await expect
      .poll(async () => {
        const box = await dialog(page).boundingBox();
        return !!box && box.x >= 0 && box.x + box.width <= 320 && box.y + box.height <= 641;
      })
      .toBe(true);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the Today screen is complete and the tour controls are hidden', async ({ page }) => {
    const d = demo(page);
    await expect(
      d.getByRole('heading', { name: 'Everything works better together.' }),
    ).toBeVisible();
    await expect(d.getByText('Good morning, Maya')).toBeVisible();
    await expect(d.getByText('USD 38.4K').first()).toBeVisible();
    await expect(d.locator('.sc-tour')).toBeHidden();
  });
});
