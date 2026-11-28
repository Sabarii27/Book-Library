import { createContext, useCallback, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const ReadingListContext = createContext(null);

export function ReadingListProvider({ children }) {
  const [readingList, setReadingList] = useLocalStorage("book-library-reading-list", []);

  const addToReadingList = useCallback((book) => {
    setReadingList((currentList) => {
      if (currentList.some((item) => item.id === book.id)) return currentList;
      return [...currentList, { id: book.id, book, status: "Want to read" }];
    });
  }, [setReadingList]);

  const removeFromReadingList = useCallback((id) => {
    setReadingList((currentList) =>
      currentList.filter((item) => item.id !== id)
    );
  }, [setReadingList]);

  const updateStatus = useCallback((id, status) => {
    setReadingList((currentList) =>
      currentList.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  }, [setReadingList]);

  const isInList = useCallback(
    (id) => readingList.some((item) => item.id === id),
    [readingList]
  );

  const value = useMemo(
    () => ({
      readingList,
      addToReadingList,
      removeFromReadingList,
      updateStatus,
      isInList,
      count: readingList.length,
    }),
    [
      readingList,
      addToReadingList,
      removeFromReadingList,
      updateStatus,
      isInList,
    ]
  );

  return (
    <ReadingListContext.Provider value={value}>
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const context = useContext(ReadingListContext);
  if (!context) {
    throw new Error("useReadingList must be used within a ReadingListProvider");
  }
  return context;
}
