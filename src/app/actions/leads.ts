'use server';

import { headers } from 'next/headers';
import type { z } from 'zod';
import {
  applicationSchema,
  contactSchema,
  newsletterSchema,
  type ActionResult,
} from '@/lib/leads/schemas';
import { rateLimit } from '@/lib/leads/rateLimit';
import { sendLead, type Lead } from '@/lib/leads/sendLead';

async function clientIp() {
  const h = await headers();
  return h.get('x-real-ip') ?? h.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
}

function firstErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? '');
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

async function handle<
  S extends typeof contactSchema | typeof applicationSchema | typeof newsletterSchema,
>(
  schema: S,
  input: unknown,
  locale: string,
  toLead: (data: z.infer<S>) => Omit<Lead, 'locale'>,
): Promise<ActionResult> {
  // Validate on the server too: never trust the browser.
  const parsed = schema.safeParse(input);
  if (!parsed.success)
    return { ok: false, error: 'invalid', fieldErrors: firstErrors(parsed.error) };
  // Honeypot filled: answer like a success so bots learn nothing, and send nothing.
  if (parsed.data.website) return { ok: true };

  const limit = rateLimit(`lead:${await clientIp()}`);
  if (!limit.ok) return { ok: false, error: 'rateLimited' };

  try {
    await sendLead({ ...toLead(parsed.data as z.infer<S>), locale });
    return { ok: true };
  } catch (err) {
    console.error(err);
    return { ok: false, error: 'failed' };
  }
}

export async function submitContact(input: unknown, locale: string): Promise<ActionResult> {
  return handle(contactSchema, input, locale, (d) => ({
    kind: 'contact',
    name: d.name,
    email: d.email,
    // Empty optional fields are left out of the email by sendLead.
    fields: { Company: d.company, 'Team size': d.size, Topic: d.topic, Message: d.message },
  }));
}

export async function submitApplication(input: unknown, locale: string): Promise<ActionResult> {
  return handle(applicationSchema, input, locale, (d) => ({
    kind: 'design-partner',
    name: d.name,
    email: d.email,
    fields: {
      Company: d.company,
      'Team size': d.size,
      'Uses today': d.tools,
      WhatsApp: d.whatsapp,
      'Wants fixed': d.why,
    },
  }));
}

/** Blog "Get notified": the same lead pipeline, type "newsletter". */
export async function submitNewsletter(input: unknown, locale: string): Promise<ActionResult> {
  return handle(newsletterSchema, input, locale, (d) => ({
    kind: 'newsletter',
    name: d.email,
    email: d.email,
    fields: { Wants: 'Email when the first blog posts are published' },
  }));
}
