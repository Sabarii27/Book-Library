import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found">
      <h2>404</h2>
      <p>Page not found</p>
      <Link className="search-button" to="/">Back to library</Link>
    </section>
  );
}

export default NotFound;
