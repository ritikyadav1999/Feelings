"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import HeartParticles from "@/components/HeartParticles";
import Footer from "@/components/Footer";
import { STORIES } from "@/data/stories";
import { ADVICE } from "@/data/advice";
import { CONFESSIONS } from "@/data/confessions";
import StoryCard from "@/components/StoryCard";

const popularCategories = [
  {
    id: "love-quizzes",
    emoji: "💞",
    title: "Love Quizzes",
    description: "Fun & viral personality quizzes",
    color: "from-pink-500/20 to-rose-500/20",
    href: "#",
  },
  {
    id: "message-generator",
    emoji: "💌",
    title: "Message Generator",
    description: "Love letters, flirty texts, apology messages",
    color: "from-rose-500/20 to-red-500/20",
    href: "#",
  },
  {
    id: "crush-confessions",
    emoji: "💘",
    title: "Crush Confessions",
    description: "Anonymous, juicy crush posts",
    color: "from-red-500/20 to-pink-500/20",
    href: "/confessions",
  },
  {
    id: "relationship-discussions",
    emoji: "💬",
    title: "Relationship Discussions",
    description: "Ask anything & get advice",
    color: "from-purple-500/20 to-pink-500/20",
    href: "/advice",
  },
  {
    id: "bedtime-stories",
    emoji: "🌙",
    title: "Bedtime Love Stories",
    description: "Soft, wholesome, cozy stories",
    color: "from-blue-500/20 to-purple-500/20",
    href: "/stories",
  },
  {
    id: "heartbreak-corner",
    emoji: "💔",
    title: "Heartbreak Corner",
    description: "Stories of healing and losing love",
    color: "from-gray-500/20 to-blue-500/20",
    href: "/stories",
  },
  {
    id: "compatibility-checker",
    emoji: "🔮",
    title: "Compatibility Checker",
    description: "Zodiac, names, MBTI compatibility",
    color: "from-purple-500/20 to-indigo-500/20",
    href: "#",
  },
  {
    id: "romance-memes",
    emoji: "😂",
    title: "Romance Memes",
    description: "Light-hearted and shareable",
    color: "from-yellow-500/20 to-orange-500/20",
    href: "#",
  },
  {
    id: "chat-stories",
    emoji: "📱",
    title: "Chat Stories",
    description: "iMessage-style romance chats",
    color: "from-green-500/20 to-teal-500/20",
    href: "#",
  },
  {
    id: "situationship-diaries",
    emoji: "🔥",
    title: "Situationship Diaries",
    description: "Almost-love stories Gen Z loves",
    color: "from-orange-500/20 to-red-500/20",
    href: "#",
  },
];

