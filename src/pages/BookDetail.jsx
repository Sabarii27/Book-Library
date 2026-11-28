import { useNavigate, useParams } from "react-router-dom";
import { getBookUrl, normalizeBookDetail } from "../api";
import { useReadingList } from "../context/ReadingListContext";
import useFetch from "../hooks/useFetch";

function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { readingList, addToReadingList, isInList } = useReadingList();
  const { data, loading, error } = useFetch(getBookUrl(id));

  if (loading) return <p className="status-message">Loading…</p>;
  if (error) return <p className="status-message error">Error: {error}</p>;
  if (!data) return <p className="empty">Book not found</p>;

  const book = normalizeBookDetail(data, id);
  const readingItem = readingList.find((item) => item.id === id);
  const author = readingItem?.book.author || "Unknown author";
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
            disabled={isInList(id)}
            onClick={() =>
              addToReadingList({
                id,
                title: book.title,
                author,
                coverId: book.coverId,
                genre: "Book detail",
              })
            }
          >
            {isInList(id) ? "✓ Added" : "+ Reading list"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default BookDetail;
