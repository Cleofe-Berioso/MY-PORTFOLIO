import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';
import { buildMailto } from './utils';

function visit(url: string) {
  window.history.pushState({}, '', url);
  return render(<App />);
}

describe('Portfolio', () => {
  beforeEach(() => {
    Element.prototype.scrollIntoView = vi.fn();
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  });

  it('shows every section on the home page', () => {
    visit('/');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Cleofe T. Berioso');
    for (const name of ['Selected work', 'About', 'Skills', "Let's talk"]) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument();
    }
    expect(screen.getByRole('img', { name: /Portrait of Cleofe/ })).toBeInTheDocument();
  });

  it('lists both projects with case study and live links', () => {
    visit('/');
    const work = document.getElementById('work')!;
    expect(within(work).getByRole('link', { name: 'Online Business Permit' })).toHaveAttribute(
      'href',
      '/projects/online-business-permit'
    );
    const live = within(work).getByRole('link', { name: /bpos\.site/ });
    expect(live).toHaveAttribute('href', 'https://bpos.site/');
    expect(live).toHaveAttribute('target', '_blank');
    expect(live).toHaveAttribute('rel', 'noopener noreferrer');
    expect(within(work).getByRole('link', { name: /rescuelink-frontend\.vercel\.app/ })).toBeInTheDocument();
  });

  it('keeps About, education and skills details', () => {
    visit('/');
    expect(screen.getAllByText(/Carlos Hilado Memorial State University/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Bachelor of Science in Information Systems/)).toBeInTheDocument();
    for (const t of ['Software development', 'Cybersecurity', 'Software engineering']) {
      expect(screen.getByRole('heading', { name: t })).toBeInTheDocument();
    }
    for (const t of ['Frontend', 'Frameworks and web', 'Programming and data', 'Networking']) {
      expect(screen.getByText(t)).toBeInTheDocument();
    }
  });

  it('nav links scroll to sections and update the URL', () => {
    visit('/');
    const nav = screen.getByRole('navigation', { name: 'Main' });
    fireEvent.click(within(nav).getByRole('link', { name: 'Skills' }));
    expect(window.location.hash).toBe('#skills');
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
  });

  it.each([
    ['/about', 'about'],
    ['/education', 'about'],
    ['/projects', 'work'],
    ['/skills', 'skills'],
    ['/contact', 'contact'],
  ])('redirects old page %s to the home section', (path, section) => {
    visit(path);
    expect(window.location.pathname).toBe('/');
    expect(window.location.hash).toBe(`#${section}`);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Cleofe T. Berioso');
  });

  it('renders a case study with only confirmed sections', () => {
    visit('/projects/online-business-permit');
    expect(screen.getByRole('heading', { level: 1, name: 'Online Business Permit' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: "What it's for" })).toBeInTheDocument();
    expect(screen.queryByText(/not yet confirmed/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'My role' })).not.toBeInTheDocument();
    expect(screen.getByText('Next.js')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Visit Online Business Permit/ })).toHaveAttribute(
      'href',
      'https://bpos.site/'
    );
    expect(document.title).toMatch(/^Online Business Permit/);
  });

  it('moves between case studies and back to the work list', () => {
    visit('/projects/online-business-permit');
    fireEvent.click(
      within(screen.getByRole('navigation', { name: 'More projects' })).getByRole('link', {
        name: 'Rescue Link',
      })
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Rescue Link' })).toBeInTheDocument();
    expect(screen.queryByText('Built with')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /All work/ }));
    expect(window.location.pathname).toBe('/');
    expect(window.location.hash).toBe('#work');
    expect(screen.getByRole('heading', { level: 2, name: 'Selected work' })).toBeInTheDocument();
  });

  it('validates the contact form and builds an email draft', () => {
    visit('/');
    const form = document.querySelector('form')!;
    fireEvent.click(within(form).getByRole('button', { name: /Open in email app/ }));
    expect(screen.getByText('Enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Write a message.')).toBeInTheDocument();
    expect(screen.getByLabelText('Your name')).toHaveFocus();

    expect(
      buildMailto({ name: 'Ana', subject: '', message: 'Hello there' })
    ).toBe(
      'mailto:berioso.chmsu@gmail.com?subject=Message%20from%20Ana&body=Hello%20there%0A%0A%E2%80%94%20Ana'
    );
  });

  it('shows the email address as a mailto link', () => {
    visit('/');
    const links = screen.getAllByRole('link', { name: 'berioso.chmsu@gmail.com' });
    expect(links[0]).toHaveAttribute('href', 'mailto:berioso.chmsu@gmail.com');
  });

  it('opens and closes the mobile menu', () => {
    visit('/');
    const button = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(document.body).toHaveClass('menu-open');

    const menu = screen.getByRole('navigation', { name: 'Mobile' });
    fireEvent.click(within(menu).getByRole('link', { name: 'Contact' }));
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(document.body).not.toHaveClass('menu-open');
    expect(window.location.hash).toBe('#contact');
  });

  it('shows a 404 for unknown pages with a way home', () => {
    visit('/nope');
    expect(screen.getByRole('heading', { name: "This page doesn't exist." })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: 'Go to the homepage' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Cleofe T. Berioso');
  });

  it('shows a 404 for unknown project slugs', () => {
    visit('/projects/does-not-exist');
    expect(screen.getByRole('heading', { name: "This page doesn't exist." })).toBeInTheDocument();
  });
});
