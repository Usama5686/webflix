// components/SearchBar.tsx

"use client";

import { useState } from "react";

type Props = {
  onSearch: (query: string) => void;
};

export default function SearchBar({ onSearch }: Props) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-md items-center gap-2 rounded-full bg-neutral-900 px-4 py-2"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search movies..."
        className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none"
      />
      <button
        type="submit"
        className="font-semibold text-white transition hover:text-red-500"
      >
        Search
      </button>
    </form>
  );
}
