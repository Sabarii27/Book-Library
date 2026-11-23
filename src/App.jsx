import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { fetchGenreBooks, searchBooks } from "./api";
import Header from "./components/Header";
import Home from "./pages/Home";
import BookDetail from "./pages/BookDetail";
import ReadingListPage from "./pages/ReadingListPage";
import NotFound from "./pages/NotFound";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [genre, setGenre] = useState("Fiction");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [readingList, setReadingList] = useState([]);

  useEffect(() => {
    let ignore = false;

    async function loadBooks() {
      setLoading(true);
      setError("");

      try {
        const results = submittedSearch
          ? await searchBooks(submittedSearch)
          : await fetchGenreBooks(genre);
        if (!ignore) setBooks(results);
      } catch (err) {
        if (!ignore) {
          setBooks([]);
          setError(err.message || "Unable to load books.");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadBooks();
    return () => {
      ignore = true;
    };
  }, [genre, submittedSearch]);

  const isAdded = (id) => readingList.some((item) => item.id === id);

  function handleAdd(book) {
    if (isAdded(book.id)) return;
    setReadingList([
      ...readingList,
      { id: book.id, book, status: "Want to read" },
    ]);
  }

  function handleRemove(id) {
    setReadingList(readingList.filter((item) => item.id !== id));
  }

  function handleStatusChange(id, status) {
    setReadingList(
      readingList.map((item) => (item.id === id ? { ...item, status } : item))
    );
  }

  return (
    <div className="app">
      <Header readingListCount={readingList.length} />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              search={search}
              setSearch={setSearch}
              submittedSearch={submittedSearch}
              setSubmittedSearch={setSubmittedSearch}
              genre={genre}
              setGenre={setGenre}
              books={books}
              loading={loading}
              error={error}
              isAdded={isAdded}
              handleAdd={handleAdd}
            />
          }
        />
        <Route
          path="/book/:id"
          element={
            <BookDetail
              isAdded={isAdded}
              handleAdd={handleAdd}
              readingList={readingList}
            />
          }
        />
        <Route
          path="/reading-list"
          element={
            <ReadingListPage
              items={readingList}
              onRemove={handleRemove}
              onStatusChange={handleStatusChange}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
