import { createContext, useCallback, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const ReadingListContext = createContext(null);

export function ReadingListProvider({ children }) {
  const [readingList, setReadingList] = useLocalStorage("book-library-reading-list", []);

  const addToReadingList = useCallback((book, status = "Want to read") => {
    setReadingList((currentList) => {
      if (currentList.some((item) => item.id === book.id)) return currentList;
      return [
        ...currentList,
        { id: book.id, book, status, pagesRead: Number(book.pagesRead) || 0 },
      ];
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

  const updatePagesRead = useCallback((id, pagesRead) => {
    setReadingList((currentList) =>
      currentList.map((item) =>
        item.id === id
          ? {
              ...item,
              pagesRead: Math.max(
                0,
                Math.min(Number(pagesRead) || 0, Number(item.book.totalPages) || 0)
              ),
            }
          : item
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
      updatePagesRead,
      isInList,
      count: readingList.length,
    }),
    [
      readingList,
      addToReadingList,
      removeFromReadingList,
      updateStatus,
      updatePagesRead,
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
