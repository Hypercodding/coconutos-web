import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/* Home sections after the showcase: AI, client portal, roles, local invoicing. Reduced motion. */

const AREAS = ['.hs-ai', '.hs-po', '.hs-roles', '.hs-loc'];

async function serious(page: Page) {
  let b = new AxeBuilder({ page }).withTags([
    'wcag2a',
    'wcag2aa',
    'wcag21a',
    'wcag21aa',
    'wcag22aa',
    'best-practice',
  ]);
  for (const a of AREAS) b = b.include(a);
  const r = await b.analyze();
  return r.violations
    .filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => ({ id: v.id, targets: v.nodes.slice(0, 3).map((n) => n.target.join(' ')) }));
}

test('AI: capability tabs work by keyboard, drafts wait for approval, import maps columns', async ({
  page,
}) => {
  await page.goto('/');
  const ai = page.locator('.hs-ai');
  await ai.scrollIntoViewIfNeeded();
  await ai.getByRole('tab', { name: /daily brief/ }).focus();
  await page.keyboard.press('ArrowDown');
  const drafts = ai.getByRole('tab', { name: /First drafts/ });
  await expect(drafts).toHaveAttribute('aria-selected', 'true');
  await expect(drafts).toBeFocused();
  await ai.getByRole('button', { name: 'Make it shorter' }).click();
  await expect(ai.getByRole('tabpanel')).toContainText('You can pay from this link. Thank you!');
  await ai.getByRole('button', { name: 'Send', exact: true }).click();
  await expect(ai.getByRole('status')).toContainText('Approved by you');
  await ai.getByRole('button', { name: 'Undo' }).click();
  await expect(ai.getByRole('button', { name: 'Send', exact: true })).toBeVisible();

  await page.keyboard.press('End');
  await ai.getByRole('tab', { name: /spreadsheets/ }).click();
  await ai.getByRole('button', { name: 'Map the columns' }).click();
  await expect(ai.getByRole('list', { name: 'Column matches' })).toContainText('WhatsApp number');
  await expect(ai.getByRole('tabpanel')).toContainText('398 ready');
});

test('portal: WhatsApp link opens the portal; sign takes the code first, then signs', async ({
  page,
}) => {
  await page.goto('/');
  const po = page.locator('.hs-po');
  await po.scrollIntoViewIfNeeded();
  await po.getByRole('tab', { name: 'Sign' }).click();
  await po.getByRole('button', { name: 'Open your portal' }).click();
  const code = po.getByRole('textbox', { name: /code we sent/ });
  await po.getByRole('button', { name: 'Sign contract' }).click();
  await expect(code).toHaveValue('4819');
  await expect(po.getByRole('status')).toHaveCount(0);
  await po.getByRole('button', { name: 'Sign contract' }).click();
  await expect(po.getByRole('status')).toContainText('Signed');

  await po.getByRole('tab', { name: 'Pay' }).click();
  await po.getByRole('button', { name: 'Open your portal' }).click();
  await po.getByRole('radio', { name: 'Bank transfer' }).click();
  await expect(po.getByRole('radio', { name: 'Bank transfer' })).toHaveAttribute(
    'aria-checked',
    'true',
  );
  await po.getByRole('button', { name: /Pay USD 8,584/ }).click();
  await expect(po.getByRole('status')).toContainText('Paid');
});

test('sections pass axe, before and after interaction', async ({ page }) => {
  await page.goto('/');
  expect(await serious(page)).toEqual([]);
  const po = page.locator('.hs-po');
  await po.getByRole('tab', { name: 'Ask' }).click();
  await po.getByRole('button', { name: 'Open your portal' }).click();
  await po.getByRole('button', { name: 'Ask', exact: true }).last().click();
  await page.locator('.hs-roles').getByRole('tab', { name: 'Client' }).click();
  await page
    .locator('.hs-ai')
    .getByRole('tab', { name: /Ask anything/ })
    .click();
  expect(await serious(page)).toEqual([]);
});

for (const path of ['/', '/ar', '/ur']) {
  test(`phone 320: no sideways scroll in the sections (${path})`, async ({ browser }) => {
    const ctx = await browser.newContext({
      viewport: { width: 320, height: 700 },
      reducedMotion: 'reduce',
    });
    const page = await ctx.newPage();
    await page.goto(path);
    for (const a of AREAS) {
      await page.locator(a).scrollIntoViewIfNeeded();
      const over = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(over, a).toBeLessThanOrEqual(0);
    }
    await ctx.close();
  });
}

test('the English home shows no Urdu until a visitor picks it', async ({ page }) => {
  await page.goto('/');
  // Letters only Urdu uses (the language picker's "اردو" has none of them).
  const urdu = await page.evaluate(
    () => (document.body.innerText.match(/[ٹڈڑںھہےۓ]/g) ?? []).length,
  );
  expect(urdu).toBe(0);
  await expect(page.locator('#ctry-panel')).toContainText('USD 3,640.00');
});
