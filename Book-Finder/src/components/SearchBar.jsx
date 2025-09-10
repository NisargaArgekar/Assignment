import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react"; // icons

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loadingSuggest, setLoadingSuggest] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const timeoutRef = useRef(null);
  const abortRef = useRef(null);

  const API_URL = import.meta.env.VITE_OPENLIBRARY_API;

  // 🔍 Fetch suggestions
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }
    setLoadingSuggest(true);
    clearTimeout(timeoutRef.current);
    if (abortRef.current) abortRef.current.abort();

    timeoutRef.current = setTimeout(async () => {
      abortRef.current = new AbortController();
      try {
        const res = await fetch(
          `${API_URL}?title=${encodeURIComponent(query)}`,
          { signal: abortRef.current.signal }
        );
        const data = await res.json();
        setSuggestions(data.docs.slice(0, 6));
      } catch (err) {
        if (err.name !== "AbortError") console.error(err);
      } finally {
        setLoadingSuggest(false);
      }
    }, 350);

    return () => {
      clearTimeout(timeoutRef.current);
      if (abortRef.current) abortRef.current.abort();
    };
  }, [query, API_URL]);

  // ✅ Centralized search action
  const runSearch = (title) => {
    if (!title.trim()) return;
    setQuery(title);
    onSearch(title);
    setSuggestions([]);
    setActiveIndex(-1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runSearch(query);
  };

  const handleKeyDown = (e) => {
    if (suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev <= 0 ? suggestions.length - 1 : prev - 1
      );
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      runSearch(suggestions[activeIndex].title);
    }
  };

  return (
    <div className="mx-auto w-full md:w-2/3 relative">
      <form
        onSubmit={handleSubmit}
        className="flex items-center shadow-md rounded-xl bg-white/90 backdrop-blur-sm focus-within:ring-2 focus-within:ring-blue-500 overflow-hidden"
      >
        <Search className="ml-3 text-gray-500 w-5 h-5" />
        <input
          id="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 p-3 bg-transparent placeholder-gray-500 focus:outline-none text-sm sm:text-base"
          placeholder="Search books by title (e.g. 'Pride and Prejudice')"
          aria-label="Search books by title"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        )}
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700 transition"
        >
          Search
        </button>
      </form>

      {(loadingSuggest || suggestions.length > 0) && (
        <ul className="absolute z-30 mt-2 w-full bg-white rounded-xl shadow-lg max-h-60 overflow-auto">
          {loadingSuggest && (
            <li className="p-3 text-sm text-gray-500">Searching...</li>
          )}
          {suggestions.map((s, i) => (
            <li
              key={`${s.key ?? s.title}_${i}`}
              onClick={() => runSearch(s.title)}
              className={`cursor-pointer p-3 transition ${
                i === activeIndex ? "bg-blue-100" : "hover:bg-gray-100"
              }`}
            >
              <div className="font-medium truncate">{s.title}</div>
              <div className="text-xs text-gray-500">
                {s.author_name?.[0] ?? ""}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
