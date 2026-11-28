import { Link } from "react-router-dom";
import { STATUSES } from "../data";
import { useReadingList } from "../context/ReadingListContext";

function ReadingList() {
  const { readingList, removeFromReadingList, updateStatus } = useReadingList();

  return (
    <aside className="reading-list"> 
      <h2>Reading list</h2>
      {readingList.length === 0 ? (
        <p className="empty">Your reading list is empty</p>
      ) : (
        readingList.map((item) => {
          const book = item.book;
          const coverUrl = book.coverId
            ? `https://covers.openlibrary.org/b/id/${book.coverId}-S.jpg`
            : null;
          return (
            <div key={item.id} className="list-item">
              {coverUrl ? (
                <img className="list-swatch" src={coverUrl} alt="" />
              ) : (
                <div className="list-swatch list-swatch-placeholder" />
              )}
              <div className="list-details">
                <Link className="list-title" to={`/book/${encodeURIComponent(item.id)}`}>
                  <strong>{book.title}</strong>
                </Link>
                <small>{book.author}</small>
                <span className={`status status-${item.status.replace(/\s/g, "-").toLowerCase()}`}>
                  {item.status}
                </span>
              </div>
              <select
                value={item.status}
                onChange={(e) => updateStatus(item.id, e.target.value)}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button className="remove" onClick={() => removeFromReadingList(item.id)}>✕</button>
            </div>
          );
        })
      )}
    </aside>
  );
}

export default ReadingList;
