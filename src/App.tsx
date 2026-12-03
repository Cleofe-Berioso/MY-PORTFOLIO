import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectPage } from './pages/ProjectPage';
import { NotFound } from './pages/NotFound';
import { PROJECTS } from './data';
import { resolve, scrollToSection, toUrl, type Location } from './router';

function currentLocation(): Location {
  return resolve(window.location.pathname + window.location.hash);
}

export function App() {
  const [location, setLocation] = useState<Location>(currentLocation);
  const pendingScroll = useRef<{ hash: string; smooth: boolean } | null>(
    location.hash ? { hash: location.hash, smooth: false } : null
  );

  // Rewrite legacy URLs like /about to /#about on first load.
  useEffect(() => {
    const url = toUrl(currentLocation());
    if (url !== window.location.pathname + window.location.hash) {
      window.history.replaceState({}, '', url);
    }
  }, []);

  useEffect(() => {
    const onPop = () => {
      const next = currentLocation();
      pendingScroll.current = { hash: next.hash, smooth: false };
      setLocation(next);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // After each render that changed the location, put the right thing in view.
  useLayoutEffect(() => {
    const pending = pendingScroll.current;
    if (!pending) return;
    pendingScroll.current = null;
    if (!pending.hash || !scrollToSection(pending.hash, pending.smooth)) {
      window.scrollTo?.({ top: 0, behavior: 'auto' });
    }
  }, [location]);

  const navigate = useCallback(
    (to: string) => {
      const next = resolve(to);
      const samePage = next.path === location.path;
      const url = toUrl(next);

      if (url !== window.location.pathname + window.location.hash) {
        window.history.pushState({}, '', url);
      }

      if (samePage) {
        if (!next.hash || !scrollToSection(next.hash, true)) {
          window.scrollTo?.({ top: 0, behavior: 'smooth' });
        }
        setLocation(next);
        return;
      }

      pendingScroll.current = { hash: next.hash, smooth: false };
      setLocation(next);
    },
    [location.path]
  );

  let page: React.ReactNode;
  let activeSection: string | null = null;

  if (location.path === '/') {
    page = <HomePage navigate={navigate} />;
  } else if (location.path.startsWith('/projects/')) {
    const slug = location.path.slice('/projects/'.length);
    const project = PROJECTS.find((p) => p.slug === slug);
    page = project ? (
      <ProjectPage navigate={navigate} project={project} />
    ) : (
      <NotFound navigate={navigate} />
    );
    activeSection = project ? 'work' : null;
  } else {
    page = <NotFound navigate={navigate} />;
  }

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header
        isHome={location.path === '/'}
        navigate={navigate}
        forcedSection={activeSection}
      />
      <main id="main" key={location.path}>
        {page}
      </main>
      <Footer />
    </div>
  );
}

export default App;
