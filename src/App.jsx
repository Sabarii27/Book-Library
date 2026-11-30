import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import BookDetail from "./pages/BookDetail";
import ReadingListPage from "./pages/ReadingListPage";
import NotFound from "./pages/NotFound";
import AddBook from "./pages/AddBook";

function App() {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 pb-8 sm:px-6">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book/:id" element={<BookDetail />} />
        <Route path="/reading-list" element={<ReadingListPage />} />
        <Route path="/add-book" element={<AddBook />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
