import { createSelector, createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "book-library-reading-list";

function loadReadingList() {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === null) return [];

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Could not parse the saved reading list.", error);
    return [];
  }
}

const readingListSlice = createSlice({
  name: "readingList",
  initialState: loadReadingList(),
  reducers: {
    addToReadingList(state, action) {
      const { book, status = "Want to read" } = action.payload;
      if (state.some((item) => item.id === book.id)) return;
      state.push({
        id: book.id,
        book,
        status,
        pagesRead: Number(book.pagesRead) || 0,
      });
    },
    addCustomBook(state, action) {
      const { book, status } = action.payload;
      if (state.some((item) => item.id === book.id)) return;
      state.push({
        id: book.id,
        book: { ...book, isCustom: true },
        status,
        pagesRead: Number(book.pagesRead) || 0,
      });
    },
    removeFromReadingList(state, action) {
      return state.filter((item) => item.id !== action.payload);
    },
    updateStatus(state, action) {
      const { id, status } = action.payload;
      const item = state.find((entry) => entry.id === id);
      if (item) item.status = status;
    },
    updatePagesRead(state, action) {
      const { id, pagesRead } = action.payload;
      const item = state.find((entry) => entry.id === id);
      if (item) {
        item.pagesRead = Math.max(
          0,
          Math.min(Number(pagesRead) || 0, Number(item.book.totalPages) || 0)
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

export const selectReadingList = (state) => state.readingList;
export const selectReadingListCount = createSelector(
  [selectReadingList],
  (items) => items.length
);
export const selectIsInList = (id) => createSelector(
  [selectReadingList],
  (items) => items.some((item) => item.id === id)
);
export const selectBooksByStatus = (status) => createSelector(
  [selectReadingList],
  (items) => items.filter((item) => item.status === status)
);

export default readingListSlice.reducer;
