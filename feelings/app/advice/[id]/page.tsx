"use client";

import { motion } from "framer-motion";
import { ADVICE } from "@/data/advice";
import Link from "next/link";
import Footer from "@/components/Footer";
import { useState } from "react";
import { useParams } from "next/navigation";

export default function AdviceDetailPage() {
  const params = useParams();
  const adviceId = params?.id as string;
  const advice = ADVICE.find(a => a.id === adviceId);
  const [liked, setLiked] = useState(false);
  const [upvoted, setUpvoted] = useState(false);
  const [downvoted, setDownvoted] = useState(false);
  const [saved, setSaved] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");

  if (!advice) {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Advice Not Found</h1>
          <p className="text-[var(--text-light)] mb-6">The advice you're looking for doesn't exist.</p>
          <Link
            href="/advice"
            className="px-6 py-3 rounded-full bg-[var(--accent)] text-white font-medium hover:opacity-90 transition-opacity"
          >
            Back to Advice
          </Link>
        </div>
      </div>
    );
  }

  const author = advice.author || {
    name: "Expert Advisor",
    username: "@expert",
    bio: "Sharing wisdom and guidance",
    followers: 0,
  };

  const helpfulScore = advice.upvotes - advice.downvotes;

  // Format date
  const formatDate = (dateString?: string) => {
    if (!dateString) return "Recently";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { 
      year: "numeric", 
      month: "long", 
      day: "numeric" 
    });
  };

  // Parse content with markdown-like formatting
  const parseContent = (content: string) => {
    const lines = content.split('\n');
    const elements: JSX.Element[] = [];
    let currentList: string[] = [];
    let listKey = 0;

    lines.forEach((line, idx) => {
      if (line.startsWith('## ')) {
        // Close any open list
        if (currentList.length > 0) {
          elements.push(
            <ul key={`list-${listKey++}`} className="list-disc ml-6 mb-4 space-y-2">
              {currentList.map((item, i) => (
                <li key={i} className="text-[var(--text-light)]">{item}</li>
              ))}
            </ul>
          );
          currentList = [];
        }
        elements.push(
          <h2 key={idx} className="text-2xl font-bold mt-8 mb-4 text-[var(--text)]">
            {line.replace('## ', '')}
          </h2>
        );
      } else if (line.startsWith('- ')) {
        currentList.push(line.replace('- ', ''));
      } else if (line.trim() === '') {
        // Close any open list
        if (currentList.length > 0) {
          elements.push(
            <ul key={`list-${listKey++}`} className="list-disc ml-6 mb-4 space-y-2">
              {currentList.map((item, i) => (
                <li key={i} className="text-[var(--text-light)]">{item}</li>
              ))}
            </ul>
          );
          currentList = [];
        }
        elements.push(<br key={idx} />);
      } else {
        // Close any open list
        if (currentList.length > 0) {
          elements.push(
            <ul key={`list-${listKey++}`} className="list-disc ml-6 mb-4 space-y-2">
              {currentList.map((item, i) => (
                <li key={i} className="text-[var(--text-light)]">{item}</li>
              ))}
            </ul>
          );
          currentList = [];
        }
        elements.push(
          <p key={idx} className="mb-4 text-[var(--text-light)] leading-relaxed">
            {line}
          </p>
        );
      }
    });

    // Close any remaining list
    if (currentList.length > 0) {
      elements.push(
        <ul key={`list-${listKey++}`} className="list-disc ml-6 mb-4 space-y-2">
          {currentList.map((item, i) => (
            <li key={i} className="text-[var(--text-light)]">{item}</li>
          ))}
        </ul>
      );
    }

    return elements;
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/20 to-transparent"
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            <Link
              href="/advice"
              className="text-sm text-[var(--text-light)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-2"
            >
              ← Back to Advice
            </Link>
          </motion.div>

          {/* Category & Date */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex items-center gap-4 mb-6 flex-wrap"
          >
            <span className="px-4 py-1.5 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] text-sm font-semibold">
              {advice.category}
            </span>
            <span className="text-sm text-[var(--text-light)]">{formatDate(advice.publishedDate)}</span>
            {advice.featured && (
              <span className="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-500 text-xs font-semibold">
                ⭐ Featured
              </span>
            )}
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold leading-tight mb-6"
          >
            {advice.title}
          </motion.h1>

          {/* Author Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--accent)]/30 to-[var(--accent)]/10 flex items-center justify-center text-xl font-bold">
              {author.name.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="font-semibold">{author.name}</div>
              <div className="text-sm text-[var(--text-light)]">{author.username}</div>
            </div>
            <button
              onClick={() => setSubscribed(!subscribed)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                subscribed
                  ? "bg-[var(--accent)] text-white"
                  : "bg-[var(--card)] border border-white/20 hover:bg-[var(--accent)]/10"
              }`}
            >
              {subscribed ? "✓ Subscribed" : "+ Subscribe"}
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center gap-6 text-sm text-[var(--text-light)] mb-8 pb-8 border-b border-white/10 flex-wrap"
          >
            <div className="flex items-center gap-2">
              <span className="text-green-500">▲</span>
              <span className="font-semibold">{helpfulScore} helpful</span>
            </div>
            <div className="flex items-center gap-2">
              <span>❤️</span>
              <span>{advice.likes} likes</span>
            </div>
            <div className="flex items-center gap-2">
              <span>💬</span>
              <span>{advice.comments} comments</span>
            </div>
            <div className="flex items-center gap-2">
              <span>📤</span>
              <span>{advice.shares} shares</span>
            </div>
            <div className="flex items-center gap-2">
              <span>👁️</span>
              <span>{advice.views} views</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ADVICE CONTENT */}
      <section className="px-6 max-w-3xl mx-auto mb-16">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="prose prose-lg max-w-none"
        >
          <div className="text-lg leading-relaxed" style={{ color: "var(--text)" }}>
            {parseContent(advice.content)}
          </div>
        </motion.article>
      </section>

      {/* TAGS */}
      {advice.tags && advice.tags.length > 0 && (
        <section className="px-6 max-w-4xl mx-auto mb-8">
          <div className="flex flex-wrap gap-2">
            {advice.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-[var(--card)] border border-white/20 text-sm text-[var(--text-light)]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* INTERACTIONS SECTION */}
      <section className="px-6 max-w-4xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-br from-[var(--card)] to-[var(--bg2)] rounded-3xl p-8 border border-white/20 shadow-xl"
          style={{ transform: "translateZ(0)" }}
        >
          {/* Upvote/Downvote */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4">Was this helpful?</h3>
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  setUpvoted(!upvoted);
                  if (downvoted) setDownvoted(false);
                }}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                  upvoted
                    ? "bg-green-500 text-white"
                    : "bg-[var(--bg)] border border-white/20 hover:bg-green-500/10"
                }`}
              >
                <span className="text-xl">▲</span>
                <span>Upvote</span>
                <span className="text-sm">({advice.upvotes})</span>
              </button>
              <button
                onClick={() => {
                  setDownvoted(!downvoted);
                  if (upvoted) setUpvoted(false);
                }}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                  downvoted
                    ? "bg-red-500 text-white"
                    : "bg-[var(--bg)] border border-white/20 hover:bg-red-500/10"
                }`}
              >
                <span className="text-xl">▼</span>
                <span>Downvote</span>
                <span className="text-sm">({advice.downvotes})</span>
              </button>
            </div>
          </div>

          {/* Like, Share, Save */}
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-white/10">
            <button
              onClick={() => setLiked(!liked)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                liked
                  ? "bg-[var(--accent)] text-white"
                  : "bg-[var(--bg)] border border-white/20 hover:bg-[var(--accent)]/10"
              }`}
            >
              <span>{liked ? "❤️" : "🤍"}</span>
              <span>{liked ? "Liked" : "Like"}</span>
              <span className="text-sm">({advice.likes})</span>
            </button>

            <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--bg)] border border-white/20 hover:bg-[var(--accent)]/10 font-medium transition-all">
              <span>📤</span>
              <span>Share</span>
            </button>

            <button
              onClick={() => setSaved(!saved)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                saved
                  ? "bg-[var(--accent)] text-white"
                  : "bg-[var(--bg)] border border-white/20 hover:bg-[var(--accent)]/10"
              }`}
            >
              <span>{saved ? "🔖" : "📑"}</span>
              <span>{saved ? "Saved" : "Save"}</span>
            </button>
          </div>

          {/* Comments Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">
                Comments ({advice.comments || 0})
              </h3>
              <button
                onClick={() => setShowComments(!showComments)}
                className="text-sm text-[var(--accent)] hover:underline"
              >
                {showComments ? "Hide" : "Show"} Comments
              </button>
            </div>

            {showComments && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="space-y-4"
              >
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent)]/30 to-[var(--accent)]/10 flex items-center justify-center text-sm font-bold flex-shrink-0">
                    Y
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Write a comment..."
                      className="w-full p-4 rounded-xl bg-[var(--bg)] border border-white/20 text-[var(--text)] placeholder:text-[var(--text-light)] resize-none focus:outline-none focus:ring-2 focus:ring-[var(--accent)] min-h-[100px]"
                    />
                    <div className="flex justify-end mt-2">
                      <button
                        onClick={() => {
                          // Handle comment submission
                          setComment("");
                        }}
                        disabled={!comment.trim()}
                        className="px-6 py-2 rounded-full bg-[var(--accent)] text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Post Comment
                      </button>
                    </div>
                  </div>
                </div>

                {/* Sample Comments */}
                <div className="space-y-4 mt-6">
                  {[
                    { author: "Sarah M.", text: "This advice really helped me. Thank you!", time: "2 hours ago", upvotes: 12 },
                    { author: "Alex K.", text: "I needed to hear this. So grateful for this guidance.", time: "5 hours ago", upvotes: 8 },
                    { author: "Emma L.", text: "This changed my perspective completely. Thank you for sharing.", time: "1 day ago", upvotes: 15 },
                  ].map((comment, idx) => (
                    <div key={idx} className="flex gap-3 p-4 rounded-xl bg-[var(--bg)] border border-white/10">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent)]/30 to-[var(--accent)]/10 flex items-center justify-center text-sm font-bold flex-shrink-0">
                        {comment.author.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{comment.author}</span>
                          <span className="text-xs text-[var(--text-light)]">{comment.time}</span>
                        </div>
                        <p className="text-[var(--text-light)] mb-2">{comment.text}</p>
                        <div className="flex items-center gap-4 text-xs">
                          <button className="flex items-center gap-1 text-[var(--text-light)] hover:text-green-500 transition-colors">
                            <span>▲</span>
                            <span>{comment.upvotes}</span>
                          </button>
                          <button className="text-[var(--text-light)] hover:text-[var(--accent)] transition-colors">
                            Reply
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </section>

      {/* AUTHOR PROFILE */}
      <section className="px-6 max-w-4xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-br from-[var(--card)] to-[var(--bg2)] rounded-3xl p-8 border border-white/20 shadow-xl"
          style={{ transform: "translateZ(0)" }}
        >
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--accent)]/30 to-[var(--accent)]/10 flex items-center justify-center text-2xl font-bold flex-shrink-0">
              {author.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2">{author.name}</h3>
              <p className="text-[var(--text-light)] mb-4">{author.username}</p>
              <p className="text-[var(--text-light)] mb-6 leading-relaxed">{author.bio}</p>
              <div className="flex items-center gap-4">
                <div className="text-sm">
                  <span className="font-semibold">{author.followers?.toLocaleString() || 0}</span>
                  <span className="text-[var(--text-light)] ml-1">followers</span>
                </div>
                <button
                  onClick={() => setSubscribed(!subscribed)}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${
                    subscribed
                      ? "bg-[var(--accent)] text-white"
                      : "bg-[var(--accent)]/10 text-[var(--accent)] hover:bg-[var(--accent)]/20"
                  }`}
                >
                  {subscribed ? "✓ Subscribed" : "+ Subscribe"}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* RELATED ADVICE */}
      <section className="px-6 max-w-4xl mx-auto mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold mb-8"
          style={{ transform: "translateZ(0)" }}
        >
          Related Advice
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ADVICE.filter(a => a.id !== advice.id && a.category === advice.category).slice(0, 2).map((relatedAdvice, idx) => (
            <motion.div
              key={relatedAdvice.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="rounded-2xl p-6 bg-gradient-to-br from-[var(--card)] to-[var(--bg2)] border border-white/20 shadow-lg hover:shadow-xl transition-all will-change-transform"
              style={{ transform: "translateZ(0)" }}
            >
              <Link href={`/advice/${relatedAdvice.id}`}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] text-xs font-semibold">
                    {relatedAdvice.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{relatedAdvice.title}</h3>
                <p className="text-sm text-[var(--text-light)] line-clamp-2 mb-4">{relatedAdvice.excerpt}</p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-green-500">▲ {relatedAdvice.upvotes - relatedAdvice.downvotes}</span>
                    <span className="text-[var(--text-light)]">❤️ {relatedAdvice.likes}</span>
                  </div>
                  <span className="text-[var(--accent)] font-medium">Read →</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

