"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { STORIES } from "@/data/stories";
import { ADVICE } from "@/data/advice";
import { CONFESSIONS } from "@/data/confessions";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

type SearchResult = {
  id: string;
  type: "story" | "advice" | "confession";
  title: string;
  excerpt: string;
  category?: string;
  url: string;
  icon: string;
  metadata?: string;
};

const popularSearches = [
  "heartbreak",
  "love",
  "relationship advice",
  "dating",
  "mental health",
  "self care",
  "breakup",
  "anxiety",
];

export default function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "stories" | "advice" | "confessions">("all");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("recentSearches");
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        // Ignore parse errors
      }
    }
  }, []);

  // Auto-focus input when modal opens
  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [open]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K to open
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (!open) {
          // This would need to be handled by parent, but we can close on Escape
        }
      }
      // Escape to close
      if (e.key === "Escape" && open) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  // Search function
  const searchResults = useMemo(() => {
    if (!query.trim()) return [];

    const lowerQuery = query.toLowerCase();
    const results: SearchResult[] = [];

    // Search stories
    if (selectedCategory === "all" || selectedCategory === "stories") {
      STORIES.forEach((story) => {
        if (
          story.title.toLowerCase().includes(lowerQuery) ||
          story.excerpt.toLowerCase().includes(lowerQuery) ||
          story.category.toLowerCase().includes(lowerQuery)
        ) {
          results.push({
            id: story.id,
            type: "story",
            title: story.title,
            excerpt: story.excerpt,
            category: story.category,
            url: `/stories/${story.id}`,
            icon: "📖",
            metadata: `${story.likes} likes • ${story.readTime}`,
          });
        }
      });
    }

    // Search advice
    if (selectedCategory === "all" || selectedCategory === "advice") {
      ADVICE.forEach((advice) => {
        if (
          advice.title.toLowerCase().includes(lowerQuery) ||
          advice.excerpt.toLowerCase().includes(lowerQuery) ||
          advice.category.toLowerCase().includes(lowerQuery) ||
          advice.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
        ) {
          results.push({
            id: advice.id,
            type: "advice",
            title: advice.title,
            excerpt: advice.excerpt,
            category: advice.category,
            url: `/advice/${advice.id}`,
            icon: "💡",
            metadata: `▲ ${advice.upvotes - advice.downvotes} helpful • ${advice.comments} comments`,
          });
        }
      });
    }

    // Search confessions
    if (selectedCategory === "all" || selectedCategory === "confessions") {
      CONFESSIONS.forEach((confession) => {
        if (
          confession.text.toLowerCase().includes(lowerQuery) ||
          confession.mood.toLowerCase().includes(lowerQuery) ||
          confession.category.toLowerCase().includes(lowerQuery)
        ) {
          const totalReactions = Object.values(confession.reactions).reduce((sum, val) => sum + val, 0);
          results.push({
            id: confession.id,
            type: "confession",
            title: confession.text.substring(0, 60) + (confession.text.length > 60 ? "..." : ""),
            excerpt: confession.text,
            category: confession.mood,
            url: `/confessions#${confession.id}`,
            icon: "💭",
            metadata: `${totalReactions} reactions • ${confession.category}`,
          });
        }
      });
    }

    return results.slice(0, 10); // Limit to 10 results
  }, [query, selectedCategory]);

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    // Save to recent searches
    const updated = [searchQuery, ...recentSearches.filter((s) => s !== searchQuery)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));

    setQuery(searchQuery);
  };

  const handleResultClick = (result: SearchResult) => {
    handleSearch(query);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md"
          onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-x-4 top-[5%] md:top-[3%] bottom-[5%] md:bottom-[3%] z-[101] mx-auto max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative h-full rounded-3xl shadow-2xl overflow-hidden border border-white/20 flex flex-col"
              style={{
                background: "var(--card)",
                color: "var(--text)",
              }}
            >
              {/* Gradient header */}
              <div className="relative bg-gradient-to-r from-[var(--accent)]/20 via-pink-500/20 to-red-500/20 p-6 md:p-8 border-b border-white/10 flex-shrink-0">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-1 flex items-center gap-2">
                      <span>🔍</span>
                      <span>Search Everything</span>
                    </h2>
                    <p className="text-sm text-[var(--text-light)]">
                      Find stories, advice, confessions, and more
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all text-[var(--text)]"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Search Input */}
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-light)]">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
              <input
                    ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for anything..."
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[var(--bg)] border-2 border-white/20 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 outline-none transition-all text-[var(--text)] placeholder:text-[var(--text-light)] text-lg"
                  />
                  {query && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      onClick={() => setQuery("")}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </motion.button>
                  )}
                </div>

                {/* Category Filters */}
                <div className="flex items-center gap-2 mt-4 flex-wrap">
                  {[
                    { id: "all", label: "All", icon: "🌐" },
                    { id: "stories", label: "Stories", icon: "📖" },
                    { id: "advice", label: "Advice", icon: "💡" },
                    { id: "confessions", label: "Confessions", icon: "💭" },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id as any)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
                        selectedCategory === cat.id
                          ? "bg-[var(--accent)] text-white shadow-lg scale-105"
                          : "bg-white/10 text-[var(--text-light)] hover:bg-white/20"
                      }`}
                    >
                      <span>{cat.icon}</span>
                      <span>{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Results Area */}
              <div className="flex-1 overflow-y-auto custom-scrollbar min-h-0">
                {query.trim() ? (
                  <>
                    {searchResults.length > 0 ? (
                      <div className="p-6 md:p-8 space-y-3">
                        <div className="px-2 py-1 text-xs font-semibold text-[var(--text-light)] uppercase tracking-wide mb-2">
                          {searchResults.length} Result{searchResults.length !== 1 ? "s" : ""}
                        </div>
                        {searchResults.map((result, idx) => (
                          <motion.div
                            key={`${result.type}-${result.id}`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            onClick={() => handleResultClick(result)}
                          >
                            <Link
                              href={result.url}
                              className="block p-4 rounded-xl bg-[var(--bg)] hover:bg-[var(--bg2)] border border-white/10 hover:border-[var(--accent)]/30 transition-all group"
                            >
                              <div className="flex items-start gap-4">
                                <div className="text-3xl flex-shrink-0">{result.icon}</div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1">
                                    <h3 className="font-bold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors line-clamp-1">
                                      {result.title}
                                    </h3>
                                    {result.category && (
                                      <span className="px-2 py-0.5 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] text-xs font-semibold flex-shrink-0">
                                        {result.category}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-sm text-[var(--text-light)] line-clamp-2 mb-2">
                                    {result.excerpt}
                                  </p>
                                  {result.metadata && (
                                    <p className="text-xs text-[var(--text-light)]">{result.metadata}</p>
                                  )}
                                </div>
                                <div className="flex-shrink-0 text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity">
                                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                  </svg>
                                </div>
                              </div>
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-12 md:p-16 text-center">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-xl font-semibold mb-2 text-[var(--text)]">No results found</h3>
                        <p className="text-[var(--text-light)] mb-6">
                          Try different keywords or check your spelling
                        </p>
                        <div className="flex flex-wrap justify-center gap-2">
                          {popularSearches.slice(0, 4).map((search) => (
                            <button
                              key={search}
                              onClick={() => handleSearch(search)}
                              className="px-4 py-2 rounded-full bg-[var(--bg)] border border-white/20 text-sm text-[var(--text-light)] hover:bg-[var(--accent)]/10 hover:text-[var(--accent)] transition-all"
                            >
                              {search}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="p-6 md:p-8">
                    {/* Recent Searches */}
                    {recentSearches.length > 0 && (
                      <div className="mb-8">
                        <div className="px-2 py-1 text-xs font-semibold text-[var(--text-light)] uppercase tracking-wide mb-3">
                          Recent Searches
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {recentSearches.map((search) => (
              <button
                              key={search}
                              onClick={() => handleSearch(search)}
                              className="px-4 py-2 rounded-full bg-[var(--bg)] border border-white/20 text-sm text-[var(--text)] hover:bg-[var(--accent)]/10 hover:border-[var(--accent)]/30 transition-all flex items-center gap-2 group"
              >
                              <span>🕐</span>
                              <span>{search}</span>
              </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Popular Searches */}
                    <div>
                      <div className="px-2 py-1 text-xs font-semibold text-[var(--text-light)] uppercase tracking-wide mb-3">
                        Popular Searches
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {popularSearches.map((search, idx) => (
                          <motion.button
                            key={search}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            onClick={() => handleSearch(search)}
                            className="px-4 py-3 rounded-xl bg-gradient-to-br from-[var(--bg)] to-[var(--bg2)] border border-white/20 text-sm font-medium text-[var(--text)] hover:bg-[var(--accent)]/10 hover:border-[var(--accent)]/30 transition-all text-left group"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-lg">🔥</span>
                              <span className="group-hover:text-[var(--accent)] transition-colors">{search}</span>
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="mt-6 pt-6 border-t border-white/10">
                      <div className="px-2 py-1 text-xs font-semibold text-[var(--text-light)] uppercase tracking-wide mb-3">
                        Quick Actions
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {[
                          { label: "Trending", icon: "🔥", href: "/trending" },
                          { label: "Stories", icon: "📖", href: "/stories" },
                          { label: "Advice", icon: "💡", href: "/advice" },
                          { label: "Confessions", icon: "💭", href: "/confessions" },
                        ].map((action) => (
                          <Link
                            key={action.label}
                            href={action.href}
                            onClick={onClose}
                            className="px-4 py-3 rounded-xl bg-[var(--bg)] border border-white/20 text-sm font-medium text-[var(--text)] hover:bg-[var(--accent)]/10 hover:border-[var(--accent)]/30 transition-all text-center group"
                          >
                            <div className="text-2xl mb-1">{action.icon}</div>
                            <div className="text-xs group-hover:text-[var(--accent)] transition-colors">
                              {action.label}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Keyboard Shortcut Hint */}
                    <div className="mt-6 pt-6 border-t border-white/10">
                      <div className="flex items-center justify-center gap-4 text-xs text-[var(--text-light)]">
                        <div className="flex items-center gap-2">
                          <kbd className="px-2 py-1 rounded bg-[var(--bg)] border border-white/20 font-mono">
                            ⌘
                          </kbd>
                          <span>+</span>
                          <kbd className="px-2 py-1 rounded bg-[var(--bg)] border border-white/20 font-mono">
                            K
                          </kbd>
                          <span className="ml-2">to open search</span>
                        </div>
                        <span>•</span>
                        <div className="flex items-center gap-2">
                          <kbd className="px-2 py-1 rounded bg-[var(--bg)] border border-white/20 font-mono">
                            Esc
                          </kbd>
                          <span className="ml-2">to close</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
