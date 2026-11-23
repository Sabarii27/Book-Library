import { Link } from "react-router-dom";

function BookCard({ book, added, onAdd }) {
  const coverUrl = book.coverId
    ? `https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`
    : null;

  return (
    <div className="card">
      <Link className="card-link" to={`/book/${encodeURIComponent(book.id)}`}>
        {coverUrl ? (
          <img
            className="book-cover-image"
            src={coverUrl}
            alt={`Cover of ${book.title}`}
          />
        ) : (
          <div className="book-cover-placeholder">
            <span>No cover</span>
          </div>
        )}
      </Link>
      <div className="card-body">
        <div className="genre-label">{book.genre}</div>
        <Link className="card-title" to={`/book/${encodeURIComponent(book.id)}`}>
          <h4>{book.title}</h4>
        </Link>
        <p className="meta">
          {book.author}{book.year ? ` · ${book.year}` : ""}
        </p>
        <div className="rating">
          <button onClick={onAdd} disabled={added}>
            {added ? "✓ Added" : "+ Reading list"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
