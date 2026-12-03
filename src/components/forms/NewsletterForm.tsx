'use client';

import { submitNewsletter } from '@/app/actions/leads';
import { newsletterSchema, type NewsletterInput } from '@/lib/leads/schemas';
import { Button } from '@/components/ui/Button';
import { Field, Input } from '@/components/ui/Field';
import {
  ErrorSummary,
  FormStatus,
  Honeypot,
  PrivacyNote,
  useLeadForm,
  type FormStrings,
} from './useLeadForm';

export type NewsletterStrings = FormStrings & { email: string; submit: string };

const P = 'n';

/** One email field and a button: "Get notified" on the empty blog. */
export function NewsletterForm({
  strings: s,
  locale,
  labelledBy,
}: {
  strings: NewsletterStrings;
  locale: string;
  labelledBy: string;
}) {
  const { form, status, pending, summaryRef, statusRef, errorList, onSubmit } =
    useLeadForm<NewsletterInput>({
      schema: newsletterSchema,
      defaults: { email: '', website: '' },
      action: submitNewsletter,
      locale,
      order: ['email'],
      leadType: 'newsletter',
    });
  const { register, formState } = form;
  const key = formState.errors.email?.message;
  return (
    <form
      aria-labelledby={labelledBy}
      noValidate
      onSubmit={onSubmit}
      className="relative flex flex-col gap-4"
    >
      <ErrorSummary
        innerRef={summaryRef}
        items={errorList}
        strings={s}
        labels={{ email: s.email }}
        idPrefix={P}
      />
      <FormStatus innerRef={statusRef} status={status} strings={s} />
      <div className="flex flex-wrap items-end gap-3">
        <Field
          id={`${P}-email`}
          label={s.email}
          error={key ? (s.errors[key] ?? key) : undefined}
          className="min-w-0 flex-[1_1_260px]"
        >
          {(a) => (
            <Input
              {...a}
              type="email"
              autoComplete="email"
              inputMode="email"
              spellCheck={false}
              required
              aria-required="true"
              {...register('email')}
            />
          )}
        </Field>
        <Button type="submit" variant="ink" block disabled={pending} aria-disabled={pending}>
          {pending ? s.sending : s.submit}
        </Button>
      </div>
      <Honeypot inputProps={register('website')} label={s.honeypot} />
      <PrivacyNote strings={s} />
    </form>
  );
}
