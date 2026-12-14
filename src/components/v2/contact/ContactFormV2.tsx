'use client';

import type { ReactNode } from 'react';
import { submitContact } from '@/app/actions/leads';
import { contactSchema, type ContactInput } from '@/lib/leads/schemas';
import {
  ErrorSummary,
  FormStatus,
  Honeypot,
  PrivacyNote,
  useLeadForm,
  type FormStrings,
} from '@/components/forms/useLeadForm';

export type ContactV2Strings = FormStrings & {
  formEy: string;
  formH: string;
  formP: string;
  name: string;
  email: string;
  company: string;
  size: string;
  choose: string;
  sizes: { v: string; t: string }[];
  msg: string;
  msgHint: string;
  send: string;
  replyNote: string;
  reqNote: string;
};

/** The id prefix: fields are con-name, con-email, … so the error summary can link to them. */
const P = 'con';
type Key = 'name' | 'email' | 'company' | 'size' | 'message';
const ORDER: Key[] = ['name', 'email', 'company', 'size', 'message'];

/**
 * Contact form in the v2 design. Same pipeline as before: react-hook-form + zod (contactSchema)
 * in the browser, the same schema in the submitContact Server Action, a honeypot and rate limit.
 */
export function ContactFormV2({ s, locale }: { s: ContactV2Strings; locale: string }) {
  const { form, status, pending, summaryRef, statusRef, errorList, onSubmit } =
    useLeadForm<ContactInput>({
      schema: contactSchema,
      defaults: { name: '', email: '', company: '', size: '', message: '', website: '' },
      action: submitContact,
      locale,
      order: ORDER,
      leadType: 'contact',
    });
  const { register, formState } = form;
  const labels: Record<Key, string> = {
    name: s.name,
    email: s.email,
    company: s.company,
    size: s.size,
    message: s.msg,
  };

  /** Label, control and error for one field; the control gets ids and ARIA from here. */
  const field = (
    k: Key,
    required: boolean,
    control: (a: {
      id: string;
      'aria-describedby'?: string;
      'aria-invalid'?: true;
      'aria-errormessage'?: string;
    }) => ReactNode,
    opts: { wide?: boolean; hint?: string } = {},
  ) => {
    const id = `${P}-${k}`;
    const key = formState.errors[k]?.message;
    const error = key ? (s.errors[key] ?? key) : undefined;
    const errId = error ? `${id}-error` : undefined;
    const hintId = opts.hint ? `${id}-hint` : undefined;
    const describedBy = [errId, hintId].filter(Boolean).join(' ') || undefined;
    return (
      <div className={opts.wide ? 'con-f w' : 'con-f'}>
        <label htmlFor={id}>
          {labels[k]}{' '}
          {required ? (
            <span className="req" aria-hidden="true">
              *
            </span>
          ) : (
            <span className="opt">{s.optional}</span>
          )}
        </label>
        {opts.hint ? (
          <p className="hint" id={hintId}>
            {opts.hint}
          </p>
        ) : null}
        {control({
          id,
          'aria-describedby': describedBy,
          ...(error ? { 'aria-invalid': true, 'aria-errormessage': errId } : {}),
        })}
        {error ? (
          <span id={errId} className="con-err">
            <svg className="ico s" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7.5v5.5M12 16.5h.01" />
            </svg>
            {error}
          </span>
        ) : null}
      </div>
    );
  };

  return (
    <form className="con-form" aria-labelledby="con-form-h" noValidate onSubmit={onSubmit}>
      <span className="lglow" aria-hidden="true" />
      <span className="glass" aria-hidden="true" />
      <span className="eyebrow">{s.formEy}</span>
      <h2 id="con-form-h">{s.formH}</h2>
      <p className="sub">{s.formP}</p>
      <div className="con-msgs">
        <ErrorSummary
          innerRef={summaryRef}
          items={errorList}
          strings={s}
          labels={labels}
          idPrefix={P}
        />
        <FormStatus innerRef={statusRef} status={status} strings={s} />
      </div>
      <div className="con-fields">
        {field('name', true, (a) => (
          <input
            {...a}
            className="con-in"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            {...register('name')}
          />
        ))}
        {field('email', true, (a) => (
          <input
            {...a}
            className="con-in"
            type="email"
            dir="ltr"
            autoComplete="email"
            inputMode="email"
            spellCheck={false}
            required
            aria-required="true"
            {...register('email')}
          />
        ))}
        {field('company', false, (a) => (
          <input
            {...a}
            className="con-in"
            type="text"
            autoComplete="organization"
            {...register('company')}
          />
        ))}
        {field('size', false, (a) => (
          <select {...a} className="con-in sel" {...register('size')}>
            <option value="">{s.choose}</option>
            {s.sizes.map((o) => (
              <option key={o.v} value={o.v}>
                {o.t}
              </option>
            ))}
          </select>
        ))}
        {field(
          'message',
          true,
          (a) => (
            <textarea
              {...a}
              className="con-in ta"
              rows={5}
              required
              aria-required="true"
              autoComplete="off"
              {...register('message')}
            />
          ),
          { wide: true, hint: s.msgHint },
        )}
      </div>
      <Honeypot inputProps={register('website')} label={s.honeypot} />
      <div className="con-send">
        <button type="submit" className="btn lead" disabled={pending} aria-disabled={pending}>
          {pending ? s.sending : s.send}
        </button>
        <span>{s.replyNote}</span>
      </div>
      <p className="con-reqn">
        <span className="req" aria-hidden="true">
          *
        </span>{' '}
        {s.reqNote}
      </p>
      <div className="con-privacy">
        <PrivacyNote strings={s} />
      </div>
    </form>
  );
}
