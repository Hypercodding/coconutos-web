import { revalidatePath, revalidateTag } from 'next/cache';
import { type NextRequest, NextResponse } from 'next/server';
import { parseBody } from 'next-sanity/webhook';
import { SANITY_TAG } from '@/lib/sanity/client';
import { pingIndexNow } from '@/lib/indexnow';
import { SITE_URL } from '@/lib/site';

/**
 * Sanity webhook → on-demand ISR. Configure a GROQ-powered webhook in Sanity that POSTs to
 * /api/revalidate with the secret SANITY_REVALIDATE_SECRET; the signature is verified.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret)
    return NextResponse.json(
      { ok: false, message: 'SANITY_REVALIDATE_SECRET is not set' },
      { status: 500 },
    );
  try {
    const { isValidSignature, body } = await parseBody<{ _type?: string; slug?: string }>(
      req,
      secret,
      true,
    );
    if (!isValidSignature)
      return NextResponse.json({ ok: false, message: 'Invalid signature' }, { status: 401 });
    revalidateTag(SANITY_TAG);
    revalidatePath('/[locale]/blog', 'page');
    if (body?.slug) revalidatePath(`/[locale]/blog/${body.slug}`, 'page');
    revalidatePath('/sitemap.xml');
    // Tell IndexNow engines what changed: the post (if any), the blog index and the sitemap.
    await pingIndexNow([
      ...(body?.slug ? [`${SITE_URL}/blog/${body.slug}`] : []),
      `${SITE_URL}/blog`,
      `${SITE_URL}/sitemap.xml`,
    ]);
    return NextResponse.json({ ok: true, revalidated: true, type: body?._type ?? null });
  } catch (err) {
    return NextResponse.json({ ok: false, message: (err as Error).message }, { status: 400 });
  }
}
