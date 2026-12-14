'use client';

import type { ReactNode } from 'react';
import { submitApplication } from '@/app/actions/leads';
import { applicationSchema, type ApplicationInput } from '@/lib/leads/schemas';
import {
  ErrorSummary,
  FormStatus,
  Honeypot,
  PrivacyNote,
  useLeadForm,
} from '@/components/forms/useLeadForm';
import type { PartnerStrings } from '@/components/forms/PartnerForm';

/** Field ids are `${P}-<name>`: the error summary links to them. */
const P = 'pt';

type A11y = {
  id: string;
  'aria-describedby'?: string;
  'aria-invalid'?: true;
  'aria-errormessage'?: string;
};

/** v2 field: visible label, optional marker, the control, an error in words with an icon, a hint. */
function F({
  name,
  label,
  optional,
  hint,
  error,
  children,
}: {
  name: string;
  label: string;
  optional?: string;
  hint?: string;
  error?: string;
  children: (a: A11y) => ReactNode;
}) {
  const id = `${P}-${name}`;
  const hintId = hint ? `${id}-h` : undefined;
  const errId = error ? `${id}-error` : undefined;
  const describedBy = [errId, hintId].filter(Boolean).join(' ') || undefined;
  return (
    <div className="pt-f">
      <label htmlFor={id}>
        {label}
        {optional ? <span className="pt-opt"> {optional}</span> : null}
      </label>
      {children({
        id,
        'aria-describedby': describedBy,
        ...(error ? { 'aria-invalid': true, 'aria-errormessage': errId } : {}),
      })}
      {error ? (
        <span id={errId} className="pt-err">
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7.5v5.5M12 16.5v.01" />
          </svg>
          {error}
        </span>
      ) : null}
      {hint ? (
        <span id={hintId} className="pt-hint">
          {hint}
        </span>
      ) : null}
    </div>
  );
}

/**
 * The design-partner application in the v2 design. Same schema, Server Action, honeypot and
 * useLeadForm as the original PartnerForm; only the markup and styling are new.
 */
export function PartnerFormV2({
  strings: s,
  locale,
  labelledBy,
}: {
  strings: PartnerStrings;
  locale: string;
  labelledBy: string;
}) {
  const { form, status, pending, summaryRef, statusRef, errorList, onSubmit } =
    useLeadForm<ApplicationInput>({
      schema: applicationSchema,
      defaults: {
        name: '',
        email: '',
        company: '',
        size: '',
        tools: '',
        whatsapp: '',
        why: '',
        website: '',
      },
      action: submitApplication,
      locale,
      order: ['name', 'email', 'company', 'size', 'tools', 'whatsapp', 'why'],
      leadType: 'design_partner',
    });
  const { register, formState } = form;
  const err = (k: keyof ApplicationInput) => {
    const key = formState.errors[k]?.message;
    return key ? (s.errors[key] ?? key) : undefined;
  };
  const labels = {
    name: s.name,
    email: s.email,
    company: s.company,
    size: s.size,
    tools: s.tools,
    whatsapp: s.wa,
    why: s.why,
  };

  return (
    <form
      id="apply"
      className="pt-form"
      aria-labelledby={labelledBy}
      noValidate
      onSubmit={onSubmit}
    >
      <ErrorSummary
        innerRef={summaryRef}
        items={errorList}
        strings={s}
        labels={labels}
        idPrefix={P}
      />
      <FormStatus innerRef={statusRef} status={status} strings={s} />
      <div className="pt-two">
        <F name="name" label={s.name} error={err('name')}>
          {(a) => (
            <input
              {...a}
              type="text"
              autoComplete="name"
              required
              aria-required="true"
              {...register('name')}
            />
          )}
        </F>
        <F name="email" label={s.email} error={err('email')}>
          {(a) => (
            <input
              {...a}
              type="email"
              autoComplete="work email"
              inputMode="email"
              spellCheck={false}
              dir="ltr"
              required
              aria-required="true"
              {...register('email')}
            />
          )}
        </F>
        <F name="company" label={s.company} error={err('company')}>
          {(a) => (
            <input
              {...a}
              type="text"
              autoComplete="organization"
              required
              aria-required="true"
              {...register('company')}
            />
          )}
        </F>
        <F name="size" label={s.size} error={err('size')}>
          {(a) => (
            <select {...a} required aria-required="true" {...register('size')}>
              <option value="">{s.choose}</option>
              {s.sizeOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          )}
        </F>
      </div>
      <F name="tools" label={s.tools} hint={s.toolsHint} error={err('tools')}>
        {(a) => (
          <input
            {...a}
            type="text"
            autoComplete="off"
            required
            aria-required="true"
            {...register('tools')}
          />
        )}
      </F>
      <F name="whatsapp" label={s.wa} optional={s.optional} hint={s.waHint} error={err('whatsapp')}>
        {(a) => (
          <input
            {...a}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            dir="ltr"
            {...register('whatsapp')}
          />
        )}
      </F>
      <F name="why" label={s.why} optional={s.optional} error={err('why')}>
        {(a) => <textarea {...a} rows={4} autoComplete="off" {...register('why')} />}
      </F>
      <Honeypot inputProps={register('website')} label={s.honeypot} />
      <div className="pt-submit">
        <button type="submit" className="btn lead" disabled={pending} aria-disabled={pending}>
          {pending ? s.sending : s.submit}
        </button>
        <span>{s.reply}</span>
      </div>
      <div className="pt-priv">
        <PrivacyNote strings={s} />
      </div>
    </form>
  );
}
