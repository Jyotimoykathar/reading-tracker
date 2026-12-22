import BookCard from "./BookCard";

export default function BookList({ handleDelete, handleReadingStatus, books }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-4">Book List</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {books.map((book) => (
          <BookCard
            id={book.id}
            title={book.title}
            author={book.author}
            readingStatus={book.readingStatus}
            handleReadingStatus={handleReadingStatus}
            handleDelete={handleDelete}
            key={book.id}
          />
        ))}
      </div>
    </div>
  );
}
