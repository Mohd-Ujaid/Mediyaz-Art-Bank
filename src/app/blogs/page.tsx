"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import {
  Search,
  Clock,
  Calendar,
  ArrowRight,
  AlertCircle,
  RefreshCw,
  X,
  SearchX,
} from "lucide-react";
import { INITIAL_BLOG_POSTS } from "@/lib/blogs-data";
import {
  EditorialHero,
  MobileStickyCta,
  EASE_OUT_EXPO,
} from "@/components/editorial/EditorialPrimitives";

interface BlogPost {
  _id?: string;
  title: string;
  slug: string;
  category: string;
  readTime: string;
  excerpt: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  publishedAt: string;
  coverImage?: string;
  tags?: string[];
}

const categories = [
  "All",
  "Clinical Procedures",
  "Embryo & Cryopreservation",
  "Egg Donation Guide",
  "Legal & Regulatory",
  "Donor Care & Health",
  "Clinical Quality & Screening",
];

export default function BlogsPage() {
  // Pre-seed articles directly from INITIAL_BLOG_POSTS for instant, zero-delay initial render
  const [blogs, setBlogs] = useState<BlogPost[]>(() =>
    INITIAL_BLOG_POSTS.map((b) => ({
      title: b.title,
      slug: b.slug,
      category: b.category,
      readTime: b.readTime,
      excerpt: b.excerpt,
      author: {
        name: "Mediyaz ART Bank",
        role: "",
        avatar: "/img/logo.webp",
      },
      publishedAt: b.publishedAt,
      coverImage: b.coverImage,
      tags: b.tags,
    }))
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Stale-while-revalidate pattern: fetch latest from DB silently in background
  useEffect(() => {
    let active = true;
    const syncBlogs = async () => {
      try {
        const res = await fetch("/api/blogs", { cache: "no-store" });
        const data = await res.json();
        if (
          active &&
          data.success &&
          Array.isArray(data.blogs) &&
          data.blogs.length > 0
        ) {
          setBlogs(data.blogs);
        }
      } catch (err: unknown) {
        console.warn("Background blog sync warning:", err);
      }
    };
    void syncBlogs();
    return () => {
      active = false;
    };
  }, []);

  const handleRetryFetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/blogs", { cache: "no-store" });
      const data = await res.json();
      if (data.success && Array.isArray(data.blogs) && data.blogs.length > 0) {
        setBlogs(data.blogs);
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to connect to articles database.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const filteredPosts = blogs.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      (post.tags && post.tags.some((t) => t.toLowerCase().includes(q)));
    return matchesCategory && matchesSearch;
  });

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const showSpotlight = selectedCategory === "All" && !searchQuery && filteredPosts.length > 0;
  const gridPosts = showSpotlight ? filteredPosts.slice(1) : filteredPosts;

  return (
    <MotionConfig reducedMotion="user">
      <div className="font-body w-full bg-white text-[#162d34] pb-24 lg:pb-0">
        {/* ================= HERO ================= */}
        <EditorialHero
          title="Clinical Blog & Insights"
          subtitle="Expert articles on Assisted Reproductive Technology (ART) regulations, gamete cryopreservation protocols, donor health safeguards, and genetic screening in India."
          badgeText="Clinical Publications & Regulatory Insights"
          imageSrc="/img/home.webp"
          imageAlt="Mediyaz ART Bank Blog"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Clinical Blog" },
          ]}
        />

        {/* ================= CONTENT ================= */}
        <section className="mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
          {/* Search and Category Filter Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#1d3840]/12">
            {/* Category Filters */}
            <div
              role="group"
              aria-label="Filter articles by category"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 -mx-1 px-1"
            >
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCategory(cat)}
                    className={`focus-ring relative min-h-[44px] shrink-0 rounded-xl px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? "text-white"
                        : "bg-[#edf5f2] text-[#162d34] hover:bg-[#dcebe5]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="blog-category-pill"
                        transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                        className="absolute inset-0 rounded-xl bg-[#1d3840]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">{cat}</span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80 shrink-0">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#536c72]">
                <Search className="w-4 h-4" aria-hidden="true" />
              </div>
              <input
                type="text"
                aria-label="Search clinical articles"
                placeholder="Search topic, keyword, or treatment…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="focus-ring min-h-[44px] w-full rounded-xl border border-[#1d3840]/18 bg-[#faf7f0]/40 pl-10 pr-10 py-2.5 text-sm text-[#162d34] placeholder:text-[#536c72] transition-colors focus:bg-white focus:border-[#285b63]"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                  className="focus-ring absolute inset-y-0 right-0 w-10 flex items-center justify-center text-[#536c72] hover:text-[#162d34] cursor-pointer rounded-r-xl"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Results Count Strip */}
          {!loading && !error && (
            <div className="mt-4 flex items-center justify-between gap-2 text-xs sm:text-sm text-[#536c72]">
              <span>
                Showing{" "}
                <strong className="font-semibold text-[#162d34] tabular-nums">
                  {filteredPosts.length}
                </strong>{" "}
                of <span className="tabular-nums">{blogs.length}</span> clinical publications
              </span>
              {(selectedCategory !== "All" || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="focus-ring text-xs font-semibold text-[#c53b2c] hover:text-[#a82f22] underline underline-offset-4 cursor-pointer rounded-sm"
                >
                  Reset Filters
                </button>
              )}
            </div>
          )}

          {/* Skeleton Loading State */}
          {loading && <BlogSkeleton />}

          {/* Error State */}
          {!loading && error && (
            <div className="py-16 text-center max-w-md mx-auto">
              <div className="w-12 h-12 rounded-xl bg-[#c53b2c]/10 text-[#c53b2c] flex items-center justify-center mx-auto mb-3">
                <AlertCircle className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="font-editorial text-xl font-semibold text-[#162d34]">
                Failed to load articles
              </h2>
              <p className="text-sm text-[#536c72] mt-1">{error}</p>
              <button
                type="button"
                onClick={handleRetryFetch}
                className="focus-ring mt-5 min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1d3840] hover:bg-[#162d34] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>Try Again</span>
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && filteredPosts.length === 0 && (
            <div className="mt-8 rounded-2xl border border-[#1d3840]/12 bg-[#faf7f0]/50 px-6 py-16 text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#edf5f2] text-[#285b63] flex items-center justify-center mx-auto mb-4">
                <SearchX className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="font-editorial text-2xl font-semibold text-[#162d34]">
                No articles found matching &ldquo;{searchQuery || selectedCategory}&rdquo;
              </h2>
              <p className="text-sm text-[#41595f] mt-2 max-w-[44ch] mx-auto">
                Try refining your search terms or selecting a different clinical category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="focus-ring mt-6 min-h-[44px] rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] px-6 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Article Cards Grid & Featured Spotlight */}
          {!loading && !error && filteredPosts.length > 0 && (
            <div className="mt-7 space-y-10">
              {/* Featured Article Spotlight */}
              {showSpotlight && (
                <article className="relative rounded-2xl overflow-hidden bg-[#162d34] text-[#f8f6f1] p-6 sm:p-9 lg:p-11">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-[#e3c582] px-3 py-1 text-xs font-semibold text-[#162d34]">
                          Featured Publication
                        </span>
                        <span className="rounded-lg bg-white/12 px-3 py-1 text-xs font-medium text-[#f8f6f1]">
                          {filteredPosts[0].category}
                        </span>
                        <span className="text-[#cbe0e3] text-xs inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{filteredPosts[0].readTime}</span>
                        </span>
                      </div>

                      <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold leading-[1.15] text-[#f8f6f1] text-balance">
                        <Link
                          href={`/blogs/${filteredPosts[0].slug}`}
                          className="rounded-sm hover:text-[#e3c582] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e3c582]"
                        >
                          {filteredPosts[0].title}
                        </Link>
                      </h2>

                      <p className="text-sm sm:text-[15.5px] text-[#cbe0e3] line-clamp-3 leading-relaxed max-w-[60ch]">
                        {filteredPosts[0].excerpt}
                      </p>

                      <div className="pt-2 flex items-center gap-4 flex-wrap">
                        <Link
                          href={`/blogs/${filteredPosts[0].slug}`}
                          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#e3c582] hover:bg-[#d6b66f] text-[#162d34] text-sm font-semibold py-2.5 px-6 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          <span>Read Full Guide</span>
                          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </Link>
                        <span className="text-xs text-[#9ab5ba]">
                          Updated {formatDate(filteredPosts[0].publishedAt)}
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <Link
                        href={`/blogs/${filteredPosts[0].slug}`}
                        className="block relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#1d3840] group"
                      >
                        <Image
                          src={filteredPosts[0].coverImage || "/img/home.webp"}
                          alt={filteredPosts[0].title}
                          fill
                          priority
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 1024px) 100vw, 480px"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* Grid of articles */}
              <div className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
                {gridPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blogs/${post.slug}`}
                    className="focus-ring group flex flex-col justify-between rounded-2xl border border-[#1d3840]/12 bg-white overflow-hidden transition-colors hover:border-[#285b63]/45"
                  >
                    <div>
                      {/* Article Thumbnail */}
                      <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#faf7f0]">
                        <Image
                          src={post.coverImage || "/img/home.webp"}
                          alt={post.title}
                          fill
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                        <div className="absolute top-3 left-3 z-10">
                          <span className="rounded-lg bg-white/95 px-3 py-1 font-semibold text-[11px] text-[#162d34]">
                            {post.category}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 sm:p-6">
                        <div className="flex items-center gap-2 text-xs text-[#536c72] mb-2.5 flex-wrap">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{post.readTime}</span>
                          </span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{formatDate(post.publishedAt)}</span>
                          </span>
                        </div>

                        <h3 className="font-editorial text-lg sm:text-xl font-semibold leading-snug text-[#162d34] transition-colors group-hover:text-[#c53b2c]">
                          {post.title}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#41595f] line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 sm:px-6 py-3.5 flex items-center justify-end text-xs sm:text-sm border-t border-[#1d3840]/10">
                      <span className="font-semibold text-[#c53b2c] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1.5">
                        <span>Read Article</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        <MobileStickyCta primaryLabel="For Intended Parents" primaryHref="/aspiring-parents" />
      </div>
    </MotionConfig>
  );
}

