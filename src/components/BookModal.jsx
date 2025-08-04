import React from "react";

const BookModal = ({ book, onClose, onSave, isSaved }) => {
  if (!book) return null;

  const info = book.volumeInfo || {};

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center px-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white/5 text-white rounded-2xl shadow-2xl border border-white/10 p-6 flex flex-col md:flex-row gap-6 backdrop-blur"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-4 right-6 text-2xl font-bold text-white hover:text-red-400"
          onClick={onClose}
        >
          ×
        </button>

        <div className="flex-shrink-0 w-full md:w-1/3">
          <img
            src={info.imageLinks?.thumbnail || ""}
            alt={info.title}
            className="w-full h-auto object-contain rounded-xl shadow-md"
          />
        </div>

        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-1">{info.title || "No Title"}</h2>
          <p className="text-white/80 text-sm mb-3">
            {info.authors?.join(", ") || "Unknown Author"}
          </p>

          <div className="text-sm text-white/70 space-y-1">
            {info.pageCount && <p><strong>Pages:</strong> {info.pageCount}</p>}
            {info.publishedDate && <p><strong>Published:</strong> {info.publishedDate}</p>}
            {info.categories && <p><strong>Category:</strong> {info.categories.join(", ")}</p>}
            {info.averageRating && <p><strong>Rating:</strong> ⭐ {info.averageRating}</p>}
          </div>

          {info.description && (
            <div className="mt-4 max-h-48 overflow-y-auto pr-1 text-sm text-white/90">
              <p>{info.description}</p>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-4">
            {info.previewLink && (
              <a
                href={info.previewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded text-sm font-medium"
              >
                Preview Book
              </a>
            )}
            <button
              onClick={() => onSave(book)}
              className={`px-4 py-2 text-sm rounded font-medium ${
                isSaved
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {isSaved ? "Saved ✓" : "Save Book"}
            </button>
            <button
              onClick={onClose}
              className="ml-auto text-sm text-white/70 hover:text-white"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookModal;
