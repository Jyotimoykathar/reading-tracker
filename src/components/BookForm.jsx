import { useState } from "react";

export default function BookForm({ handleAddBook }) {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    readingStatus: "Not Started",
  });
  function handleBookSubmit(e) {
    e.preventDefault();
    if (!formData.title.trim() || !formData.author.trim()) return;
    const newBook = { ...formData, id: crypto.randomUUID() };

    handleAddBook(newBook);
    setFormData({ title: "", author: "", readingStatus: "Not Started" });
  }

  return (
    <div className="mb-8 max-w-md rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <h3 className="text-base font-bold text-gray-900 mb-3">Add New Book</h3>
      <form onSubmit={handleBookSubmit} className="max-w-md space-y-5">
        <input
          type="text"
          value={formData.title}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, title: e.target.value }))
          }
          placeholder="title"
          className="w-full border border-gray-300 px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          value={formData.author}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, author: e.target.value }))
          }
          placeholder="author"
          className="w-full border border-gray-300 px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 "
        />
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
          submit
        </button>
      </form>
    </div>
  );
}
