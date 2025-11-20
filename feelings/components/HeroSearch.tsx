"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function HeroSearch() {
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Searching for: ${query}`); // Replace with real search later
  };

  return (
    <motion.form
      onSubmit={handleSearch}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="mt-10 flex justify-center"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search stories, confessions, heartbreaks..."
        className="w-full max-w-lg px-6 py-3 rounded-l-full border border-rose-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none shadow-sm placeholder:text-zinc-400 transition"
      />
      <button
        type="submit"
        className="px-6 py-3 rounded-r-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium shadow-md hover:shadow-lg transition"
      >
        Search
      </button>
    </motion.form>
  );
}
