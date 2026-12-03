'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRef, useState, useTransition } from 'react';
import {
  useForm,
  type DefaultValues,
  type FieldValues,
  type Path,
  type UseFormRegisterReturn,
} from 'react-hook-form';
import type { z } from 'zod';
import type { ActionResult } from '@/lib/leads/schemas';
import { track } from '@/lib/analytics/track';
import { Link } from '@/i18n/navigation';
import { Icon } from '@/components/ui/Icon';

export type FormStrings = {
  summaryOne: string;
  summaryMany: string;
  errors: Record<string, string>;
  success: string;
  failed: string;
  rateLimited: string;
  sending: string;
  optional: string;
  honeypot: string;
  /** "… See our {link}." */
  privacy: string;
  privacyLink: string;
};

type Status = 'idle' | 'success' | 'failed' | 'rateLimited';

/**
 * react-hook-form + zod on the client, the same schema again in the Server Action.
 * On a failed submit the error summary appears at the top and takes focus.
 */
export function useLeadForm<T extends FieldValues>({
  schema,
  defaults,
  action,
  locale,
  order,
  leadType,
}: {
  schema: z.ZodType<T, T>;
  defaults: DefaultValues<T>;
  action: (input: T, locale: string) => Promise<ActionResult>;
  locale: string;
  /** Field order, so the summary lists problems top to bottom. */
  order: Path<T>[];
  leadType: string;
}) {
  const form = useForm<T>({
    resolver: zodResolver(schema),
    defaultValues: defaults,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    shouldFocusError: false,
  });
  const [status, setStatus] = useState<Status>('idle');
  const [pending, start] = useTransition();
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const focusSummary = () => requestAnimationFrame(() => summaryRef.current?.focus());

  const onInvalid = () => {
    setStatus('idle');
    focusSummary();
  };

  const onValid = (data: T) =>
    start(async () => {
      const res = await action(data, locale);
      if (res.ok) {
        setStatus('success');
        form.reset(defaults);
        track('generate_lead', { form: leadType, language: locale });
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }
      if (res.error === 'invalid' && res.fieldErrors) {
        for (const [k, v] of Object.entries(res.fieldErrors))
          form.setError(k as Path<T>, { type: 'server', message: v });
        focusSummary();
        return;
      }
      setStatus(res.error === 'rateLimited' ? 'rateLimited' : 'failed');
      requestAnimationFrame(() => statusRef.current?.focus());
    });

  const errorList = order
    .map((name) => ({ name, key: form.formState.errors[name]?.message as string | undefined }))
    .filter((e): e is { name: Path<T>; key: string } => Boolean(e.key));

  return {
    form,
    status,
    pending,
    summaryRef,
    statusRef,
    errorList,
    onSubmit: form.handleSubmit(onValid, onInvalid),
  };
}

export function ErrorSummary({
  innerRef,
  items,
  strings,
  labels,
  idPrefix,
}: {
  innerRef: React.RefObject<HTMLDivElement | null>;
  items: { name: string; key: string }[];
  strings: FormStrings;
  labels: Record<string, string>;
  idPrefix: string;
}) {
  if (!items.length) return null;
  const title =
    items.length === 1
      ? strings.summaryOne
      : strings.summaryMany.replace('{count}', String(items.length));
  return (
    <div
      ref={innerRef}
      tabIndex={-1}
      role="alert"
      aria-labelledby={`${idPrefix}-summary`}
      className="flex flex-col gap-2 rounded-xl border-2 border-error bg-error-soft p-4 outline-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
    >
      <h3
        id={`${idPrefix}-summary`}
        className="m-0 flex items-center gap-2 text-base font-semibold text-error"
      >
        <Icon name="alert" size={18} strokeWidth={2.2} />
        {title}
      </h3>
      <ul role="list" className="m-0 flex list-none flex-col gap-1 p-0">
        {items.map((e) => (
          <li key={e.name}>
            <a
              href={`#${idPrefix}-${e.name}`}
              onClick={(ev) => {
                ev.preventDefault();
                const el = document.getElementById(`${idPrefix}-${e.name}`);
                el?.focus();
                el?.scrollIntoView({ block: 'center' });
              }}
              className="text-[15px] font-medium text-error underline"
            >
              {labels[e.name]}: {strings.errors[e.key] ?? e.key}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FormStatus({
  innerRef,
  status,
  strings,
}: {
  innerRef: React.RefObject<HTMLDivElement | null>;
  status: Status;
  strings: FormStrings;
}) {
  const ok = status === 'success';
  const msg = ok
    ? strings.success
    : status === 'failed'
      ? strings.failed
      : status === 'rateLimited'
        ? strings.rateLimited
        : '';
  return (
    <div ref={innerRef} tabIndex={-1} role="status" aria-live="polite" className="outline-none">
      {msg ? (
        <p
          className={
            ok
              ? 'm-0 flex items-start gap-2 rounded-xl border border-lime-line bg-lime-wash p-4 text-[15px] font-medium text-olive'
              : 'm-0 flex items-start gap-2 rounded-xl border-2 border-error bg-error-soft p-4 text-[15px] font-medium text-error'
          }
        >
          <Icon
            name={ok ? 'checkBold' : 'alert'}
            size={18}
            strokeWidth={2.4}
            className="mt-0.5 flex-none"
          />
          {msg}
        </p>
      ) : null}
    </div>
  );
}

/** Hidden honeypot. Off-screen, out of the tab order and hidden from assistive technology. */
export function Honeypot({
  inputProps,
  label,
}: {
  inputProps: UseFormRegisterReturn;
  label: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="absolute -start-[10000px] top-auto h-px w-px overflow-hidden"
    >
      <label>
        {label}
        <input type="text" tabIndex={-1} autoComplete="off" {...inputProps} />
      </label>
    </div>
  );
}

/** One line under each form: what we do with the details, with a link to the privacy policy. */
export function PrivacyNote({ strings }: { strings: FormStrings }) {
  const [pre, post = ''] = strings.privacy.split('{link}');
  return (
    <p className="m-0 text-sm text-ink-2">
      {pre}
      <Link href="/privacy" className="font-medium text-ink underline underline-offset-4">
        {strings.privacyLink}
      </Link>
      {post}
    </p>
  );
}
