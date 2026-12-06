"use client";

import { useForm, ValidationError } from "@formspree/react";
import { FormEvent, useRef, useState } from "react";

type Fields = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const empty: Fields = { name: "", email: "", subject: "", message: "" };
const formId = "xqpbkqwy";

export function ContactForm() {
  const [state, handleSubmit, reset] = useForm(formId);
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const sentName = useRef("");

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate(values: Fields) {
    const next: Partial<Fields> = {};
    if (!values.name.trim()) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (values.message.trim().length < 12) {
      next.message = "Please write at least a sentence.";
    }
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    const next = validate(fields);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      event.preventDefault();
      return;
    }
    sentName.current = fields.name.trim();
    await handleSubmit(event);
  }

  if (state.succeeded) {
    return (
      <div className="border-t border-ink pt-8" role="status">
        <p className="font-serif text-4xl tracking-tight">Thank you, {sentName.current}.</p>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
          Your message was sent. We will reply by email.
        </p>
        <button
          type="button"
          className="mt-8 text-[0.72rem] uppercase tracking-[0.22em] text-ink"
          onClick={() => {
            reset();
            setFields(empty);
          }}
        >
          Write another note
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
      <Field
        id="name"
        label="Name"
        value={fields.name}
        error={errors.name}
        autoComplete="name"
        onChange={(value) => update("name", value)}
      />
      <Field
        id="email"
        label="Email"
        type="email"
        value={fields.email}
        error={errors.email}
        autoComplete="email"
        onChange={(value) => update("email", value)}
      />
      <ValidationError errors={state.errors} field="email" className="-mt-6 text-sm text-clay" />
      <Field
        id="subject"
        name="_subject"
        label="Subject"
        value={fields.subject}
        autoComplete="off"
        onChange={(value) => update("subject", value)}
      />
      <label className="block" htmlFor="message">
        <span className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Message</span>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={fields.message}
          onChange={(event) => update("message", event.target.value)}
          className="mt-3 w-full resize-y border-b border-line bg-transparent py-3 text-base text-ink outline-none transition-colors focus:border-ink"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <span id="message-error" className="mt-2 block text-sm text-clay">
            {errors.message}
          </span>
        )}
      </label>
      <ValidationError errors={state.errors} field="message" className="-mt-6 text-sm text-clay" />
      <ValidationError errors={state.errors} className="text-sm text-clay" />
      <button
        type="submit"
        disabled={state.submitting}
        className="mt-2 inline-flex h-12 w-full items-center justify-center border border-ink px-5 text-[0.72rem] uppercase tracking-[0.22em] text-ink transition-colors hover:bg-ink hover:text-paper disabled:opacity-60 sm:w-64"
      >
        {state.submitting ? "Sending" : "Send"}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  name,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  name?: string;
}) {
  return (
    <label className="block" htmlFor={id}>
      <span className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">{label}</span>
      <input
        id={id}
        name={name ?? id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-3 w-full border-b border-line bg-transparent py-3 text-base text-ink outline-none transition-colors focus:border-ink"
      />
      {error && (
        <span id={`${id}-error`} className="mt-2 block text-sm text-clay">
          {error}
        </span>
      )}
    </label>
  );
}
