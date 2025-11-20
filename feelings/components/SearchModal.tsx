"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function SearchModal({ open, onClose }: any) {
  const [query, setQuery] = useState("");

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-semibold mb-4 text-rose-600">
              Search Feelings
            </h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(`Searching for: ${query}`);
                onClose();
              }}
              className="flex"
            >
              <input
                type="text"
                className="w-full px-4 py-3 border border-rose-300 rounded-l-xl focus:ring-2 focus:ring-rose-200 outline-none"
                placeholder="Search stories, confessions..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-r-xl"
              >
                Go
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
