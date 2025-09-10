export default function BookCard({ book, onOpen, onSave, favorites = [] }) {
  const COVER_URL = import.meta.env.VITE_OPENLIBRARY_COVER;

  const cover = book.cover_i
    ? `${COVER_URL}/${book.cover_i}-L.jpg`
    : "https://via.placeholder.com/300x420?text=No+Cover";

  const isSaved = favorites.some((f) => f.key === book.key);

  return (
    <div
      onClick={() => onOpen(book)}
      className="group cursor-pointer bg-white/65 backdrop-blur-sm rounded-lg p-3 shadow-sm transform transition-all hover:-translate-y-2 hover:shadow-xl"
      role="button"
      tabIndex={0}
    >
      <div className="h-64 overflow-hidden rounded-md">
        <img
          src={cover}
          alt={book.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />
      </div>

      <h3 className="mt-3 font-semibold text-lg truncate">{book.title}</h3>
      <p className="text-sm text-gray-700">
        {book.author_name?.[0] || "Unknown author"}
      </p>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-gray-500">
          {book.first_publish_year || "—"}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSave(book);
          }}
          className={`text-xs px-2 py-1 rounded transition ${
            isSaved
              ? "bg-red-600 text-white hover:bg-red-700"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
          aria-label={isSaved ? "Remove from favorites" : "Save book"}
        >
          {isSaved ? "Remove" : "Save"}
        </button>
      </div>
    </div>
  );
}
