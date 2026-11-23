import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchBookById } from "../api";

function BookDetail({ isAdded, handleAdd, readingList }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadBook() {
      setLoading(true);
      setError("");

      try {
        const result = await fetchBookById(id);
        if (!ignore) setBook(result);
      } catch (err) {
        if (!ignore) setError(err.message || "Unable to load book details.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadBook();
    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) return <p className="status-message">Loading…</p>;
  if (error) return <p className="status-message error">Error: {error}</p>;
  if (!book) return <p className="empty">Book not found</p>;

  const readingItem = readingList.find((item) => item.id === id);
  const displayBook = readingItem?.book || book;
  const author = displayBook.author || book.author;
  const coverUrl = book.coverId
    ? `https://covers.openlibrary.org/b/id/${book.coverId}-L.jpg`
    : null;

  return (
    <article className="book-detail">
      <button className="back-button" type="button" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <div className="detail-grid">
        {coverUrl ? (
          <img className="detail-cover" src={coverUrl} alt={`Cover of ${book.title}`} />
        ) : (
          <div className="detail-cover detail-placeholder">No cover</div>
        )}
        <div className="detail-content">
          <h2>{book.title}</h2>
          <p className="detail-author">{author}</p>
          <p className="detail-description">{book.description}</p>
          {book.subjects.length > 0 && (
            <div className="subjects">
              {book.subjects.slice(0, 12).map((subject) => (
                <span className="subject" key={subject}>{subject}</span>
              ))}
            </div>
          )}
          <button
            className="detail-add"
            type="button"
            disabled={isAdded(id)}
            onClick={() => handleAdd({ ...displayBook, id })}
          >
            {isAdded(id) ? "✓ Added" : "+ Reading list"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default BookDetail;
