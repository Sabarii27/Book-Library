import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { STATUSES } from "../data";
import {
  removeFromReadingList,
  selectReadingList,
  updatePagesRead,
  updateStatus,
} from "../features/readingList/readingListSlice";

function ReadingList() {
  const dispatch = useDispatch();
  const readingList = useSelector(selectReadingList);

  return (
    <aside className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <h2 className="mb-4 font-serif text-xl font-bold">Reading list</h2>
      {readingList.length === 0 ? (
        <p className="text-slate-500">Your reading list is empty</p>
      ) : (
        readingList.map((item) => {
          const book = item.book || {};
          const coverUrl = book.coverId
            ? `https://covers.openlibrary.org/b/id/${book.coverId}-S.jpg`
            : null;
          return (
            <div
              key={item.id}
              className="grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-3 border-b border-slate-100 py-3 last:border-0"
            >
              {coverUrl ? (
                <img className="h-14 w-10 rounded object-cover" src={coverUrl} alt="" />
              ) : (
                <div className="h-14 w-10 rounded bg-indigo-700" />
              )}
              <div className="min-w-0">
                <Link
                  className="text-sm font-bold text-slate-800 hover:underline"
                  to={`/book/${encodeURIComponent(item.id)}`}
                >
                  {book.title}
                </Link>
                <small className="mt-1 block text-xs text-slate-500">{book.author}</small>
                <span className="mt-1 inline-block rounded-full bg-slate-100 px-2 py-1 text-[10px]">
                  {item.status}
                </span>
              </div>
              <select
                className="col-start-2 w-full rounded border border-slate-300 p-1 text-xs text-slate-800"
                value={item.status}
                onChange={(event) =>
                  dispatch(updateStatus({ id: item.id, status: event.target.value }))
                }
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              <button
                className="row-span-2 rounded px-2 py-1 text-lg text-rose-700 hover:bg-rose-50"
                aria-label={`Remove ${book.title}`}
                onClick={() => dispatch(removeFromReadingList(item.id))}
              >
                ✕
              </button>
              {Number.isFinite(Number(book.totalPages)) && Number(book.totalPages) > 0 && (
                <div className="col-span-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <label htmlFor={`pages-${item.id}`}>Pages read</label>
                    <span>{item.pagesRead || 0} / {book.totalPages}</span>
                  </div>
                  <input
                    id={`pages-${item.id}`}
                    className="mt-1 w-full accent-indigo-700"
                    type="range"
                    min="0"
                    max={book.totalPages}
                    value={Math.min(item.pagesRead || 0, book.totalPages)}
                    onChange={(event) =>
                      dispatch(updatePagesRead({
                        id: item.id,
                        pagesRead: Number(event.target.value),
                      }))
                    }
                    aria-label={`Pages read for ${book.title}`}
                  />
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full bg-indigo-600"
                      style={{
                        width: `${Math.min(100, ((item.pagesRead || 0) / book.totalPages) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}
    </aside>
  );
}

export default ReadingList;
