export default function BookCard({
  id,
  title,
  author,
  readingStatus,
  handleDelete,
  handleReadingStatus,
}) {
  return (
    <div className="bg-white p-6  rounded-lg shadow-md">
      <h3 className="text-base font-bold uppercase text-gray-900 leading-snug">
        {title}
      </h3>
      <p className="text-sm text-gray-600 mt-1">Author: {author}</p>
      {/* bottom section: status control and delete */}
      <div className="mt-5">
        <label
          htmlFor={`status-${id}`}
          className="block text-xs font-medium text-gray-500 mb-1"
        >
          Reading Status
        </label>
        <select
          id={`status-${id}`}
          name="readingStatus"
          value={readingStatus}
          onChange={(e) => handleReadingStatus(id, e.target.value)}
          className={`${
            readingStatus === "Currently Reading"
              ? "bg-blue-100 text-blue-700 border-blue-200"
              : readingStatus === "Completed"
              ? "bg-green-100 text-green-700 border-green-200"
              : "bg-gray-200 text-gray-800 border-gray-300"
          } w-full rounded-md border  px-3 py-2 text-sm font-medium focus:border-indigo-500  focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors`}
        >
          <option value="Not Started" className="bg-white text-gray-800">
            Not Started
          </option>
          <option value="Currently Reading" className="bg-white text-gray-800">
            Currently Reading
          </option>
          <option value="Completed" className="bg-white text-gray-800">
            Completed
          </option>
        </select>
        <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end">
          <button
            onClick={() => handleDelete(id)}
            className="px-5 py-2.5 rounded-md bg-red-100 text-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