function BlogSkeleton() {
  return (
    <div className="mt-8 space-y-10 animate-pulse">
      <div className="relative rounded-2xl overflow-hidden bg-[#faf7f0] border border-[#1d3840]/10 p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-6 w-36 rounded-lg bg-[#1d3840]/10" />
              <div className="h-6 w-28 rounded-lg bg-[#1d3840]/10" />
            </div>
            <div className="h-9 w-4/5 rounded-xl bg-[#1d3840]/10" />
            <div className="h-4 w-full rounded bg-[#1d3840]/10" />
            <div className="pt-2 h-11 w-40 rounded-xl bg-[#1d3840]/10" />
          </div>
          <div className="lg:col-span-5 aspect-[16/10] rounded-xl bg-[#1d3840]/10" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="flex flex-col justify-between rounded-2xl border border-[#1d3840]/10 bg-white overflow-hidden"
          >
            <div>
              <div className="w-full aspect-[16/10] bg-[#faf7f0]" />
              <div className="p-6 space-y-3">
                <div className="h-4 w-28 rounded bg-[#1d3840]/10" />
                <div className="h-5 w-5/6 rounded bg-[#1d3840]/10" />
                <div className="h-3.5 w-full rounded bg-[#edf5f2]" />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-[#1d3840]/10 flex items-center justify-end">
              <div className="h-4 w-24 rounded bg-[#1d3840]/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
