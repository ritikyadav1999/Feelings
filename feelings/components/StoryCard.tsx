import Image from "next/image";
import Link from "next/link";
import { Story } from "@/data/stories";

export default function StoryCard({ story }: { story: Story }) {
  return (
    <article
      className="rounded-2xl shadow-sm hover:shadow-xl transition-shadow overflow-hidden h-full flex flex-col"
      style={{
        background: "var(--card)",
        color: "var(--text)",
      }}
    >
      <Link href={`/stories/${story.id}`} className="block h-full flex flex-col">

        {/* COVER IMAGE */}
        <div className="relative h-48 w-full flex-shrink-0">
          {story.cover ? (
            <Image
              src={story.cover}
              alt={story.title}
              fill
              className="object-cover"
              priority={false}
            />
          ) : (
            <div
              className="h-48 w-full"
              style={{ background: "var(--gradient-card)" }}
            />
          )}
        </div>

        <div className="p-5 flex-1 flex flex-col">

          {/* CATEGORY + READTIME */}
          <div className="flex items-center justify-between mb-3 flex-shrink-0">

            {/* CATEGORY BADGE */}
            <span
              className="text-xs px-2 py-1 rounded-full font-medium"
              style={{
                background: "var(--accent)",
                color: "white",
                opacity: 0.9,
              }}
            >
              {story.category}
            </span>

            {/* READ TIME */}
            <span className="text-xs" style={{ color: "var(--text-light)" }}>
              {story.readTime}
            </span>
          </div>

          {/* TITLE */}
          <h3
            className="font-serif text-lg mb-3 line-clamp-2 flex-shrink-0"
            style={{ color: "var(--accent)" }}
          >
            {story.title}
          </h3>

          {/* EXCERPT */}
          <p
            className="text-sm line-clamp-3 flex-1"
            style={{ color: "var(--text-light)" }}
          >
            {story.excerpt}
          </p>

          {/* FOOTER: Likes + Read */}
          <div className="mt-4 flex items-center justify-between text-sm flex-shrink-0 pt-3 border-t border-white/10">
            <div style={{ color: "var(--text-light)" }}>
              {story.likes} ♥
            </div>

            <div
              className="font-medium"
              style={{ color: "var(--accent)" }}
            >
              Read →
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
