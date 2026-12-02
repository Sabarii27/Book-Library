export type ReadingStatus = "Want to read" | "Reading" | "Finished";

export interface Book {
  id: string;
  title: string;
  author: string;
  year?: number;
  coverId?: number;
  genre?: string;
  totalPages?: number;
  pagesRead?: number;
  isCustom?: boolean;
}

export interface ReadingListItem extends Book {
  status: ReadingStatus;
  pagesRead: number;
}

export interface ApiSubjectWork {
  key: string;
  title: string;
  authors?: Array<{ name: string; key?: string }>;
  first_publish_year?: number;
  cover_id?: number;
}

export interface ApiSearchDoc {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
}

export interface ApiSubjectResponse {
  works?: ApiSubjectWork[];
}

export interface ApiSearchResponse {
  docs?: ApiSearchDoc[];
}

export interface ApiBookDetailResponse {
  title?: string;
  description?: string | { value: string };
  subjects?: string[];
  covers?: number[];
}

export interface BookDetail extends Book {
  description: string;
  subjects: string[];
}

export interface AddBookForm {
  title: string;
  author: string;
  year: string;
  totalPages: string;
  pagesRead: string;
  status: ReadingStatus | "";
}

export type AddBookErrors = Partial<Record<keyof AddBookForm, string>>;
