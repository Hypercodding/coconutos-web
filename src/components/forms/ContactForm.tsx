'use client';

import { submitContact } from '@/app/actions/leads';
import { contactSchema, type ContactInput } from '@/lib/leads/schemas';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import {
  ErrorSummary,
  FormStatus,
  Honeypot,
  PrivacyNote,
  useLeadForm,
  type FormStrings,
} from './useLeadForm';

export type ContactStrings = FormStrings & {
  name: string;
  email: string;
  topic: string;
  topics: string[];
  message: string;
  submit: string;
  reply: string;
};

const P = 'c';

export function ContactForm({
  strings: s,
  locale,
  labelledBy,
}: {
  strings: ContactStrings;
  locale: string;
  labelledBy: string;
}) {
  const { form, status, pending, summaryRef, statusRef, errorList, onSubmit } =
    useLeadForm<ContactInput>({
      schema: contactSchema,
      defaults: { name: '', email: '', topic: s.topics[0] ?? '', message: '', website: '' },
      action: submitContact,
      locale,
      order: ['name', 'email', 'topic', 'message'],
      leadType: 'contact',
    });
  const { register, formState } = form;
  const err = (k: keyof ContactInput) => {
    const key = formState.errors[k]?.message;
    return key ? (s.errors[key] ?? key) : undefined;
  };
  const labels = { name: s.name, email: s.email, topic: s.topic, message: s.message };

  return (
    <form
      aria-labelledby={labelledBy}
      noValidate
      onSubmit={onSubmit}
      className="relative flex flex-col gap-[18px] rounded-[20px] border border-line bg-paper p-5 lg:p-8"
    >
      <ErrorSummary
        innerRef={summaryRef}
        items={errorList}
        strings={s}
        labels={labels}
        idPrefix={P}
      />
      <FormStatus innerRef={statusRef} status={status} strings={s} />
      <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
        <Field id={`${P}-name`} label={s.name} error={err('name')}>
          {(a) => (
            <Input
              {...a}
              type="text"
              autoComplete="name"
              required
              aria-required="true"
              {...register('name')}
            />
          )}
        </Field>
        <Field id={`${P}-email`} label={s.email} error={err('email')}>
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
      </div>
      <Field id={`${P}-topic`} label={s.topic} error={err('topic')}>
        {(a) => (
          <Select {...a} required aria-required="true" {...register('topic')}>
            {s.topics.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </Select>
        )}
      </Field>
      <Field id={`${P}-message`} label={s.message} error={err('message')}>
        {(a) => (
          <Textarea
            {...a}
            required
            aria-required="true"
            autoComplete="off"
            {...register('message')}
          />
        )}
      </Field>
      <Honeypot inputProps={register('website')} label={s.honeypot} />
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" variant="ink" block disabled={pending} aria-disabled={pending}>
          {pending ? s.sending : s.submit}
        </Button>
        <span className="text-sm text-ink-2">{s.reply}</span>
      </div>
      <PrivacyNote strings={s} />
    </form>
  );
}
