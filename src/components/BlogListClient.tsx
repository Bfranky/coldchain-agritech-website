"use client";

import Link from "next/link";
import { useState } from "react";
import { BlogPost } from "@/lib/blog";

const CATEGORIES = [
  "All",
  "Post-Harvest",
  "Produce Care",
  "Cold Storage",
  "Health Cold Chain",
] as const;

export function BlogListClient({ posts }: { posts: BlogPost[] }) {
  const [selected, setSelected] = useState<string>("All");

  const filtered =
    selected === "All"
      ? posts
      : posts.filter((p) => p.category === selected);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`min-h-[44px] rounded-full border px-4 text-sm font-medium transition-colors ${
                active
                  ? "border-ink bg-leaf font-semibold text-ink"
                  : "border-ink/20 bg-warm text-ink hover:bg-mint"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {filtered.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-2xl border border-ink/15 bg-warm p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-muted">
                <span className="rounded-full bg-mint px-2.5 py-1 font-medium text-ink">
                  {post.category}
                </span>
                <span>
                  {post.publishedAt} · {post.readingTime}
                </span>
              </div>
              <h2 className="mt-3 font-serif text-2xl font-bold leading-snug text-ink">
                <Link href={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {post.excerpt}
              </p>
            </div>

            <Link
              href={`/blog/${post.slug}`}
              className="mt-5 inline-flex min-h-[44px] items-center text-sm font-semibold text-ink underline underline-offset-4"
            >
              Read article →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
