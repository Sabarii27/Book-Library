import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getBooksUrl, normalizeBooks } from "../api";
import BookCard from "../components/BookCard";
import { useReadingList } from "../context/ReadingListContext";
import useFetch from "../hooks/useFetch";

function Home() {
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [genre, setGenre] = useState("Fiction");
  const navigate = useNavigate();
  const { addToReadingList, isInList } = useReadingList();
  const { data, loading, error } = useFetch(getBooksUrl(genre, submittedSearch));
  const books = data ? normalizeBooks(data, genre, Boolean(submittedSearch)) : [];
  const genres = ["Fiction", "Biography", "Science", "History", "Mystery"];

  function handleGenreChange(nextGenre) {
    setSearch("");
    setSubmittedSearch("");
    setGenre(nextGenre);
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    setSubmittedSearch(search.trim());
    navigate("/");
  }

  return (
    <>
      <form onSubmit={handleSearchSubmit}>
        <div className="search-row">
          <input
            className="search"
            type="text"
            placeholder="Search by title or author..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button className="search-button" type="submit">Search</button>
        </div>
      </form>

      <div className="filters">
        {genres.map((item) => (
          <button
            key={item}
            type="button"
            className={item === genre && !submittedSearch ? "genre-btn active" : "genre-btn"}
            onClick={() => handleGenreChange(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <section className="books">
        {loading ? (
          <p className="status-message">Loading…</p>
        ) : error ? (
          <p className="status-message error">Error: {error}</p>
        ) : books.length === 0 ? (
          <p className="empty">No books found</p>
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
