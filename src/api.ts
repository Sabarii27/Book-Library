import type {
  ApiBookDetailResponse,
  ApiSearchDoc,
  ApiSearchResponse,
  ApiSubjectResponse,
  ApiSubjectWork,
  Book,
  BookDetail,
} from "./types";

const BASE_URL = "https://openlibrary.org";

export function getBooksUrl(genre: string, query: string): string {
  if (query) {
    return `${BASE_URL}/search.json?q=${encodeURIComponent(query)}&limit=12`;
  }
  return `${BASE_URL}/subjects/${encodeURIComponent(genre.toLowerCase())}.json?limit=12`;
}

export function getBookUrl(id: string): string {
  return `${BASE_URL}/works/${encodeURIComponent(id)}.json`;
}

export function convertSubjectWork(work: ApiSubjectWork): Book {
  const coverId = work.cover_id;
  return {
    id: work.key.replace("/works/", "") || `${work.title}-${coverId ?? ""}`,
    title: work.title || "Untitled",
    author: work.authors?.[0]?.name || "Unknown author",
    ...(work.first_publish_year !== undefined
      ? { year: work.first_publish_year }
      : {}),
    ...(coverId !== undefined ? { coverId } : {}),
  };
}

export function convertSearchDoc(doc: ApiSearchDoc): Book {
  const coverId = doc.cover_i;
  return {
    id: doc.key.replace("/works/", "") || `${doc.title}-${coverId ?? ""}`,
    title: doc.title || "Untitled",
    author: doc.author_name?.[0] || "Unknown author",
    ...(doc.first_publish_year !== undefined
      ? { year: doc.first_publish_year }
      : {}),
    ...(coverId !== undefined ? { coverId } : {}),
    genre: "Search result",
  };
}

export function normalizeSubjectResponse(
  data: ApiSubjectResponse,
  genre: string
): Book[] {
  return (data.works || []).map((work) => ({
    ...convertSubjectWork(work),
    genre,
  }));
}

export function normalizeSearchResponse(data: ApiSearchResponse): Book[] {
  return (data.docs || []).map(convertSearchDoc);
}

export function normalizeBookDetail(
  data: ApiBookDetailResponse,
  id: string
): BookDetail {
  let description = "No description available";
  if (typeof data.description === "string") {
    description = data.description;
  } else if (data.description?.value) {
    description = data.description.value;
  }

  const coverId = data.covers?.[0];
  return {
    id,
    title: data.title || "Untitled",
    author: "Unknown author",
    description,
    subjects: data.subjects || [],
    ...(coverId !== undefined ? { coverId } : {}),
  };
}
