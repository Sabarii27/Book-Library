const BASE_URL = "https://openlibrary.org";

export function getBooksUrl(genre, query) {
  if (query) {
    return `${BASE_URL}/search.json?q=${encodeURIComponent(query)}&limit=12`;
  }
  return `${BASE_URL}/subjects/${encodeURIComponent(genre.toLowerCase())}.json?limit=12`;
}

export function getBookUrl(id) {
  return `${BASE_URL}/works/${encodeURIComponent(id)}.json`;
}

function normalizeBook(book, genre, source) {
  const author = source === "search"
    ? book.author_name?.[0]
    : book.authors?.[0]?.name;
  const coverId = source === "search" ? book.cover_i : book.cover_id;

  return {
    id: (book.key || "").replace("/works/", "") || `${book.title}-${coverId || ""}`,
    title: book.title || "Untitled",
    author: author || "Unknown author",
    year: book.first_publish_year || null,
    genre,
    coverId: coverId || null,
  };
}

export function normalizeBooks(data, genre, isSearch) {
  const works = isSearch ? data?.docs : data?.works;
  return (works || []).map((book) =>
    normalizeBook(book, isSearch ? "Search result" : genre, isSearch ? "search" : "subject")
  );
}

export function normalizeBookDetail(data, id) {
  let description = "No description available";
  if (typeof data.description === "string") {
    description = data.description;
  } else if (data.description?.value) {
    description = data.description.value;
  }
  return {
    id,
    title: data.title || "Untitled",
    description,
    subjects: Array.isArray(data.subjects) ? data.subjects : [],
    coverId: Array.isArray(data.covers) ? data.covers[0] : null,
  };
}
