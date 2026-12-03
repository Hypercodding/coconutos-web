// Full-page screenshots of key pages at desktop and phone widths, saved to _shots/.
// Usage: pnpm build && pnpm start (in another shell), then `pnpm shots` (SHOTS_BASE_URL to override).
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const base = process.env.SHOTS_BASE_URL ?? 'http://localhost:3000';
const pages = [
  ['home', '/'],
  ['pricing-en', '/pricing'],
  ['pricing-ar', '/ar/pricing'],
  ['contact', '/contact'],
];
const widths = [1440, 390];

await mkdir('_shots', { recursive: true });
const browser = await chromium.launch(
  process.env.PLAYWRIGHT_CHROMIUM_PATH
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH }
    : {},
);
for (const width of widths) {
  const context = await browser.newContext({
    viewport: { width, height: width > 600 ? 900 : 844 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  });
  // Hide the consent dialog so it does not cover the page.
  await context.addCookies([{ name: 'coconut_consent', value: 'v1.a0.d0', url: base }]);
  const page = await context.newPage();
  for (const [name, path] of pages) {
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const file = `_shots/${name}-${width}.png`;
    await page.screenshot({ path: file, fullPage: true });
    console.log(file);
  }
  await context.close();
}
await browser.close();
