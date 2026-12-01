import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  getBookUrl,
  getBooksUrl,
  normalizeBookDetail,
  normalizeBooks,
} from "../../api";

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}

export const fetchBooksBySubject = createAsyncThunk(
  "books/fetchBySubject",
  async (subject) => {
    const data = await fetchJson(getBooksUrl(subject, ""));
    return normalizeBooks(data, subject, false);
  }
);

export const searchBooks = createAsyncThunk(
  "books/search",
  async (query) => {
    const data = await fetchJson(getBooksUrl("", query.trim()));
    return normalizeBooks(data, "", true);
  }
);

export const fetchBookById = createAsyncThunk(
  "books/fetchById",
  async (id) => {
    const data = await fetchJson(getBookUrl(id));
    return normalizeBookDetail(data, id);
  }
);

const initialState = {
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
        state.detailError = action.error.message || "Unable to load book details.";
        state.activeDetailRequestId = null;
      });
  },
});

export const { clearBookDetail } = booksSlice.actions;
export const selectBooks = (state) => state.books.items;
export const selectBooksStatus = (state) => state.books.status;
export const selectBooksError = (state) => state.books.error;
export const selectBookDetail = (state) => state.books.detail;
export const selectBookDetailStatus = (state) => state.books.detailStatus;
export const selectBookDetailError = (state) => state.books.detailError;

export default booksSlice.reducer;
