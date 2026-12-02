import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  getBookUrl,
  getBooksUrl,
  normalizeBookDetail,
  normalizeSearchResponse,
  normalizeSubjectResponse,
} from "../../api";
import type {
  ApiBookDetailResponse,
  ApiSearchResponse,
  ApiSubjectResponse,
  Book,
  BookDetail,
} from "../../types";
import type { RootState } from "../../store/store";

async function fetchJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json() as Promise<T>;
}

export const fetchBooksBySubject = createAsyncThunk<Book[], string>(
  "books/fetchBySubject",
  async (subject, { signal }) => {
    const data = await fetchJson<ApiSubjectResponse>(
      getBooksUrl(subject, ""),
      signal
    );
    return normalizeSubjectResponse(data, subject);
  }
);

export const searchBooks = createAsyncThunk<Book[], string>(
  "books/search",
  async (query, { signal }) => {
    const data = await fetchJson<ApiSearchResponse>(
      getBooksUrl("", query.trim()),
      signal
    );
    return normalizeSearchResponse(data);
  }
);

export const fetchBookById = createAsyncThunk<BookDetail, string>(
  "books/fetchById",
  async (id, { signal }) => {
    const data = await fetchJson<ApiBookDetailResponse>(getBookUrl(id), signal);
    return normalizeBookDetail(data, id);
  }
);

interface BooksState {
  items: Book[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  activeBooksRequestId: string | null;
  detail: BookDetail | null;
  detailStatus: "idle" | "loading" | "succeeded" | "failed";
  detailError: string | null;
  activeDetailRequestId: string | null;
}

const initialState: BooksState = {
  items: [],
  status: "idle",
  error: null,
  activeBooksRequestId: null,
  detail: null,
  detailStatus: "idle",
  detailError: null,
  activeDetailRequestId: null,
};

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    clearBookDetail(state) {
      state.detail = null;
      state.detailStatus = "idle";
      state.detailError = null;
      state.activeDetailRequestId = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchBooksBySubject.pending, (state, action) => {
        state.status = "loading";
        state.error = null;
        state.activeBooksRequestId = action.meta.requestId;
      })
      .addCase(fetchBooksBySubject.fulfilled, (state, action) => {
        if (state.activeBooksRequestId !== action.meta.requestId) return;
        state.status = "succeeded";
        state.items = action.payload;
        state.activeBooksRequestId = null;
      })
      .addCase(fetchBooksBySubject.rejected, (state, action) => {
        if (state.activeBooksRequestId !== action.meta.requestId) return;
        state.status = "failed";
        state.error = action.error.message || "Unable to load books.";
        state.activeBooksRequestId = null;
      })
      .addCase(searchBooks.pending, (state, action) => {
        state.status = "loading";
        state.error = null;
        state.activeBooksRequestId = action.meta.requestId;
      })
      .addCase(searchBooks.fulfilled, (state, action) => {
        if (state.activeBooksRequestId !== action.meta.requestId) return;
        state.status = "succeeded";
        state.items = action.payload;
        state.activeBooksRequestId = null;
      })
      .addCase(searchBooks.rejected, (state, action) => {
        if (state.activeBooksRequestId !== action.meta.requestId) return;
        state.status = "failed";
        state.error = action.error.message || "Unable to search books.";
        state.activeBooksRequestId = null;
      })
      .addCase(fetchBookById.pending, (state, action) => {
        state.detailStatus = "loading";
        state.detailError = null;
        state.activeDetailRequestId = action.meta.requestId;
      })
      .addCase(fetchBookById.fulfilled, (state, action) => {
        if (state.activeDetailRequestId !== action.meta.requestId) return;
        state.detailStatus = "succeeded";
        state.detail = action.payload;
        state.activeDetailRequestId = null;
      })
      .addCase(fetchBookById.rejected, (state, action) => {
        if (state.activeDetailRequestId !== action.meta.requestId) return;
        state.detailStatus = "failed";
        state.detailError =
          action.error.message || "Unable to load book details.";
        state.activeDetailRequestId = null;
      });
  },
});

export const { clearBookDetail } = booksSlice.actions;
export const selectBooks = (state: RootState) => state.books.items;
export const selectBooksStatus = (state: RootState) => state.books.status;
export const selectBooksError = (state: RootState) => state.books.error;
export const selectBookDetail = (state: RootState) => state.books.detail;
export const selectBookDetailStatus = (state: RootState) =>
  state.books.detailStatus;
export const selectBookDetailError = (state: RootState) =>
  state.books.detailError;

export default booksSlice.reducer;
