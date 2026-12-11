import React from "react";
import { notFound } from "next/navigation";
import { connectToDatabase } from "@/lib/mongodb";
import { Blog } from "@/models/Blog";
import { INITIAL_BLOG_POSTS } from "@/lib/blogs-data";
import BlogArticleClient from "./BlogArticleClient";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getBlogData(slug: string) {
  try {
    let rawBlog: Record<string, unknown> | null = null;
    let rawRelated: Record<string, unknown>[] = [];

    try {
      await connectToDatabase();
      rawBlog = (await Blog.findOne({
        slug,
        $or: [{ published: true }, { status: "PUBLISHED" }, { status: { $exists: false } }],
      }).lean()) as Record<string, unknown> | null;
    } catch (dbErr) {
      console.warn("DB connection warning in getBlogData:", dbErr);
    }

    if (!rawBlog) {
      rawBlog =
        (INITIAL_BLOG_POSTS.find((p) => p.slug === slug) as unknown as Record<string, unknown>) ||
        null;
    }

    if (!rawBlog) return null;

    const rawContent = typeof rawBlog.content === "string" ? rawBlog.content : "";
    const plainContent = rawContent.replace(/<[^>]+>/g, " ").replace(/[\r\n]+/g, " ").trim();
    const excerpt =
      (typeof rawBlog.excerpt === "string" && rawBlog.excerpt) ||
      (plainContent.length > 170 ? plainContent.slice(0, 170) + "..." : plainContent);
    const wordCount = plainContent ? plainContent.split(/\s+/).length : 0;
    const readTime =
      (typeof rawBlog.readTime === "string" && rawBlog.readTime) ||
      `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
    const coverImage =
      (typeof rawBlog.coverImage === "string" && rawBlog.coverImage) ||
      (typeof rawBlog.image === "string" && rawBlog.image) ||
      "/img/home.webp";

    const blog = {
      ...rawBlog,
      _id: rawBlog._id ? String(rawBlog._id) : slug,
      slug: String(rawBlog.slug || slug),
      category: String(rawBlog.category || ""),
      coverImage,
      excerpt,
      readTime,
      publishedAt: String(rawBlog.publishedAt || rawBlog.createdAt || new Date().toISOString()),
      author: {
        name: "Mediyaz ART Bank",
        role: "",
        avatar: "/img/logo.webp",
      },
    };

    try {
      rawRelated = (await Blog.find({
        category: blog.category,
        slug: { $ne: blog.slug },
        $or: [{ published: true }, { status: "PUBLISHED" }, { status: { $exists: false } }],
      })
        .limit(3)
        .lean()) as Record<string, unknown>[];
    } catch {
      rawRelated = [];
    }

    if (!rawRelated || rawRelated.length === 0) {
      rawRelated = INITIAL_BLOG_POSTS.filter(
        (p) => p.category === blog.category && p.slug !== blog.slug
      ).slice(0, 3) as unknown as Record<string, unknown>[];
    }

    const related = rawRelated.map((r) => {
      const rContent = typeof r.content === "string" ? r.content : "";
      return {
        title: String(r.title || ""),
        slug: String(r.slug || ""),
        category: String(r.category || ""),
        coverImage:
          (typeof r.coverImage === "string" && r.coverImage) ||
          (typeof r.image === "string" && r.image) ||
          "/img/home.webp",
        excerpt:
          (typeof r.excerpt === "string" && r.excerpt) ||
          (rContent ? rContent.replace(/<[^>]+>/g, " ").slice(0, 150) + "..." : ""),
        readTime: (typeof r.readTime === "string" && r.readTime) || "5 min read",
        publishedAt: String(r.publishedAt || r.createdAt || new Date().toISOString()),
      };
    });

    return {
      blog: JSON.parse(JSON.stringify(blog)),
      related: JSON.parse(JSON.stringify(related)),
    };
  } catch (error) {
    console.error("Error retrieving blog from DB:", error);
    return null;
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getBlogData(slug);
  if (!data || !data.blog) {
    return {
      title: "Article Not Found | Mediyaz ART Bank Blog",
    };
  }
  return {
    title: `${data.blog.title} | Mediyaz ART Bank`,
    description: data.blog.excerpt,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const data = await getBlogData(slug);

  if (!data || !data.blog) {
    notFound();
  }

  const { blog, related } = data;

  return <BlogArticleClient blog={blog} related={related} />;
}