export default function TrendingPage() {
  // Get trending content
  const trendingStories = [...STORIES]
    .sort((a, b) => {
      const scoreA = (a.likes || 0) + (a.comments || 0) * 2 + (a.shares || 0);
      const scoreB = (b.likes || 0) + (b.comments || 0) * 2 + (b.shares || 0);
      return scoreB - scoreA;
    })
    .slice(0, 6);

  const trendingAdvice = [...ADVICE]
    .sort((a, b) => {
      const scoreA = a.upvotes * 2 + a.views + a.comments;
      const scoreB = b.upvotes * 2 + b.views + b.comments;
      return scoreB - scoreA;
    })
    .slice(0, 6);

  const trendingConfessions = [...CONFESSIONS]
    .sort((a, b) => {
      const totalA = Object.values(a.reactions).reduce((sum, val) => sum + val, 0);
      const totalB = Object.values(b.reactions).reduce((sum, val) => sum + val, 0);
      return totalB - totalA;
    })
    .slice(0, 6);

  return (
    <div className="pb-20 bg-[var(--bg)] text-[var(--text)] overflow-hidden">
      {/* HERO SECTION - Mesmerizing & Unique */}
      <section className="relative h-screen w-full flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <HeartParticles />
        </div>

        {/* Animated gradient orbs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.3, scale: 1.2 }}
          transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] pointer-events-none"
          style={{ 
            background: "var(--gradient-hero)",
            transform: "translateZ(0)",
          }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.3, scale: 1.2 }}
          transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[120px] pointer-events-none"
          style={{ 
            background: "var(--gradient-hero)",
            transform: "translateZ(0)",
          }}
        />

        <div className="relative z-20 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
            className="inline-block mb-6"
          >
            <span className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[var(--accent)]/20 to-[var(--accent)]/10 text-[var(--accent)] text-sm font-bold border-2 border-[var(--accent)]/30 shadow-lg">
              🔥 What's Hot Right Now
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
            className="text-6xl md:text-8xl lg:text-9xl font-black leading-tight mb-6"
          >
            <span className="bg-gradient-to-r from-[var(--accent)] via-pink-500 to-red-500 bg-clip-text text-transparent animate-pulse">
              TRENDING
            </span>
            <br />
            <span className="text-[var(--text)] text-5xl md:text-7xl">
              Everything That's
            </span>
            <br />
            <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
              🔥 ON FIRE 🔥
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-[var(--text-light)] max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Discover what's breaking the internet. Viral stories, hot confessions, trending advice, and everything that's making hearts race.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              href="#popular"
              className="group px-10 py-5 rounded-full bg-gradient-to-r from-[var(--accent)] to-pink-500 text-white shadow-2xl hover:shadow-[var(--accent)]/50 text-lg font-bold transition-all hover:scale-110 relative overflow-hidden"
            >
              <span className="relative z-10">Explore Trending →</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
            </Link>
          </motion.div>

          {/* Live indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12 flex items-center justify-center gap-2"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-3 h-3 bg-red-500 rounded-full"
            />
            <span className="text-sm font-semibold text-red-500">LIVE UPDATES</span>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
      </section>

      {/* POPULAR ON FEELINGS - Special Categories */}
      <section id="popular" className="px-6 max-w-7xl mx-auto mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
          style={{ transform: "translateZ(0)" }}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            whileInView={{ scale: 1 }}
            viewport={{ margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-6"
          >
            <span className="px-6 py-3 rounded-full bg-gradient-to-r from-[var(--accent)]/20 to-pink-500/20 text-[var(--accent)] text-base font-bold border-2 border-[var(--accent)]/30">
              ⭐ POPULAR ON FEELINGS
            </span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="bg-gradient-to-r from-[var(--accent)] via-pink-500 to-red-500 bg-clip-text text-transparent">
              Explore
            </span>
            <br />
            <span className="text-[var(--text)]">The Hottest Content</span>
          </h2>
          <p className="text-lg text-[var(--text-light)] max-w-2xl mx-auto">
            From viral quizzes to spicy confessions, discover what everyone's talking about
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {popularCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -12, scale: 1.05, rotateY: 5 }}
              className="group relative"
              style={{ transform: "translateZ(0)", transformStyle: "preserve-3d" }}
            >
              <Link href={category.href}>
                <div className={`relative h-full rounded-3xl p-6 bg-gradient-to-br ${category.color} border-2 border-white/20 shadow-xl hover:shadow-2xl transition-all overflow-hidden`}>
                  {/* Animated background glow */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/0 to-[var(--accent)]/10 opacity-0 group-hover:opacity-100 transition-opacity"
                    animate={{ 
                      backgroundPosition: ["0% 0%", "100% 100%"],
                    }}
                    transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                  />
                  
                  <div className="relative z-10">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: idx * 0.2 }}
                      className="text-5xl mb-4"
                    >
                      {category.emoji}
                    </motion.div>
                    <h3 className="text-lg font-bold mb-2">{category.title}</h3>
                    <p className="text-xs text-[var(--text-light)] leading-relaxed">{category.description}</p>
                    <motion.div
                      className="mt-4 text-[var(--accent)] font-bold text-sm group-hover:translate-x-2 transition-transform"
                      whileHover={{ x: 5 }}
                    >
                      Explore →
                    </motion.div>
                  </div>

                  {/* Shine effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TRENDING STORIES */}
      <section className="px-6 max-w-7xl mx-auto mt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-12"
          style={{ transform: "translateZ(0)" }}
        >
          <div>
            <h2 className="text-5xl md:text-6xl font-black mb-3">
              <span className="bg-gradient-to-r from-[var(--accent)] to-pink-500 bg-clip-text text-transparent">
                🔥 Trending
              </span>
              <br />
              <span className="text-[var(--text)]">Stories</span>
            </h2>
            <p className="text-[var(--text-light)]">Stories that are breaking hearts everywhere</p>
          </div>
          <Link
            href="/stories"
            className="px-6 py-3 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] font-semibold hover:bg-[var(--accent)]/20 transition-all border border-[var(--accent)]/20"
          >
            View All →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingStories.map((story, idx) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8, scale: 1.03 }}
              style={{ transform: "translateZ(0)" }}
            >
              <StoryCard story={story} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* TRENDING ADVICE */}
      <section className="px-6 max-w-7xl mx-auto mt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-12"
          style={{ transform: "translateZ(0)" }}
        >
          <div>
            <h2 className="text-5xl md:text-6xl font-black mb-3">
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                💡 Trending
              </span>
              <br />
              <span className="text-[var(--text)]">Advice</span>
            </h2>
            <p className="text-[var(--text-light)]">Expert guidance everyone's following</p>
          </div>
          <Link
            href="/advice"
            className="px-6 py-3 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] font-semibold hover:bg-[var(--accent)]/20 transition-all border border-[var(--accent)]/20"
          >
            View All →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingAdvice.map((advice, idx) => (
            <motion.div
              key={advice.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="relative rounded-2xl p-6 bg-gradient-to-br from-[var(--card)] to-[var(--bg2)] border-2 border-white/20 shadow-xl hover:shadow-2xl transition-all overflow-hidden"
              style={{ transform: "translateZ(0)" }}
            >
              <div className="absolute top-4 right-4 px-2 py-1 bg-green-500/20 text-green-500 text-xs font-bold rounded-full">
                ▲ {advice.upvotes - advice.downvotes}
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">{advice.category === "Heartbreak" ? "💔" : advice.category === "Mental Health" ? "🧠" : "💡"}</span>
                <span className="text-xs font-semibold text-[var(--accent)] uppercase">{advice.category}</span>
              </div>
              <Link href={`/advice/${advice.id}`}>
                <h3 className="text-xl font-bold mb-3 line-clamp-2 hover:text-[var(--accent)] transition-colors">
                  {advice.title}
                </h3>
                <p className="text-sm text-[var(--text-light)] line-clamp-3 mb-4">
                  {advice.excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-green-500">▲ {advice.upvotes - advice.downvotes}</span>
                  <span className="text-[var(--text-light)]">❤️ {advice.likes}</span>
                  <span className="text-[var(--text-light)]">💬 {advice.comments}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TRENDING CONFESSIONS */}
      <section className="px-6 max-w-7xl mx-auto mt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-12"
          style={{ transform: "translateZ(0)" }}
        >
          <div>
            <h2 className="text-5xl md:text-6xl font-black mb-3">
              <span className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
                💭 Trending
              </span>
              <br />
              <span className="text-[var(--text)]">Confessions</span>
            </h2>
            <p className="text-[var(--text-light)]">The juiciest confessions everyone's talking about</p>
          </div>
          <Link
            href="/confessions"
            className="px-6 py-3 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] font-semibold hover:bg-[var(--accent)]/20 transition-all border border-[var(--accent)]/20"
          >
            View All →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingConfessions.map((confession, idx) => {
            const totalReactions = Object.values(confession.reactions).reduce((sum, val) => sum + val, 0);
            return (
              <motion.div
                key={confession.id}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="relative rounded-2xl p-6 bg-gradient-to-br from-[var(--card)] to-[var(--bg2)] border-2 border-white/20 shadow-xl hover:shadow-2xl transition-all overflow-hidden"
                style={{ transform: "translateZ(0)" }}
              >
                {confession.priority === "high" && (
                  <div className="absolute top-4 right-4 px-2 py-1 bg-red-500/20 text-red-500 text-xs font-bold rounded-full animate-pulse">
                    🔥 HOT
                  </div>
                )}
                <div className="flex items-start gap-3 mb-4">
                  <span className="text-2xl">{confession.mood === "Bittersweet" ? "🌫️" : confession.mood === "Heartbreak" ? "💔" : "💭"}</span>
                  <div className="flex-1">
                    <span className="text-xs font-semibold text-[var(--accent)] uppercase">{confession.mood}</span>
                    <p className="text-[var(--text)] mt-2 line-clamp-3 leading-relaxed">{confession.text}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-[var(--text-light)]">❤️ {confession.reactions.heart}</span>
                    <span className="text-[var(--text-light)]">💯 {confession.reactions.relate}</span>
                    <span className="text-[var(--text-light)]">🤗 {confession.reactions.support}</span>
                  </div>
                  <span className="text-xs text-[var(--text-light)]">{confession.timestamp}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-6 max-w-7xl mx-auto mt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-12 md:p-16 bg-gradient-to-br from-[var(--accent)]/20 via-pink-500/20 to-red-500/20 border-2 border-[var(--accent)]/30 shadow-2xl text-center overflow-hidden"
          style={{ transform: "translateZ(0)" }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-20 -right-20 w-40 h-40 bg-[var(--accent)]/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-20 -left-20 w-40 h-40 bg-pink-500/10 rounded-full blur-3xl"
          />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-[var(--accent)] via-pink-500 to-red-500 bg-clip-text text-transparent">
                Stay in the Loop
              </span>
            </h2>
            <p className="text-xl text-[var(--text-light)] mb-10 max-w-2xl mx-auto">
              Never miss what's trending. Get notified when new viral content drops.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-10 py-4 rounded-full bg-gradient-to-r from-[var(--accent)] to-pink-500 text-white font-bold text-lg shadow-2xl hover:shadow-[var(--accent)]/50 transition-all hover:scale-105">
                Get Notifications 🔔
              </button>
              <Link
                href="/confessions"
                className="px-10 py-4 rounded-full border-2 border-[var(--accent)] text-[var(--accent)] font-bold text-lg hover:bg-[var(--accent)]/10 transition-all hover:scale-105"
              >
                Share Your Story
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

