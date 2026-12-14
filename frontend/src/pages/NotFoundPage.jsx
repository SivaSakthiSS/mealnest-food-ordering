import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="card" style={{ maxWidth: '520px', margin: '0 auto', textAlign: 'center', padding: '56px 24px' }}>
          <h1 style={{ fontSize: '4rem', color: 'var(--green)' }}>404</h1>
          <h2 style={{ marginBottom: '10px' }}>Page Not Found</h2>
          <p style={{ color: 'var(--gray)', marginBottom: '24px' }}>
            The page you are looking for does not exist or has been moved.
          </p>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
