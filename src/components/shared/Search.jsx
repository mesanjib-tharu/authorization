import { useState, useEffect } from "react";

export default function Search({ onSearch }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    // Only call API if onSearch is defined
    if (!onSearch) return;

    const handler = setTimeout(() => {
      onSearch(query); // call parent after delay
    }, 500); // 500ms debounce

    return () => clearTimeout(handler); // cancel previous timer
  }, [query, onSearch]); // only depends on query and stable onSearch

  return (
    <input
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search by title..."
      className="w-full placeholder:text-gray-400 border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
    />
  );
}
