"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Clock, ArrowRight, ChevronDown } from "lucide-react";
import { blogPosts, blogCategories, type BlogPost } from "@/lib/blog";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-clinic-100/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow">
      {/* Image header with gradient fallback tint */}
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${post.gradient[0]}, ${post.gradient[1]})`,
          }}
          aria-hidden
        />
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-clinic-950/40 to-transparent" />
        <span className="absolute right-4 top-4 text-3xl opacity-90 drop-shadow">
          {post.emoji}
        </span>
        <span className="absolute bottom-4 left-4">
          <Badge tone="neutral" className="bg-white/85 backdrop-blur">
            {post.category}
          </Badge>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold leading-snug text-ink group-hover:text-clinic-700">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-soft">
          {post.excerpt}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-clinic-50 pt-4 text-xs text-ink-muted">
          <span className="font-medium text-ink-soft">{post.author}</span>
          <span className="flex items-center gap-3">
            <span className="tabular">{post.date}</span>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {post.readTime}
            </span>
          </span>
        </div>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-clinic-700 transition-colors hover:text-clinic-900"
        >
          Read article
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}

export function BlogList() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 3;

  const filtered = useMemo(() => {
    return blogPosts.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  useEffect(() => {
    setPage(1);
  }, [category, query]);

  const itemsToShow = useMemo(() => {
    return filtered.slice(0, page * PAGE_SIZE);
  }, [filtered, page]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {blogCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                category === c
                  ? "bg-clinic-600 text-white shadow-soft"
                  : "bg-white text-ink-soft ring-1 ring-clinic-200 hover:bg-clinic-50"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="relative sm:w-72">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
            aria-hidden
          />
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            className="h-11 w-full rounded-full border border-clinic-200 bg-white pl-10 pr-4 text-sm text-ink shadow-sm outline-none transition-colors placeholder:text-ink-muted focus:border-clinic-400 focus:ring-2 focus:ring-clinic-200"
          />
        </div>
      </div>

      {/* Results */}
      <p className="mt-6 text-sm text-ink-muted">
        Showing {itemsToShow.length} of {filtered.length} article{filtered.length === 1 ? "" : "s"}
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {itemsToShow.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

      {filtered.length > itemsToShow.length && (
        <div className="mt-12 flex justify-center">
          <Button onClick={() => setPage((p) => p + 1)} variant="outline">
            Load More Articles
            <ChevronDown
              size={16}
              className="shrink-0 transition-transform group-hover:translate-y-0.5"
            />
          </Button>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-clinic-200 bg-white/50 p-12 text-center">
          <p className="font-semibold text-ink">No articles found</p>
          <p className="mt-1 text-sm text-ink-soft">
            Try a different search or category.
          </p>
        </div>
      ) : null}
    </div>
  );
}
