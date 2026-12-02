import { createSelector, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Book, ReadingListItem, ReadingStatus } from "../../types";
import type { RootState } from "../../store/store";

const STORAGE_KEY = "book-library-reading-list";
const statuses: ReadingStatus[] = ["Want to read", "Reading", "Finished"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isReadingStatus(value: unknown): value is ReadingStatus {
  return typeof value === "string" && statuses.includes(value as ReadingStatus);
}

function parseReadingItem(value: unknown): ReadingListItem | null {
  if (!isRecord(value)) return null;
  const oldBook = isRecord(value.book) ? value.book : value;
  const id = typeof oldBook.id === "string" ? oldBook.id : null;
  const title = typeof oldBook.title === "string" ? oldBook.title : null;
  const author = typeof oldBook.author === "string" ? oldBook.author : null;
  if (!id || !title || !author) return null;

  const book: Book = {
    id,
    title,
    author,
    ...(typeof oldBook.year === "number" ? { year: oldBook.year } : {}),
    ...(typeof oldBook.coverId === "number" ? { coverId: oldBook.coverId } : {}),
    ...(typeof oldBook.genre === "string" ? { genre: oldBook.genre } : {}),
    ...(typeof oldBook.totalPages === "number"
      ? { totalPages: oldBook.totalPages }
      : {}),
    ...(typeof oldBook.pagesRead === "number"
      ? { pagesRead: oldBook.pagesRead }
      : {}),
    ...(oldBook.isCustom === true ? { isCustom: true } : {}),
  };

  return {
    ...book,
    status: isReadingStatus(value.status) ? value.status : "Want to read",
    pagesRead:
      typeof value.pagesRead === "number"
        ? value.pagesRead
        : Number(oldBook.pagesRead) || 0,
  };
}

function loadReadingList(): ReadingListItem[] {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === null) return [];

  try {
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      console.error("Saved reading list has an invalid format.");
      return [];
    }
    return parsed
      .map(parseReadingItem)
      .filter((item): item is ReadingListItem => item !== null);
  } catch (error) {
    console.error("Could not parse the saved reading list.", error);
    return [];
  }
}

interface AddBookPayload {
  book: Book;
  status?: ReadingStatus;
}

interface AddCustomBookPayload {
  book: Book;
  status: ReadingStatus;
}

interface UpdateStatusPayload {
  id: string;
  status: ReadingStatus;
}

interface UpdatePagesReadPayload {
  id: string;
  pagesRead: number;
}

interface ReadingListState {
  items: ReadingListItem[];
}

const initialState: ReadingListState = {
  items: loadReadingList(),
};

const readingListSlice = createSlice({
  name: "readingList",
  initialState,
  reducers: {
    addToReadingList(state, action: PayloadAction<AddBookPayload>) {
      const { book, status = "Want to read" } = action.payload;
      if (state.items.some((item) => item.id === book.id)) return;
      state.items.push({
        ...book,
        status,
        pagesRead: Number(book.pagesRead) || 0,
      });
    },
    addCustomBook(state, action: PayloadAction<AddCustomBookPayload>) {
      const { book, status } = action.payload;
      if (state.items.some((item) => item.id === book.id)) return;
      state.items.push({
        ...book,
        isCustom: true,
        status,
        pagesRead: Number(book.pagesRead) || 0,
      });
    },
    removeFromReadingList(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    updateStatus(state, action: PayloadAction<UpdateStatusPayload>) {
      const { id, status } = action.payload;
      const item = state.items.find((entry) => entry.id === id);
      if (item) item.status = status;
    },
    updatePagesRead(state, action: PayloadAction<UpdatePagesReadPayload>) {
      const { id, pagesRead } = action.payload;
      const item = state.items.find((entry) => entry.id === id);
      if (item) {
        item.pagesRead = Math.max(
          0,
          Math.min(Number(pagesRead) || 0, Number(item.totalPages) || 0)
        );
      }
    },
  },
});

export const {
  addToReadingList,
  addCustomBook,
  removeFromReadingList,
  updateStatus,
  updatePagesRead,
} = readingListSlice.actions;

export const selectReadingList = (state: RootState) => state.readingList.items;
export const selectReadingListCount = createSelector(
  [selectReadingList],
  (items) => items.length
);
export const selectIsInList = (id: string) => (state: RootState) =>
  state.readingList.items.some((item) => item.id === id);
export const selectBooksByStatus = (status: ReadingStatus) =>
  createSelector([selectReadingList], (items) =>
    items.filter((item) => item.status === status)
  );

export default readingListSlice.reducer;
