import { GOAL_TEXT, INTERESTS, INTRO_TEXT, PROFILE } from '../data';

export function About() {
  return (
    <section aria-labelledby="about-title" className="section section-raised" id="about">
      <div className="container">
        <header className="section-head">
          <h2 id="about-title">About</h2>
        </header>

        <div className="about-grid">
          <div className="prose">
            <p className="about-lead">{INTRO_TEXT}</p>
            <p>{GOAL_TEXT}</p>
          </div>

          <dl className="facts">
            <div>
              <dt>Studying</dt>
              <dd>{PROFILE.program} (BSIS)</dd>
            </div>
            <div>
              <dt>University</dt>
              <dd>{PROFILE.university}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Information systems, programming, and practical applications of technology</dd>
            </div>
          </dl>
        </div>

        <h3 className="subhead">What I want to learn more about</h3>
        <ul className="interests">
          {INTERESTS.map((item) => (
            <li key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
