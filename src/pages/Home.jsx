import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getBooksUrl, normalizeBooks } from "../api";
import BookCard from "../components/BookCard";
import { useReadingList } from "../context/ReadingListContext";
import useFetch from "../hooks/useFetch";

function Home() {
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [errors, setErrors] = useState({});
  const [genre, setGenre] = useState("Fiction");
  const navigate = useNavigate();
  const { addToReadingList, isInList } = useReadingList();
  const { data, loading, error } = useFetch(getBooksUrl(genre, submittedSearch || ""));
  const books = data ? normalizeBooks(data, genre, Boolean(submittedSearch)) : [];
  const genres = ["Fiction", "Biography", "Science", "History", "Mystery"];

  function handleGenreChange(nextGenre) {
    setSearch("");
    setSubmittedSearch("");
    setErrors({});
    setGenre(nextGenre);
  }

  function validateSearch(value) {
    return value.trim().length >= 2 ? "" : "Type at least 2 letters";
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    const message = validateSearch(search);
    if (message) {
      setErrors({ search: message });
      return;
    }
    setErrors({});
    setSubmittedSearch(search.trim());
    navigate("/");
  }

  return (
    <>
      <form className="mb-4" onSubmit={handleSearchSubmit} noValidate>
        <div className="flex gap-2">
          <input
            className={`min-w-0 flex-1 rounded-lg border bg-white px-4 py-3 text-sm text-slate-800 shadow-sm outline-none focus:ring-2 focus:ring-amber-400 ${
              errors.search ? "border-red-500" : "border-slate-300"
            }`}
            type="text"
            placeholder="Search by title or author..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onBlur={() =>
              setErrors((current) => ({
                ...current,
                search: validateSearch(search),
              }))
            }
            aria-invalid={Boolean(errors.search)}
            aria-describedby={errors.search ? "search-error" : undefined}
          />
          <button className="rounded-lg bg-amber-400 px-5 py-3 font-bold text-slate-900 hover:bg-amber-300" type="submit">Search</button>
        </div>
        {errors.search && <p id="search-error" className="mt-1 text-sm text-red-600">{errors.search}</p>}
      </form>

      <div className="mb-5 flex flex-wrap gap-2">
        {genres.map((item) => (
          <button
            key={item}
            type="button"
            className={`rounded-full border px-4 py-2 text-xs font-medium ${
              item === genre && !submittedSearch
                ? "border-slate-800 bg-slate-800 text-white"
                : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
            }`}
            onClick={() => handleGenreChange(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <section className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <p className="col-span-full rounded-lg border border-slate-200 bg-white p-5 text-slate-600">Loading…</p>
        ) : error ? (
          <p className="col-span-full rounded-lg border border-red-200 bg-white p-5 text-red-700">Error: {error}</p>
        ) : books.length === 0 ? (
          <p className="col-span-full rounded-lg bg-white p-5 text-slate-500">No books found</p>
        ) : (
          books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              added={isInList(book.id)}
              onAdd={() => addToReadingList(book)}
            />
          ))
        )}
      </section>
    </>
  );
}

export default Home;
