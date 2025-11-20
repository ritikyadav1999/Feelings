"use client";

import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import Link from "next/link";
import HeartParticles from "@/components/HeartParticles";
import Footer from "@/components/Footer";
import { CONFESSIONS, Confession } from "@/data/confessions";

const moods = [
  { name: "All", emoji: "📚", value: null },
  { name: "Bittersweet", emoji: "🌫️", value: "Bittersweet" },
  { name: "Confused", emoji: "🤔", value: "Confused" },
  { name: "Regret", emoji: "😔", value: "Regret" },
  { name: "Heartbreak", emoji: "💔", value: "Heartbreak" },
  { name: "Happy", emoji: "😊", value: "Happy" },
  { name: "Sad", emoji: "😢", value: "Sad" },
  { name: "Torn", emoji: "😣", value: "Torn" },
];

const categories = [
  { name: "All", value: null },
  { name: "Love", value: "Love" },
  { name: "Relationship", value: "Relationship" },
  { name: "Regret", value: "Regret" },
  { name: "Mental Health", value: "Mental Health" },
  { name: "Success", value: "Success" },
  { name: "Self-Doubt", value: "Self-Doubt" },
  { name: "Dating", value: "Dating" },
];

export default function ConfessionsPage() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"priority" | "trending" | "newest" | "most-relatable">("priority");
  const [showShareModal, setShowShareModal] = useState(false);

  // Filter and sort confessions
  const filteredConfessions = useMemo(() => {
    let filtered = [...CONFESSIONS];

    if (selectedMood) {
      filtered = filtered.filter(c => c.mood === selectedMood);
    }

    if (selectedCategory) {
      filtered = filtered.filter(c => c.category === selectedCategory);
    }

    // Priority-based sorting
    switch (sortBy) {
      case "priority":
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        filtered.sort((a, b) => {
          const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
          if (priorityDiff !== 0) return priorityDiff;
          // If same priority, sort by total reactions
          const totalA = Object.values(a.reactions).reduce((sum, val) => sum + val, 0);
          const totalB = Object.values(b.reactions).reduce((sum, val) => sum + val, 0);
          return totalB - totalA;
        });
        break;
      case "trending":
        filtered.sort((a, b) => {
          const totalA = Object.values(a.reactions).reduce((sum, val) => sum + val, 0);
          const totalB = Object.values(b.reactions).reduce((sum, val) => sum + val, 0);
          return totalB - totalA;
        });
        break;
      case "most-relatable":
        filtered.sort((a, b) => b.reactions.relate - a.reactions.relate);
        break;
      case "newest":
      default:
        // Keep original order (newest first)
        break;
    }

    return filtered;
  }, [selectedMood, selectedCategory, sortBy]);

  const topConfessions = CONFESSIONS.filter(c => c.priority === "high")
    .sort((a, b) => {
      const totalA = Object.values(a.reactions).reduce((sum, val) => sum + val, 0);
      const totalB = Object.values(b.reactions).reduce((sum, val) => sum + val, 0);
      return totalB - totalA;
    })
    .slice(0, 3);

  const ConfessionCard = ({ confession, featured = false }: { confession: Confession; featured?: boolean }) => {
    const totalReactions = Object.values(confession.reactions).reduce((sum, val) => sum + val, 0);
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "-50px" }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        whileHover={{ y: -4, scale: 1.01 }}
        className={`relative rounded-2xl p-6 bg-gradient-to-br from-[var(--card)] to-[var(--bg2)] border border-white/20 shadow-lg hover:shadow-xl transition-all will-change-transform ${
          featured ? "ring-2 ring-[var(--accent)]/30" : ""
        }`}
        style={{ transform: "translateZ(0)" }}
      >
        {confession.priority === "high" && (
          <div className="absolute top-4 right-4 px-2 py-1 bg-[var(--accent)]/20 text-[var(--accent)] text-xs font-bold rounded-full">
            🔥 Hot
          </div>
        )}

        <div className="flex items-start gap-3 mb-4">
          <div className="text-2xl">{moods.find(m => m.value === confession.mood)?.emoji || "💭"}</div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-[var(--accent)] uppercase tracking-wide">
                {confession.mood}
              </span>
              <span className="text-xs text-[var(--text-light)]">•</span>
              <span className="text-xs text-[var(--text-light)]">{confession.timestamp}</span>
            </div>
            <p className="text-[var(--text)] leading-relaxed">{confession.text}</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 text-sm text-[var(--text-light)] hover:text-[var(--accent)] transition-colors">
              <span>❤️</span>
              <span>{confession.reactions.heart}</span>
            </button>
            <button className="flex items-center gap-1 text-sm text-[var(--text-light)] hover:text-[var(--accent)] transition-colors">
              <span>🤗</span>
              <span>{confession.reactions.support}</span>
            </button>
            <button className="flex items-center gap-1 text-sm text-[var(--text-light)] hover:text-[var(--accent)] transition-colors">
              <span>💯</span>
              <span>{confession.reactions.relate}</span>
            </button>
            <button className="flex items-center gap-1 text-sm text-[var(--text-light)] hover:text-[var(--accent)] transition-colors">
              <span>😮</span>
              <span>{confession.reactions.wow}</span>
            </button>
          </div>
          <div className="text-xs text-[var(--text-light)]">
            {totalReactions} reactions
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="pb-20 bg-[var(--bg)] text-[var(--text)]">
      {/* HERO SECTION */}
      <section className="relative h-[85vh] w-full flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <HeartParticles />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.25 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute top-0 left-0 w-[40rem] h-[40rem] rounded-full blur-[140px] pointer-events-none will-change-opacity"
          style={{ 
            background: "var(--gradient-hero)",
            transform: "translateZ(0)",
            backfaceVisibility: "hidden"
          }}
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.25 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute bottom-0 right-0 w-[35rem] h-[35rem] rounded-full blur-[140px] pointer-events-none will-change-opacity"
          style={{ 
            background: "var(--gradient-hero)",
            transform: "translateZ(0)",
            backfaceVisibility: "hidden"
          }}
        />

        <div className="relative z-20 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="inline-block mb-6"
          >
            <span className="px-4 py-2 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-sm font-semibold border border-[var(--accent)]/20">
              🔒 100% Anonymous
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 will-change-transform"
            style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
          >
            <span className="bg-[var(--accent)] bg-clip-text text-transparent">
              Confessions
            </span>
            <br />
            <span className="text-[var(--text)]">
              Share Your Truth
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
            className="text-lg md:text-xl text-[var(--text-light)] max-w-2xl mx-auto mb-10 leading-relaxed will-change-transform"
            style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
          >
            A safe space to share what's in your heart. Read authentic confessions, or anonymously share your own truth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 will-change-transform"
            style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
          >
            <button
              onClick={() => setShowShareModal(true)}
              className="group px-8 py-4 rounded-full bg-[var(--accent)] text-white shadow-xl hover:shadow-2xl text-lg font-semibold transition-all hover:scale-105 relative overflow-hidden"
            >
              <span className="relative z-10">Share Your Confession →</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
            </button>
            <Link
              href="#confessions"
              className="px-8 py-4 rounded-full border-2 border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)]/10 text-lg font-semibold transition-all hover:scale-105"
            >
              Read Confessions
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-12 flex flex-wrap justify-center items-center gap-6 text-sm text-[var(--text-light)]"
          >
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Completely Anonymous</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>No Judgment</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Safe Space</span>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
      </section>

      {/* QUICK STATS */}
      <section className="px-6 max-w-7xl mx-auto -mt-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          style={{ transform: "translateZ(0)" }}
        >
          {[
            { label: "Confessions", value: CONFESSIONS.length, icon: "💭", color: "from-purple-500/20 to-pink-500/20" },
            { label: "Daily Shares", value: "247", icon: "📝", color: "from-pink-500/20 to-rose-500/20" },
            { label: "Support Given", value: "8.2k", icon: "🤗", color: "from-rose-500/20 to-red-500/20" },
            { label: "Anonymous Users", value: "1.4k", icon: "🔒", color: "from-red-500/20 to-pink-500/20" },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-50px" }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.05 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className={`p-6 rounded-2xl bg-gradient-to-br ${stat.color} border border-white/20 shadow-xl backdrop-blur-sm will-change-transform`}
              style={{ transform: "translateZ(0)" }}
            >
              <div className="text-3xl mb-3">{stat.icon}</div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-[var(--text-light)] font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* TOP PRIORITY CONFESSIONS */}
      {topConfessions.length > 0 && (
        <section className="px-6 max-w-7xl mx-auto mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-50px" }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="mb-8"
            style={{ transform: "translateZ(0)" }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-2">
              🔥 <span className="bg-[var(--accent)] bg-clip-text text-transparent">Hot</span> Confessions
            </h2>
            <p className="text-[var(--text-light)]">Most engaging confessions right now</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topConfessions.map((confession, idx) => (
              <ConfessionCard key={confession.id} confession={confession} featured={true} />
            ))}
          </div>
        </section>
      )}

      {/* FILTERS AND SORT */}
      <section id="confessions" className="px-6 max-w-7xl mx-auto mt-24">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-50px" }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-4xl md:text-5xl font-bold"
            style={{ transform: "translateZ(0)" }}
          >
            All <span className="bg-[var(--accent)] bg-clip-text text-transparent">Confessions</span>
          </motion.h2>

          {/* Sort Options */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm text-[var(--text-light)]">Sort:</span>
            <div className="flex gap-2 flex-wrap">
              {[
                { id: "priority", label: "Priority" },
                { id: "trending", label: "Trending" },
                { id: "most-relatable", label: "Most Relatable" },
                { id: "newest", label: "Newest" },
              ].map((option) => (
                <button
                  key={option.id}
                  onClick={() => setSortBy(option.id as any)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    sortBy === option.id
                      ? "bg-[var(--accent)] text-white shadow-lg"
                      : "bg-[var(--card)] text-[var(--text-light)] hover:bg-[var(--card)]/80"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mood Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-6"
          style={{ transform: "translateZ(0)" }}
        >
          <h3 className="text-sm font-semibold text-[var(--text-light)] mb-3 uppercase tracking-wide">Filter by Mood</h3>
          <div className="flex flex-wrap gap-3">
            {moods.map((mood) => (
              <button
                key={mood.name}
                onClick={() => setSelectedMood(mood.value)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                  selectedMood === mood.value
                    ? "bg-[var(--accent)] text-white shadow-lg scale-105"
                    : "bg-[var(--card)] text-[var(--text)] hover:bg-[var(--card)]/80 border border-white/20"
                }`}
              >
                <span>{mood.emoji}</span>
                <span>{mood.name}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-8"
          style={{ transform: "translateZ(0)" }}
        >
          <h3 className="text-sm font-semibold text-[var(--text-light)] mb-3 uppercase tracking-wide">Filter by Category</h3>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category.value
                    ? "bg-[var(--accent)] text-white shadow-lg scale-105"
                    : "bg-[var(--card)] text-[var(--text)] hover:bg-[var(--card)]/80 border border-white/20"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Confessions Grid */}
        {filteredConfessions.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h4 className="text-xl font-semibold mb-2">No confessions found</h4>
            <p className="text-[var(--text-light)]">Try selecting different filters</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredConfessions.map((confession) => (
              <ConfessionCard key={confession.id} confession={confession} />
            ))}
          </div>
        )}
      </section>

      {/* SHARE MODAL */}
      {showShareModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setShowShareModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[var(--card)] rounded-3xl p-8 max-w-2xl w-full border border-white/20 shadow-2xl"
          >
            <h3 className="text-2xl font-bold mb-4">Share Your Confession</h3>
            <p className="text-sm text-[var(--text-light)] mb-6">
              Your confession will be completely anonymous. Share what's in your heart.
            </p>
            <textarea
              placeholder="What's on your mind? Share your truth..."
              className="w-full h-40 p-4 rounded-xl bg-[var(--bg)] border border-white/20 text-[var(--text)] placeholder:text-[var(--text-light)] resize-none focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
            <div className="flex items-center justify-between mt-6">
              <div className="flex gap-2">
                {moods.slice(1, 6).map((mood) => (
                  <button
                    key={mood.name}
                    className="px-3 py-1.5 rounded-full text-sm bg-[var(--bg)] border border-white/20 hover:bg-[var(--accent)]/10 transition-colors"
                  >
                    {mood.emoji} {mood.name}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowShareModal(false)}
                  className="px-6 py-2 rounded-full border border-white/20 hover:bg-[var(--bg)] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // Handle submission
                    setShowShareModal(false);
                  }}
                  className="px-6 py-2 rounded-full bg-[var(--accent)] text-white hover:opacity-90 transition-opacity"
                >
                  Share Anonymously
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}

