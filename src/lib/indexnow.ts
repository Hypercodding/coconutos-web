import 'server-only';
import { SITE_URL } from './site';

/**
 * IndexNow: tells Bing, Yandex, Seznam and Naver that URLs changed, so new posts are crawled in
 * minutes rather than days. Bing's index also feeds ChatGPT search and Copilot.
 * The key is public by design: it is served at /<key>.txt to prove we own the host.
 */
export const INDEXNOW_KEY = 'dc5286fefecb326d4699abf2fa6885e1';

export async function pingIndexNow(urls: string[]) {
  if (process.env.VERCEL_ENV !== 'production' || urls.length === 0) return;
  const host = new URL(SITE_URL).host;
  try {
    await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList: urls,
      }),
    });
  } catch (err) {
    console.error('[indexnow] ping failed', err);
  }
}
