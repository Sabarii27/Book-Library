const BASE_URL = "https://openlibrary.org";

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}

function normalizeBook(book, genre, source) {
  const author =
    source === "search"
      ? book.author_name?.[0]
      : book.authors?.[0]?.name;

  const coverId =
    source === "search" ? book.cover_i : book.cover_id;

  return {
    id: (book.key || "").replace("/works/", "") || `${book.title}-${coverId || ""}`,
    title: book.title || "Untitled",
    author: author || "Unknown author",
    year: book.first_publish_year || null,
    genre,
    coverId: coverId || null,
  };
}

export async function fetchGenreBooks(genre) {
  const subject = encodeURIComponent(genre.toLowerCase());
  const data = await getJson(`${BASE_URL}/subjects/${subject}.json?limit=12`);
  return (data.works || []).map((book) =>
    normalizeBook(book, genre, "subject")
  );
}

export async function searchBooks(query) {
  const searchQuery = encodeURIComponent(query.trim());
  const data = await getJson(
    `${BASE_URL}/search.json?q=${searchQuery}&limit=12`
  );
  return (data.docs || []).map((book) =>
    normalizeBook(book, "Search result", "search")
  );
}

export async function fetchBookById(id) {
  const data = await getJson(`${BASE_URL}/works/${encodeURIComponent(id)}.json`);
  let description = "No description available";
  if (typeof data.description === "string") {
    description = data.description;
  } else if (data.description?.value) {
    description = data.description.value;
  }

  const authorRecords = await Promise.all(
    (Array.isArray(data.authors) ? data.authors : []).map(async (entry) => {
      const authorKey = entry.author?.key || entry.key;
      if (!authorKey) return null;

      try {
        const author = await getJson(`${BASE_URL}${authorKey}.json`);
        return author.name || null;
      } catch {
        return null;
      }
    })
  );
  const authors = authorRecords.filter(Boolean);

  return {
    id,
    title: data.title || "Untitled",
    author: authors.length > 0 ? authors.join(", ") : "Unknown author",
    description,
    subjects: Array.isArray(data.subjects) ? data.subjects : [],
    coverId: Array.isArray(data.covers) ? data.covers[0] : null,
  };
}
