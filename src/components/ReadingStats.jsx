export default function ReadingStats({ books }) {
  const booksCompleted = books.filter(
    (book) => book.readingStatus === "Completed"
  ).length;

  const booksReading = books.filter(
    (book) => book.readingStatus === "Currently Reading"
  ).length;

  const booksNotStarted = books.filter(
    (book) => book.readingStatus === "Not Started"
  ).length;

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="text-base font-bold text-gray-900 bg-gray-50 p-2 mb-3">
        ReadingStats
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-md border border-gray-200 bg-gray-50 p-3">
          <p className="text-xs font-medium text-gray-500">Total Books</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {books.length}
          </p>
        </div>
        <div className="rounded-md border border-green-200 bg-green-100 p-3">
          <p className="text-xs font-medium text-green-700">Books Completed</p>
          <p className="text-2xl font-bold text-green-700 mt-1">
            {booksCompleted}
          </p>
        </div>
        <div className="rounded-md border border-blue-200 bg-blue-100 p-3">
          <p className="text-xs font-medium text-blue-700 mt-1">
            Books Currently Reading
          </p>
          <p className="text-2xl font-bold text-blue-700 mt-1">
            {booksReading}
          </p>
        </div>
        <div className="rounded-md border border-gray-300 bg-gray-200 p-3">
          <p className="text-xs font-medium text-gray-800">Books Not Started</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">
            {booksNotStarted}
          </p>
        </div>
      </div>
    </div>
  );
}
