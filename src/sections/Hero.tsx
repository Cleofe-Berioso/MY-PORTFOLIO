import profilePhoto from '../assets/profile.jpg';
import { PROFILE } from '../data';
import { Starfield } from '../components/Starfield';
import { Link, type Navigate } from '../components/Link';

export function Hero({ navigate }: { navigate: Navigate }) {
  return (
    <section aria-labelledby="hero-title" className="hero">
      <Starfield />
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 id="hero-title">{PROFILE.name}</h1>
          <p className="hero-lead">
            Information Systems student at {PROFILE.university}, building
            practical web applications and learning how to make them secure.
          </p>
          <div className="button-row">
            <Link className="button" navigate={navigate} to="/#work">
              See my work
            </Link>
            <Link className="button button-ghost" navigate={navigate} to="/#contact">
              Get in touch
            </Link>
          </div>
          <p className="availability">
            <span aria-hidden="true" className="status-dot" /> Open to
            opportunities and project work
          </p>
        </div>

        <div className="moon">
          <div className="moon-disc">
            <img
            alt={`Portrait of ${PROFILE.name}`}
            className="moon-photo"
            height={1024}
            src={profilePhoto}
              width={1024}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
