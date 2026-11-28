import ReadingList from "../components/ReadingList";
import { useReadingList } from "../context/ReadingListContext";

function ReadingListPage() {
  const { count } = useReadingList();

  return (
    <div className="reading-list-page">
      <h2>My reading list ({count})</h2>
      <ReadingList />
    </div>
  );
}

export default ReadingListPage;
