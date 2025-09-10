// src/App.jsx
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import { useEffect, useState } from "react";

function App() {
  // ⭐ Favorites state
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bf_favs") || "[]");
    } catch {
      return [];
    }
  });

  // ⭐ Keyboard shortcut → `/` focuses search
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "/") {
        e.preventDefault();
        const el = document.getElementById("search-input");
        if (el) el.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const saveFavorite = (book) => {
  const exists = favorites.some((f) => f.key === book.key);
  let updated;
  if (exists) {
    updated = favorites.filter((f) => f.key !== book.key); // remove
  } else {
    updated = [book, ...favorites]; // add
  }
  setFavorites(updated);
  localStorage.setItem("bf_favs", JSON.stringify(updated));
};


 return (
    <div
      className="min-h-screen relative bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1628097721657-b0c6ab0b9ad4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      }}
    >
      {/* dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* main content */}
      <div className="relative z-10 min-h-screen">
        <Navbar />
        <Home saveFavorite={saveFavorite} favorites={favorites} />
      </div>
    </div>
  );
}


export default App;
