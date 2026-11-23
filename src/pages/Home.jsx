import { useNavigate } from "react-router-dom";
import BookCard from "../components/BookCard";

function Home({
  search,
  setSearch,
  submittedSearch,
  setSubmittedSearch,
  genre,
  setGenre,
  books,
  loading,
  error,
  isAdded,
  handleAdd,
}) {
  const navigate = useNavigate();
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
              added={isAdded(book.id)}
              onAdd={() => handleAdd(book)}
            />
          ))
        )}
      </section>
    </>
  );
}

export default Home;
