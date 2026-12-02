import { Link } from 'react-router-dom';
import SEO from '../components/SEO.jsx';
export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | Nuru Studio"
        description="The requested Nuru Studio page could not be found."
      />
      <main id="content" className="container not-found">
        <p className="eyebrow">404</p>
        <h1>This page wandered off.</h1>
        <Link className="btn btn-primary" to="/">
          Back home
        </Link>
      </main>
    </>
  );
}
