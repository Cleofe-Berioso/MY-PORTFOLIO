import { Link, type Navigate } from '../components/Link';

export function NotFound({ navigate }: { navigate: Navigate }) {
  return (
    <section className="container not-found">
      <h1>This page doesn't exist.</h1>
      <p>The address may be mistyped, or the page has moved.</p>
      <Link className="button" navigate={navigate} to="/">
        Go to the homepage
      </Link>
    </section>
  );
}
