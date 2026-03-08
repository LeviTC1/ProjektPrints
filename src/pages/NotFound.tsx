import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <section className="pp-section pp-not-found">
      <div className="pp-container">
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist in this rebuild route map.</p>
        <Link to="/" className="pp-secondary-button">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
