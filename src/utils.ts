import { PROFILE } from './data';

export function hostname(href: string) {
  try {
    return new URL(href).hostname.replace(/^www\./, '');
  } catch {
    return href;
  }
}

export interface MessageDraft {
  name: string;
  subject: string;
  message: string;
}

export function buildMailto(form: MessageDraft): string {
  const subject = form.subject.trim() || `Message from ${form.name.trim()}`;
  const body = `${form.message.trim()}\n\n— ${form.name.trim()}`;
  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
