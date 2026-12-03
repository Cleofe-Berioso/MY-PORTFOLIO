import { useState } from 'react';
import { PROFILE } from '../data';
import { Icon } from './Icon';
import { buildMailto } from '../utils';

type Field = 'name' | 'subject' | 'message';
type Errors = Partial<Record<Field, string>>;

const EMPTY = { name: '', subject: '', message: '' };

/**
 * The site has no backend, so the form drafts an email in the visitor's own
 * email app instead of pretending to send.
 */
export function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  const update = (field: Field, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setOpened(false);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!form.name.trim()) next.name = 'Enter your name.';
    if (!form.message.trim()) next.message = 'Write a message.';
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = (['name', 'message'] as Field[]).find((f) => next[f]);
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    window.location.href = buildMailto(form);
    setOpened(true);
  };

  const field = (id: Field, label: string, hint?: string, multiline = false) => {
    const inputId = `contact-${id}`;
    const describedBy = [errors[id] && `${inputId}-error`, hint && `${inputId}-hint`]
      .filter(Boolean)
      .join(' ');
    const shared = {
      id: inputId,
      name: id,
      value: form[id],
      'aria-invalid': Boolean(errors[id]) || undefined,
      'aria-describedby': describedBy || undefined,
    };
    return (
      <div className="field">
        <label htmlFor={inputId}>
          {label}
          {hint && (
            <span className="field-hint" id={`${inputId}-hint`}>
              {hint}
            </span>
          )}
        </label>
        {multiline ? (
          <textarea
            {...shared}
            onChange={(e) => update(id, e.target.value)}
            rows={5}
          />
        ) : (
          <input {...shared} onChange={(e) => update(id, e.target.value)} type="text" />
        )}
        {errors[id] && (
          <p className="field-error" id={`${inputId}-error`}>
            {errors[id]}
          </p>
        )}
      </div>
    );
  };

  return (
    <form className="contact-form" noValidate onSubmit={onSubmit}>
      <div className="form-row">
        {field('name', 'Your name')}
        {field('subject', 'Subject', 'Optional')}
      </div>
      {field('message', 'Message', undefined, true)}
      <div className="form-actions">
        <button className="button" type="submit">
          <Icon name="mail" /> Open in email app
        </button>
        <p className="form-note" role="status">
          {opened
            ? `Your email app should open with the message ready. If nothing happened, write to ${PROFILE.email}.`
            : 'This drafts the message in your email app, ready to send.'}
        </p>
      </div>
    </form>
  );
}
