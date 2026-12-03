import { useEffect, useState } from 'react';
import { PROFILE } from '../data';
import { ContactForm } from '../components/ContactForm';
import { Icon } from '../components/Icon';
import { ExternalLink } from '../components/Link';

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  if (!navigator.clipboard) return null;

  return (
    <button
      className="button button-ghost button-small"
      onClick={() => {
        navigator.clipboard.writeText(PROFILE.email).then(() => setCopied(true), () => {});
      }}
      type="button"
    >
      <Icon name={copied ? 'check' : 'copy'} size={16} />
      <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
    </button>
  );
}

export function Contact() {
  return (
    <section aria-labelledby="contact-title" className="section section-raised" id="contact">
      <div className="container contact-grid">
        <div>
          <header className="section-head">
            <h2 id="contact-title">Let's talk</h2>
            <p>
              Teachers, recruiters, potential clients, and fellow students are all
              welcome. Email is the quickest way to reach me.
            </p>
          </header>

          <a className="email-link" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
          <div className="button-row">
            <CopyEmail />
            <ExternalLink className="button button-ghost button-small" href={PROFILE.github}>
              <Icon name="github" size={16} /> GitHub
            </ExternalLink>
          </div>
        </div>

        <div className="form-panel">
          <h3>Write a message</h3>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
