import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="page">
      <div className="card">
        <h1>404 – Page Not Found</h1>
        <p className="muted">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link to="/resources" className="btn-link">
          Back to Resources
        </Link>
      </div>
    </section>
  );
}
