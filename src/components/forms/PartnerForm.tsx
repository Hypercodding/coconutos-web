'use client';

import { submitApplication } from '@/app/actions/leads';
import { applicationSchema, type ApplicationInput } from '@/lib/leads/schemas';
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

export type PartnerStrings = FormStrings & {
  name: string;
  email: string;
  company: string;
  size: string;
  sizeOptions: string[];
  choose: string;
  tools: string;
  toolsHint: string;
  wa: string;
  waHint: string;
  why: string;
  submit: string;
  reply: string;
};

const P = 'a';

export function PartnerForm({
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
      aria-labelledby={labelledBy}
      noValidate
      onSubmit={onSubmit}
      className="relative flex flex-col gap-[18px] rounded-[20px] border border-line bg-paper p-5 shadow-[0_1px_2px_rgba(18,26,22,0.04)] lg:p-8"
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
              autoComplete="work email"
              inputMode="email"
              spellCheck={false}
              required
              aria-required="true"
              {...register('email')}
            />
          )}
        </Field>
        <Field id={`${P}-company`} label={s.company} error={err('company')}>
          {(a) => (
            <Input
              {...a}
              type="text"
              autoComplete="organization"
              required
              aria-required="true"
              {...register('company')}
            />
          )}
        </Field>
        <Field id={`${P}-size`} label={s.size} error={err('size')}>
          {(a) => (
            <Select {...a} required aria-required="true" {...register('size')}>
              <option value="">{s.choose}</option>
              {s.sizeOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </Select>
          )}
        </Field>
      </div>
      <Field id={`${P}-tools`} label={s.tools} hint={s.toolsHint} error={err('tools')}>
        {(a) => (
          <Input
            {...a}
            type="text"
            autoComplete="off"
            required
            aria-required="true"
            {...register('tools')}
          />
        )}
      </Field>
      <Field
        id={`${P}-whatsapp`}
        label={s.wa}
        hint={s.waHint}
        optionalLabel={s.optional}
        error={err('whatsapp')}
      >
        {(a) => (
          <Input {...a} type="tel" autoComplete="tel" inputMode="tel" {...register('whatsapp')} />
        )}
      </Field>
      <Field id={`${P}-why`} label={s.why} optionalLabel={s.optional} error={err('why')}>
        {(a) => <Textarea {...a} autoComplete="off" {...register('why')} />}
      </Field>
      <Honeypot inputProps={register('website')} label={s.honeypot} />
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" block disabled={pending} aria-disabled={pending}>
          {pending ? s.sending : s.submit}
        </Button>
        <span className="text-sm text-ink-2">{s.reply}</span>
      </div>
      <PrivacyNote strings={s} />
    </form>
  );
}
