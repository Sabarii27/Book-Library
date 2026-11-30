import ReadingList from "../components/ReadingList";
import { useReadingList } from "../context/ReadingListContext";

function ReadingListPage() {
  const { count } = useReadingList();

  return (
    <div className="mx-auto max-w-3xl">
      <h2 className="mb-4 text-2xl font-bold text-slate-900">My reading list ({count})</h2>
      <ReadingList />
    </div>
  );
}

export default ReadingListPage;
