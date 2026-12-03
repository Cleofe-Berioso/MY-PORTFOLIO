import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data';
import { Icon } from './Icon';
import { Link, type Navigate } from './Link';

interface HeaderProps {
  isHome: boolean;
  navigate: Navigate;
  /** Section to highlight when not on the home page (e.g. "work" on a case study). */
  forcedSection: string | null;
}

const SPY_SECTIONS = [...NAV_ITEMS.map((n) => n.section), 'contact'];

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // A thin band across the middle of the viewport decides the current section.
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SPY_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [enabled]);

  return active;
}

export function Header({ isHome, navigate, forcedSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const spied = useActiveSection(isHome);
  const active = isHome ? spied : forcedSection;

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const go = (to: string) => {
    setMenuOpen(false);
    navigate(to);
  };

  const links = NAV_ITEMS.map((item) => (
    <Link
      key={item.section}
      aria-current={active === item.section ? 'true' : undefined}
      className="nav-link"
      navigate={go}
      to={`/#${item.section}`}
    >
      {item.label}
    </Link>
  ));

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="wordmark" navigate={go} to="/" aria-label={`${PROFILE.name}, home`}>
          Cleofe Berioso
        </Link>

        <nav aria-label="Main" className="nav-desktop">
          {links}
          <Link
            aria-current={active === 'contact' ? 'true' : undefined}
            className="button button-small"
            navigate={go}
            to="/#contact"
          >
            Contact
          </Link>
        </nav>

        <button
          aria-controls="mobile-menu"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <Icon name={menuOpen ? 'x' : 'menu'} size={24} />
        </button>
      </div>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} id="mobile-menu">
        <nav aria-label="Mobile" className="container mobile-menu-inner">
          {links}
          <Link className="nav-link" navigate={go} to="/#contact">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
