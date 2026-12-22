/************************/
/*** Reading Tracker ***/
/************************/
import { useState } from "react";
import PageContainer from "./components/PageContainer";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";
import ReadingStats from "./components/ReadingStats";
export default function App() {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      readingStatus: "Currently Reading",
    },
    {
      id: 2,
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      readingStatus: "Completed",
    },
    {
      id: 3,
      title: "1984",
      author: "George Orwell",
      readingStatus: "Not Started",
    },
  ]);

  function handleDelete(id) {
    setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id));
  }
  function handleReadingStatus(id, newStatus) {
    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book.id === id ? { ...book, readingStatus: newStatus } : book
      )
    );
  }
  function handleAddBook(newBook) {
    setBooks((prevBooks) => [...prevBooks, newBook]);
  }
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <PageContainer
        title="Reading Tracker"
        subtitle="Track books you want to read, are reading, or have finished"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start mb-8">
          <ReadingStats books={books} />
          <BookForm handleAddBook={handleAddBook} />
        </div>

        <BookList
          books={books}
          handleDelete={handleDelete}
          handleReadingStatus={handleReadingStatus}
        />
      </PageContainer>
    </div>
  );
}
