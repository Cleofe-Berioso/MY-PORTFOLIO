import { PROFILE } from '../data';
import { Icon } from './Icon';
import { ExternalLink } from './Link';

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {YEAR} {PROFILE.name}
        </p>
        <div className="footer-links">
          <a href={`mailto:${PROFILE.email}`}>Email</a>
          <ExternalLink href={PROFILE.github}>GitHub</ExternalLink>
          <button
            className="to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            type="button"
          >
            Back to top <Icon name="arrow-up" size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
