import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  addToReadingList,
  selectIsInList,
} from "../features/readingList/readingListSlice";
import type { Book } from "../types";

interface BookCardProps {
  book: Book;
}

function BookCard({ book }: BookCardProps) {
  const dispatch = useAppDispatch();
  const added = useAppSelector(selectIsInList(book.id));
  const coverUrl = book.coverId
    ? `https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`
    : null;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link className="block" to={`/book/${encodeURIComponent(book.id)}`}>
        {coverUrl ? (
          <img
            className="block h-48 w-full bg-slate-200 object-cover"
            src={coverUrl}
            alt={`Cover of ${book.title}`}
          />
        ) : (
          <div className="grid h-48 place-items-center bg-indigo-700 text-xs font-semibold uppercase tracking-widest text-white">
            <span>No cover</span>
          </div>
        )}
      </Link>
      <div className="p-4">
        <div className="mb-1 text-[10px] font-bold uppercase tracking-wide text-orange-700">
          {book.genre}
        </div>
        <Link
          className="text-slate-800 hover:underline"
          to={`/book/${encodeURIComponent(book.id)}`}
        >
          <h4 className="font-bold">{book.title}</h4>
        </Link>
        <p className="mt-1 text-xs text-slate-500">
          {book.author}{book.year ? ` · ${book.year}` : ""}
        </p>
        <div className="mt-3 flex items-center justify-end">
          <button
            className="rounded-md bg-amber-100 px-3 py-2 text-xs font-bold text-amber-900 hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-60"
            onClick={() => dispatch(addToReadingList({ book }))}
            disabled={added}
          >
            {added ? "✓ Added" : "+ Reading list"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
