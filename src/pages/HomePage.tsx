import type { Navigate } from '../components/Link';
import { Hero } from '../sections/Hero';
import { Work } from '../sections/Work';
import { About } from '../sections/About';
import { Skills } from '../sections/Skills';
import { Contact } from '../sections/Contact';

export function HomePage({ navigate }: { navigate: Navigate }) {
  return (
    <>
      <Hero navigate={navigate} />
      <Work navigate={navigate} />
      <About />
      <Skills />
      <Contact />
    </>
  );
}
