import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import type { BookDetail } from "../types";
import {
  clearBookDetail,
  fetchBookById,
  selectBookDetail,
  selectBookDetailError,
  selectBookDetailStatus,
} from "../features/books/booksSlice";
import {
  addToReadingList,
  selectIsInList,
  selectReadingList,
} from "../features/readingList/readingListSlice";

function BookDetail() {
  const { id = "" } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const readingList = useAppSelector(selectReadingList);
  const detail = useAppSelector(selectBookDetail);
  const status = useAppSelector(selectBookDetailStatus);
  const error = useAppSelector(selectBookDetailError);
  const isInList = useAppSelector(selectIsInList(id));
  const readingItem = readingList.find((item) => item.id === id);
  const isCustomBook = Boolean(readingItem?.isCustom);

  useEffect(() => {
    if (isCustomBook) {
      dispatch(clearBookDetail());
      return;
    }

    dispatch(fetchBookById(id));
  }, [dispatch, id, isCustomBook]);

  if (!isCustomBook && (status === "loading" || status === "idle" || detail?.id !== id)) {
    return (
      <p className="rounded-lg border border-slate-200 bg-white p-5 text-slate-600">
        Loading…
      </p>
    );
  }
  if (!isCustomBook && error) {
    return (
      <p className="rounded-lg border border-red-200 bg-white p-5 text-red-700">
        Error: {error}
      </p>
    );
  }
  if (!isCustomBook && !detail) {
    return <p className="rounded-lg bg-white p-5 text-slate-500">Book not found</p>;
  }

  let book: BookDetail;
  if (isCustomBook) {
    if (!readingItem) {
      return <p className="rounded-lg bg-white p-5 text-slate-500">Book not found</p>;
    }
    book = {
      ...readingItem,
      description: `${readingItem.totalPages} pages`,
      subjects: [],
    };
  } else {
    if (!detail) {
      return <p className="rounded-lg bg-white p-5 text-slate-500">Book not found</p>;
    }
    book = detail;
  }
  const author = readingItem?.author || book.author || "Unknown author";
  const coverUrl = book.coverId
    ? `https://covers.openlibrary.org/b/id/${book.coverId}-L.jpg`
    : null;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <button
        className="mb-5 font-semibold text-indigo-700 hover:underline"
        type="button"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-[220px_minmax(0,1fr)]">
        {coverUrl ? (
          <img
            className="min-h-72 w-full rounded-lg bg-slate-200 object-cover sm:w-56"
            src={coverUrl}
            alt={`Cover of ${book.title}`}
          />
        ) : (
          <div className="grid min-h-72 w-full place-items-center rounded-lg bg-indigo-700 text-white sm:w-56">
            No cover
          </div>
        )}
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{book.title}</h2>
          <p className="mt-2 text-slate-500">{author}</p>
          <p className="mt-5 leading-relaxed text-slate-700">{book.description}</p>
          {book.subjects.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {book.subjects.slice(0, 12).map((subject) => (
                <span
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700"
                  key={subject}
                >
                  {subject}
                </span>
              ))}
            </div>
          )}
          <button
            className="mt-6 rounded-md bg-amber-100 px-4 py-2 font-bold text-amber-900 hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-60"
            type="button"
            disabled={isInList}
            onClick={() =>
              dispatch(addToReadingList({
                book: {
                  id,
                  title: book.title,
                  author,
                  coverId: book.coverId,
                  genre: "Book detail",
                },
              }))
            }
          >
            {isInList ? "✓ Added" : "+ Reading list"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default BookDetail;
