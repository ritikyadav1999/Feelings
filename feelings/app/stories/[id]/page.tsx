"use client";

import { motion } from "framer-motion";
import { STORIES } from "@/data/stories";
import Link from "next/link";
import Footer from "@/components/Footer";
import { useState } from "react";
import { useParams } from "next/navigation";

export default function StoryDetailPage() {
  const params = useParams();
  const storyId = params?.id as string;
  const story = STORIES.find(s => s.id === storyId);
  const [liked, setLiked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");

  if (!story) {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Story Not Found</h1>
          <p className="text-[var(--text-light)] mb-6">The story you're looking for doesn't exist.</p>
          <Link
            href="/stories"
            className="px-6 py-3 rounded-full bg-[var(--accent)] text-white font-medium hover:opacity-90 transition-opacity"
          >
            Back to Stories
          </Link>
        </div>
      </div>
    );
  }

  const fullContent = story.content || story.excerpt;
  const author = story.author || {
    name: "Anonymous Writer",
    username: "@anonymous",
    bio: "A storyteller sharing their heart",
    followers: 0,
  };

  const reactions = story.reactions || {
    heart: 0,
    love: story.likes || 0,
    wow: 0,
    support: 0,
  };

  const totalReactions = Object.values(reactions).reduce((sum, val) => sum + val, 0);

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
              href="/stories"
              className="text-sm text-[var(--text-light)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-2"
            >
              ← Back to Stories
            </Link>
          </motion.div>

          {/* Category & Read Time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex items-center gap-4 mb-6 flex-wrap"
          >
            <span className="px-4 py-1.5 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] text-sm font-semibold">
              {story.category}
            </span>
            <span className="text-sm text-[var(--text-light)]">{story.readTime} read</span>
            <span className="text-sm text-[var(--text-light)]">•</span>
            <span className="text-sm text-[var(--text-light)]">{formatDate(story.publishedDate)}</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold leading-tight mb-6"
          >
            {story.title}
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
            className="flex items-center gap-6 text-sm text-[var(--text-light)] mb-8 pb-8 border-b border-white/10"
          >
            <div className="flex items-center gap-2">
              <span>❤️</span>
              <span>{totalReactions} reactions</span>
            </div>
            <div className="flex items-center gap-2">
              <span>💬</span>
              <span>{story.comments || 0} comments</span>
            </div>
            <div className="flex items-center gap-2">
              <span>📤</span>
              <span>{story.shares || 0} shares</span>
            </div>
            <div className="flex items-center gap-2">
              <span>👥</span>
              <span>{author.followers?.toLocaleString() || 0} followers</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STORY CONTENT */}
      <section className="px-6 max-w-3xl mx-auto mb-16">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="prose prose-lg max-w-none"
          style={{
            color: "var(--text)",
          }}
        >
          <div
            className="text-lg leading-relaxed whitespace-pre-line"
            style={{
              fontFamily: "var(--font-sans)",
              lineHeight: "1.8",
              color: "var(--text)",
            }}
          >
            {fullContent}
          </div>
        </motion.article>
      </section>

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
          {/* Reactions */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4">React to this story</h3>
            <div className="flex flex-wrap gap-4">
              {[
                { emoji: "❤️", label: "Heart", count: reactions.heart, key: "heart" },
                { emoji: "💕", label: "Love", count: reactions.love, key: "love" },
                { emoji: "😮", label: "Wow", count: reactions.wow, key: "wow" },
                { emoji: "🤗", label: "Support", count: reactions.support, key: "support" },
              ].map((reaction) => (
                <button
                  key={reaction.key}
                  className="flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--bg)] border border-white/20 hover:bg-[var(--accent)]/10 hover:border-[var(--accent)]/30 transition-all group"
                >
                  <span className="text-xl group-hover:scale-125 transition-transform">{reaction.emoji}</span>
                  <span className="font-medium">{reaction.label}</span>
                  <span className="text-sm text-[var(--text-light)]">({reaction.count})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Like & Share */}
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
              <span className="text-sm">({story.likes})</span>
            </button>

            <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--bg)] border border-white/20 hover:bg-[var(--accent)]/10 font-medium transition-all">
              <span>📤</span>
              <span>Share</span>
            </button>

            <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--bg)] border border-white/20 hover:bg-[var(--accent)]/10 font-medium transition-all">
              <span>🔖</span>
              <span>Save</span>
            </button>
          </div>

          {/* Comments Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">
                Comments ({story.comments || 0})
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
                    { author: "Sarah M.", text: "This story touched my heart. Thank you for sharing.", time: "2 hours ago" },
                    { author: "Alex K.", text: "I can relate to this so much. Beautiful writing!", time: "5 hours ago" },
                    { author: "Emma L.", text: "This made me cry. So beautifully written.", time: "1 day ago" },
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
                        <p className="text-[var(--text-light)]">{comment.text}</p>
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

      {/* RELATED STORIES */}
      <section className="px-6 max-w-4xl mx-auto mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold mb-8"
          style={{ transform: "translateZ(0)" }}
        >
          More Stories
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STORIES.filter(s => s.id !== story.id).slice(0, 2).map((relatedStory, idx) => (
            <motion.div
              key={relatedStory.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="rounded-2xl p-6 bg-gradient-to-br from-[var(--card)] to-[var(--bg2)] border border-white/20 shadow-lg hover:shadow-xl transition-all will-change-transform"
              style={{ transform: "translateZ(0)" }}
            >
              <Link href={`/stories/${relatedStory.id}`}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] text-xs font-semibold">
                    {relatedStory.category}
                  </span>
                  <span className="text-xs text-[var(--text-light)]">{relatedStory.readTime}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{relatedStory.title}</h3>
                <p className="text-sm text-[var(--text-light)] line-clamp-2 mb-4">{relatedStory.excerpt}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--text-light)]">❤️ {relatedStory.likes}</span>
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

