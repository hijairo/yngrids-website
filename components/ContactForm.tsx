"use client";

import { FormEvent, useState } from "react";

type Fields = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const empty: Fields = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [sentName, setSentName] = useState("");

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

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate(fields);
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSentName(fields.name.trim());
    setFields(empty);
  }

  if (sentName) {
    return (
      <div className="border-t border-ink pt-8" role="status">
        <p className="font-serif text-4xl tracking-tight">Thank you, {sentName}.</p>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
          This is a preview of the studio site, so the note stays in your browser and is not delivered.
        </p>
        <button
          type="button"
          className="mt-8 text-[0.72rem] uppercase tracking-[0.22em] text-ink"
          onClick={() => setSentName("")}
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
      <Field
        id="subject"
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
          className="mt-3 w-full resize-y border-b border-line bg-transparent py-3 text-base text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink"
          placeholder="A commission, a collaboration, or a question."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <span id="message-error" className="mt-2 block text-sm text-clay">
            {errors.message}
          </span>
        )}
      </label>
      <button
        type="submit"
        className="mt-2 inline-flex h-12 w-full items-center justify-between border border-ink px-5 text-[0.72rem] uppercase tracking-[0.22em] text-ink transition-colors hover:bg-ink hover:text-paper sm:w-64"
      >
        Send note
        <span aria-hidden="true">→</span>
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
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block" htmlFor={id}>
      <span className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">{label}</span>
      <input
        id={id}
        name={id}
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
