import { SKILL_GROUPS } from '../data';

export function Skills() {
  return (
    <section aria-labelledby="skills-title" className="section" id="skills">
      <div className="container">
        <header className="section-head">
          <h2 id="skills-title">Skills</h2>
          <p>A toolkit I'm building through coursework, personal study, and projects.</p>
        </header>

        <dl className="skill-list">
          {SKILL_GROUPS.map((group) => (
            <div className="skill-row" key={group.title}>
              <dt>
                <strong>{group.title}</strong>
                <span>{group.body}</span>
              </dt>
              <dd>
                <ul className="chips">
                  {group.items.map((item) => (
                    <li className="chip" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
