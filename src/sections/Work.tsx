import { PROJECTS } from '../data';
import { Icon } from '../components/Icon';
import { ExternalLink, Link, type Navigate } from '../components/Link';
import { hostname } from '../utils';

export function Work({ navigate }: { navigate: Navigate }) {
  return (
    <section aria-labelledby="work-title" className="section" id="work">
      <div className="container">
        <header className="section-head">
          <h2 id="work-title">Selected work</h2>
          <p>Web applications I've worked on while studying. Both are live.</p>
        </header>

        <ol className="project-list">
          {PROJECTS.map((project) => (
            <li className="project" key={project.slug}>
              <div className="project-meta">
                <span>{project.kind}</span>
                {project.technology.length > 0 && (
                  <span>{project.technology.join(', ')}</span>
                )}
              </div>
              <div className="project-body">
                <h3>
                  <Link navigate={navigate} to={`/projects/${project.slug}`}>
                    {project.title}
                  </Link>
                </h3>
                <p>{project.summary}</p>
              </div>
              <div className="project-links">
                <Link
                  className="text-link"
                  navigate={navigate}
                  to={`/projects/${project.slug}`}
                >
                  Read case study
                </Link>
                <ExternalLink className="text-link" href={project.href}>
                  {hostname(project.href)} <Icon name="external" size={15} />
                </ExternalLink>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
