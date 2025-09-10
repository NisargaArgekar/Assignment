import { useState } from "react";
import SearchBar from "../components/Searchbar";
import BookCard from "../components/BookCard";

export default function Home({ saveFavorite, favorites }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchBooks = async (title) => {
  try {
    setLoading(true);
    setError("");
    const API_URL = import.meta.env.VITE_OPENLIBRARY_API;
    const res = await fetch(`${API_URL}?title=${title}`);
    const data = await res.json();
    if (!data.docs || data.docs.length === 0) {
      setError("No books found.");
    } else {
      setBooks(data.docs);
    }
  } catch (err) {
    setError("Something went wrong. Try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="p-4">
      {/* Search bar */}
      <SearchBar onSearch={fetchBooks} />

      {/* Status messages */}
      {loading && <p className="text-center mt-4">Loading...</p>}
      {error && <p className="text-center text-red-500 mt-4">{error}</p>}

      {/* Search results */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-6">
        {books.map((book, index) => (
          <BookCard
            key={index}
            book={book}
            onOpen={(b) => console.log("Open book:", b)} // later replace with modal
            onSave={saveFavorite}
            favorites={favorites}
          />
        ))}
      </div>

      {/* Favorites section */}
      <div className="mt-10">
        <h2 className="text-xl font-bold mb-4">⭐ My Favorites</h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {favorites.length === 0 ? (
            <p className="text-gray-500">No favorites yet.</p>
          ) : (
            favorites.map((book, index) => (
              <BookCard
                key={index}
                book={book}
                onOpen={(b) => console.log("Open book:", b)}
                onSave={saveFavorite}
                favorites={favorites}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
