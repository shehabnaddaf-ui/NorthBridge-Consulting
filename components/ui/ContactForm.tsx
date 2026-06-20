"use client";

import { useForm, ValidationError } from "@formspree/react";
import { useState, type FormEvent, type ReactNode } from "react";
import { useLanguage } from "@/src/hooks/useLanguage";
import { Button } from "@/components/ui/Button";

const FORMSPREE_FORM_ID =
  process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID ?? "mkolwoby";

type ClientErrors = {
  fullName?: string;
  companyName?: string;
  message?: string;
};

export function ContactForm() {
  const { t } = useLanguage();
  const { contact } = t;
  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID);
  const [clientErrors, setClientErrors] = useState<ClientErrors>({});

  const validate = (formData: FormData): ClientErrors => {
    const nextErrors: ClientErrors = {};
    const fullName = (formData.get("fullName") as string)?.trim();
    const companyName = (formData.get("companyName") as string)?.trim();
    const message = (formData.get("message") as string)?.trim();

    if (!fullName || fullName.length < 2) {
      nextErrors.fullName = contact.validationRequired;
    }
    if (!companyName || companyName.length < 2) {
      nextErrors.companyName = contact.validationRequired;
    }
    if (!message || message.length < 10) {
      nextErrors.message = contact.validationMessageLength;
    }

    return nextErrors;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const formData = new FormData(event.currentTarget);
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      event.preventDefault();
      setClientErrors(validationErrors);
      return;
    }

    setClientErrors({});
    handleSubmit(event);
  };

  if (state.succeeded) {
    return (
      <div
        role="status"
        className="rounded-sm border border-accent/30 bg-accent-glow p-8 text-center"
      >
        <div
          className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent"
          aria-hidden="true"
        >
          ✓
        </div>
        <p className="text-lg font-medium text-text-primary">
          {contact.formSuccess}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <FormField
          id="fullName"
          name="fullName"
          label={contact.formFullName}
          error={clientErrors.fullName}
          required
        />
        <FormField
          id="companyName"
          name="companyName"
          label={contact.formCompanyName}
          error={clientErrors.companyName}
          required
        />
      </div>

      <FormField id="email" name="email" type="email" label={contact.formEmail} required>
        <ValidationError
          prefix=""
          field="email"
          errors={state.errors}
          className="mt-1.5 block text-xs text-red-400"
        />
      </FormField>

      <FormField
        id="message"
        name="message"
        label={contact.formMessage}
        error={clientErrors.message}
        required
        multiline
      >
        <ValidationError
          prefix=""
          field="message"
          errors={state.errors}
          className="mt-1.5 block text-xs text-red-400"
        />
      </FormField>

      {state.errors && (
        <div
          role="alert"
          className="rounded-sm border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
        >
          {contact.formError}
        </div>
      )}

      <Button
        type="submit"
        disabled={state.submitting}
        className="w-full md:w-auto"
      >
        {state.submitting ? contact.formSubmitting : contact.formSubmit}
      </Button>
    </form>
  );
}

type FormFieldProps = {
  id: string;
  name: string;
  label: string;
  error?: string;
  required?: boolean;
  type?: string;
  multiline?: boolean;
  children?: ReactNode;
};

function FormField({
  id,
  name,
  label,
  error,
  required,
  type = "text",
  multiline = false,
  children,
}: FormFieldProps) {
  const inputStyles =
    "w-full rounded-sm border border-white/10 bg-bg-primary/80 px-4 py-3.5 text-text-primary transition-colors placeholder:text-text-secondary/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

  return (
    <div className={multiline ? "md:col-span-2" : ""}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-text-primary">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={5}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputStyles} min-h-[140px] resize-y`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={inputStyles}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
      {children}
    </div>
  );
}
