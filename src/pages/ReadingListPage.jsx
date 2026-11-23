import ReadingList from "../components/ReadingList";

function ReadingListPage({ items, onRemove, onStatusChange }) {
  return (
    <div className="reading-list-page">
      <ReadingList
        items={items}
        books={items.map((item) => item.book)}
        onRemove={onRemove}
        onStatusChange={onStatusChange}
      />
    </div>
  );
}

export default ReadingListPage;
