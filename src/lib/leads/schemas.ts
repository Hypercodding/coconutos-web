import { z } from 'zod';

/**
 * Shared by the browser (react-hook-form) and the Server Action. Messages are *keys* into
 * Form.errors in messages/*.json, so the same schema produces translated errors anywhere.
 */
const name = z.string().trim().min(1, 'nameRequired').max(120, 'tooLong');
const email = z.string().trim().min(1, 'emailRequired').max(200, 'tooLong').email('emailInvalid');

export const contactSchema = z.object({
  name,
  email,
  /** Optional since the v2 contact page, which asks for company and team size instead. */
  company: z.string().trim().max(160, 'tooLong').optional().or(z.literal('')),
  size: z.string().trim().max(40, 'tooLong').optional().or(z.literal('')),
  topic: z.string().trim().max(80, 'tooLong').optional().or(z.literal('')),
  message: z.string().trim().min(1, 'messageRequired').min(10, 'messageShort').max(5000, 'tooLong'),
  /** Honeypot: hidden from people; bots fill it. Checked in the Server Action. */
  website: z.string().optional(),
});
export type ContactInput = z.infer<typeof contactSchema>;

export const applicationSchema = z.object({
  name,
  email,
  company: z.string().trim().min(1, 'companyRequired').max(160, 'tooLong'),
  size: z.string().trim().min(1, 'sizeRequired').max(40, 'tooLong'),
  tools: z.string().trim().min(1, 'toolsRequired').max(500, 'tooLong'),
  whatsapp: z.string().trim().max(40, 'tooLong').optional().or(z.literal('')),
  why: z.string().trim().max(5000, 'tooLong').optional().or(z.literal('')),
  website: z.string().optional(),
});
export type ApplicationInput = z.infer<typeof applicationSchema>;

/** "Get notified" on the empty blog: just an email. */
export const newsletterSchema = z.object({ email, website: z.string().optional() });
export type NewsletterInput = z.infer<typeof newsletterSchema>;

export type ActionResult =
  | { ok: true }
  | {
      ok: false;
      error: 'invalid' | 'rateLimited' | 'failed';
      fieldErrors?: Record<string, string>;
    };
