export default function BookModal({ book, onClose }) {
  if (!book) return null;

  const COVER_URL = import.meta.env.VITE_OPENLIBRARY_COVER;

  const cover = book.cover_i
    ? `${COVER_URL}/${book.cover_i}-L.jpg`
    : "https://via.placeholder.com/240x320?text=No+Cover";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-lg max-w-3xl w-full p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4">✕</button>
        <div className="flex gap-6 flex-col md:flex-row">
          <img src={cover} alt={book.title} className="w-44 h-64 object-cover rounded" />
          <div>
            <h2 className="text-2xl font-bold">{book.title}</h2>
            <p className="text-sm text-gray-600">{book.author_name?.join(", ")}</p>
            <p className="mt-4 text-gray-700">
              {book.subject ? `Subjects: ${book.subject.slice(0,8).join(", ")}` : "No subjects available."}
            </p>
            <p className="mt-3 text-sm text-gray-500">
              Edition count: {book.edition_count ?? "—"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
