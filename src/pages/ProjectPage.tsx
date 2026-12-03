import { useEffect } from 'react';
import { PROFILE, PROJECTS } from '../data';
import type { Project } from '../types';
import { Icon } from '../components/Icon';
import { ExternalLink, Link, type Navigate } from '../components/Link';
import { hostname } from '../utils';

interface Props {
  project: Project;
  navigate: Navigate;
}

export function ProjectPage({ project, navigate }: Props) {
  useEffect(() => {
    const previous = document.title;
    document.title = `${project.title} | ${PROFILE.name}`;
    return () => {
      document.title = previous;
    };
  }, [project.title]);

  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  // Only sections with confirmed content are shown.
  const sections = [
    { title: "What it's for", body: project.purpose },
    { title: 'My role', body: project.role },
    { title: 'How it was built', body: project.process },
    { title: 'What I learned', body: project.lessons },
  ].filter((s): s is { title: string; body: string } => Boolean(s.body));

  return (
    <article className="case">
      <div className="container">
        <Link className="back-link" navigate={navigate} to="/#work">
          <Icon name="arrow-left" size={16} /> All work
        </Link>

        <header className="case-head">
          <h1>{project.title}</h1>
          <p className="case-summary">{project.summary}</p>
        </header>

        <dl className="case-facts">
          <div>
            <dt>Type</dt>
            <dd>{project.kind}</dd>
          </div>
          {project.technology.length > 0 && (
            <div>
              <dt>Built with</dt>
              <dd>{project.technology.join(', ')}</dd>
            </div>
          )}
          <div>
            <dt>Live site</dt>
            <dd>
              <ExternalLink className="text-link" href={project.href}>
                {hostname(project.href)} <Icon name="external" size={15} />
              </ExternalLink>
            </dd>
          </div>
        </dl>

        <div className="case-body">
          {sections.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.body}</p>
            </section>
          ))}
          <ExternalLink className="button" href={project.href}>
            Visit {project.title} <Icon name="external" size={16} />
          </ExternalLink>
        </div>

        {next !== project && (
          <nav aria-label="More projects" className="next-project">
            <span>Next project</span>
            <Link navigate={navigate} to={`/projects/${next.slug}`}>
              {next.title}
            </Link>
          </nav>
        )}
      </div>
    </article>
  );
}
