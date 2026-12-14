import 'server-only';
import { Resend } from 'resend';

export type Lead = {
  kind: 'contact' | 'design-partner' | 'newsletter';
  name: string;
  email: string;
  locale: string;
  /** Remaining fields, shown in the email as label: value lines. */
  fields: Record<string, string | undefined>;
};

const TO = process.env.LEADS_TO_EMAIL || 'hello@coconutos.app';
const FROM = process.env.LEADS_FROM_EMAIL || 'Coconut OS website <leads@coconutos.app>';

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );

function render(lead: Lead) {
  const rows: [string, string][] = [
    ['Name', lead.name],
    ['Email', lead.email],
    ['Language', lead.locale],
    ...Object.entries(lead.fields).filter((e): e is [string, string] => Boolean(e[1])),
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `<table cellpadding="6" style="font-family:system-ui,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><th align="left" valign="top" style="color:#5A645F">${escapeHtml(k)}</th><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join('')}</table>`;
  return { text, html };
}

/**
 * The single place leads leave the site. Today: an email through Resend.
 * - RESEND_API_KEY missing in development: the lead is logged and treated as sent.
 * - RESEND_API_KEY missing in production: throws, so the form shows a clear failure instead of
 *   silently dropping enquiries.
 */
export async function sendLead(lead: Lead): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const subject =
    lead.kind === 'contact'
      ? `Website enquiry from ${lead.name}`
      : lead.kind === 'newsletter'
        ? `Blog sign-up: ${lead.email}`
        : `Design partner application: ${lead.fields.Company ?? lead.name}`;
  const { text, html } = render(lead);

  if (!key) {
    if (process.env.NODE_ENV !== 'production' || process.env.LEADS_DRY_RUN === '1') {
      console.info(`[sendLead] RESEND_API_KEY not set; lead not emailed.\n${subject}\n${text}`);
      return;
    }
    throw new Error(
      'sendLead: RESEND_API_KEY is not set. Configure it (and LEADS_TO_EMAIL) in the deployment environment.',
    );
  }

  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from: FROM,
    to: TO,
    replyTo: lead.email,
    subject,
    text,
    html,
  });
  if (error) throw new Error(`sendLead: Resend rejected the email: ${error.message}`);
}
