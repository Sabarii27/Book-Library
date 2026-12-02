import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "../features/books/booksSlice";
import readingListReducer from "../features/readingList/readingListSlice";

const store = configureStore({
  devTools: import.meta.env.DEV,
  reducer: {
    books: booksReducer,
    readingList: readingListReducer,
  },
});

let previousReadingList = store.getState().readingList.items;

store.subscribe(() => {
  const readingList = store.getState().readingList.items;
  if (readingList === previousReadingList) return;
  previousReadingList = readingList;

  try {
    window.localStorage.setItem(
      "book-library-reading-list",
      JSON.stringify(readingList)
    );
  } catch (error) {
    console.error("Could not save the reading list to local storage.", error);
  }
});

export default store;

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
