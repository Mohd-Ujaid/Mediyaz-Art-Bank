"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Clock,
  ShieldCheck,
  ArrowRight,
  Share2,
  Check,
  List,
  ChevronDown,
  ChevronRight,
  Info,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";
import { toast } from "sonner";
import {
  MobileStickyCta,
  EASE_OUT_EXPO,
} from "@/components/editorial/EditorialPrimitives";

interface BlogArticleClientProps {
  blog: {
    title: string;
    slug: string;
    category: string;
    readTime: string;
    excerpt: string;
    author?: {
      name: string;
      role: string;
      avatar?: string;
    };
    publishedAt: string;
    coverImage?: string;
    tags?: string[];
    content: string;
  };
  related?: Array<{
    title: string;
    slug: string;
    excerpt: string;
    category: string;
    readTime: string;
    publishedAt: string;
    coverImage?: string;
  }>;
}

export default function BlogArticleClient({ blog, related }: BlogArticleClientProps) {
  const [copied, setCopied] = useState(false);
  const [activeHeading, setActiveHeading] = useState<string>("");
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const headingElements = document.querySelectorAll("h2[id], h3[id]");
      let currentActive = "";
      headingElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160) {
          currentActive = el.id;
        }
      });
      if (currentActive) {
        setActiveHeading(currentActive);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Article link copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleShareWhatsApp = () => {
    if (typeof window !== "undefined") {
      const text = encodeURIComponent(
        `${blog.title} - Read on Mediyaz ART Bank: ${window.location.href}`
      );
      window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const extractHeadings = (content: string) => {
    if (!content) return [];
    const headings: Array<{ id: string; text: string; level: number }> = [];

    const isHtml = /<(h[1-6]|p|blockquote|ul|ol|div)[^>]*>/i.test(content);
    if (isHtml) {
      const regex = /<h([23])[^>]*>([\s\S]*?)<\/h\1>/gi;
      let match;
      while ((match = regex.exec(content)) !== null) {
        const level = parseInt(match[1], 10);
        const rawText = match[2].replace(/<[^>]+>/g, "").trim();
        const id = rawText
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
        if (rawText && id) {
          headings.push({ id, text: rawText, level });
        }
      }
      return headings;
    }

    const lines = content.split("\n");
    lines.forEach((line) => {
      if (line.startsWith("## ")) {
        const text = line.replace("## ", "").trim();
        const id = text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
        headings.push({ id, text, level: 2 });
      } else if (line.startsWith("### ")) {
        const text = line.replace("### ", "").trim();
        const id = text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
        headings.push({ id, text, level: 3 });
      }
    });

    return headings;
  };

  const decodeEntitiesForUrlCheck = (value: string): string =>
    value
      .replace(/&#x([0-9a-f]+);?/gi, (_m, hex: string) => {
        const code = parseInt(hex, 16);
        return Number.isFinite(code) ? String.fromCodePoint(code) : "";
      })
      .replace(/&#([0-9]+);?/g, (_m, dec: string) => {
        const code = parseInt(dec, 10);
        return Number.isFinite(code) ? String.fromCodePoint(code) : "";
      })
      .replace(/&colon;/gi, ":")
      .replace(/&tab;/gi, "")
      .replace(/&newline;/gi, "");

  const isSafeHrefUrl = (rawUrl: string): boolean => {
    const decoded = decodeEntitiesForUrlCheck(rawUrl)
      .replace(/[\u0000-\u0020]+/g, "")
      .toLowerCase();
    if (!decoded || decoded.startsWith("#")) return true;
    if (decoded.startsWith("/") && !decoded.startsWith("//")) return true;
    return (
      decoded.startsWith("https://") ||
      decoded.startsWith("http://") ||
      decoded.startsWith("mailto:")
    );
  };

  const sanitizeBlogHtml = (rawHtml: string): string => {
    if (!rawHtml) return "";
    let safe = rawHtml;
    const dangerousPaired = [
      "script",
      "iframe",
      "object",
      "embed",
      "style",
      "svg",
      "math",
      "form",
      "template",
      "noscript",
    ];
    const dangerousSingle = [
      ...dangerousPaired,
      "meta",
      "link",
      "base",
      "input",
      "button",
      "textarea",
      "select",
    ];

    let prev = "";
    let iter = 0;
    while (safe !== prev && iter < 10) {
      prev = safe;
      iter++;
      safe = safe.replace(/<!--[\s\S]*?-->/g, "");
      for (const tag of dangerousPaired) {
        safe = safe.replace(
          new RegExp(`<${tag}(?:[\\s/][^>]*)?>[\\s\\S]*?<\\/${tag}\\s*>`, "gi"),
          ""
        );
      }
      for (const tag of dangerousSingle) {
        safe = safe.replace(new RegExp(`<\\/?${tag}(?:[\\s/][^>]*)?>`, "gi"), "");
      }
      safe = safe.replace(/[\s/]+on[a-z0-9_-]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s/>]+)/gi, "");
      safe = safe.replace(/[\s/]+on[a-z0-9_-]+(?=[\s/>])/gi, "");
    }

    safe = safe.replace(
      /([\s/])(href|src|action|xlink:href|formaction)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s/>]+))/gi,
      (_m, sep: string, attr: string, dq?: string, sq?: string, uq?: string) => {
        const rawUrl = (dq ?? sq ?? uq ?? "").trim();
        if (!isSafeHrefUrl(rawUrl)) return `${sep}${attr}="#"`;
        return `${sep}${attr}="${rawUrl.replace(/"/g, "&quot;")}"`;
      }
    );
    safe = safe.replace(/[\s/]+srcdoc\s*=\s*(?:"[^"]*"|'[^']*'|[^\s/>]+)/gi, "");
    return safe;
  };

  const formatHtmlContent = (html: string) => {
    if (!html) return "";
    let processed = sanitizeBlogHtml(html);

    processed = processed.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (_match, attrs, text) => {
      const cleanText = text.replace(/<[^>]+>/g, "").trim();
      const id = cleanText
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      return `<div class="pt-9 mb-4 border-t border-[#1d3840]/12 first:border-t-0"><h2 id="${id}" class="scroll-mt-32 font-editorial text-2xl sm:text-3xl font-semibold text-[#162d34] tracking-[-0.02em] leading-[1.18]"${attrs}>${text}</h2></div>`;
    });

    processed = processed.replace(/<h3([^>]*)>([\s\S]*?)<\/h3>/gi, (_match, attrs, text) => {
      const cleanText = text.replace(/<[^>]+>/g, "").trim();
      const id = cleanText
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      return `<h3 id="${id}" class="scroll-mt-32 font-editorial text-xl sm:text-2xl font-semibold text-[#285b63] mt-7 mb-3 tracking-[-0.015em]"${attrs}>${text}</h3>`;
    });

    return processed;
  };

  const headings = extractHeadings(blog.content);

  const cleanMathSymbols = (text: string): string => {
    if (!text) return "";
    return text
      .replace(/\$\\ge\s*([0-9.]+)\\text\{\s*ng\/mL\}\$/g, "≥ $1 ng/mL")
      .replace(/\$\\ge\s*([0-9.]+)\$/g, "≥ $1")
      .replace(/\$\\le\s*([0-9.]+)\$/g, "≤ $1")
      .replace(/\$37(\.0)?\^\\circ\\text\{C\}\$/g, "37°C")
      .replace(/\$-196\^\\circ\\text\{C\}\$/g, "−196°C")
      .replace(/\$-78\.5\^\\circ\\text\{C\}\$/g, "−78.5°C")
      .replace(/\$-150\^\\circ\\text\{C\}\$/g, "−150°C")
      .replace(/\$20,000\^\\circ\\text\{C\}\$/g, "20,000°C")
      .replace(/\$E_2\$/g, "E₂ (Estradiol)")
      .replace(/\$([0-9.]+)\^\\circ\\text\{C\}\$/g, "$1°C");
  };

  const renderInlineMarkdown = (text: string): React.ReactNode => {
    if (!text) return "";
    const cleaned = cleanMathSymbols(text);
    const regex = /(\*\*[\s\S]+?\*\*|\*[^\s*][\s\S]*?[^\s*]\*|`[^`]+?`|\[[^\]]+?\]\([^)]+?\))/g;
    const parts = cleaned.split(regex);

    return parts.map((part, index) => {
      if (!part) return null;

      if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
        const inner = part.slice(2, -2);
        return (
          <strong key={index} className="font-semibold text-[#162d34]">
            {inner}
          </strong>
        );
      }

      if (part.startsWith("*") && part.endsWith("*") && part.length >= 2 && !part.startsWith("**")) {
        const inner = part.slice(1, -1);
        return (
          <em key={index} className="italic text-[#2c444a]">
            {inner}
          </em>
        );
      }

      if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
        const inner = part.slice(1, -1);
        return (
          <code
            key={index}
            className="bg-[#edf5f2] px-1.5 py-0.5 rounded text-xs text-[#1d3840] font-mono"
          >
            {inner}
          </code>
        );
      }

      const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
      if (linkMatch) {
        const [, linkText, rawUrl] = linkMatch;
        const trimmedUrl = rawUrl.trim();
        const isSafeUrl = /^(https?:\/\/|\/(?!\/)|mailto:)/i.test(trimmedUrl);
        if (!isSafeUrl) {
          return linkText;
        }
        return (
          <a
            key={index}
            href={trimmedUrl}
            target={trimmedUrl.startsWith("/") ? undefined : "_blank"}
            rel={trimmedUrl.startsWith("/") ? undefined : "noopener noreferrer"}
            className="text-[#1d3840] underline underline-offset-4 decoration-[#285b63]/40 font-semibold hover:text-[#c53b2c] hover:decoration-[#c53b2c] transition-colors"
          >
            {linkText}
          </a>
        );
      }

      return part;
    });
  };

  const renderRichContent = (content: string) => {
    const lines = content.split("\n");
    const elements: React.ReactNode[] = [];
    let currentParagraph: string[] = [];
    let currentListItems: React.ReactNode[] = [];
    let isOrderedList = false;
    let keyIdx = 0;

    const flushList = () => {
      if (currentListItems.length > 0) {
        if (isOrderedList) {
          elements.push(
            <ol
              key={`ol-${keyIdx++}`}
              className="list-decimal pl-6 mb-6 space-y-2.5 text-[#41595f] text-[15.5px] sm:text-[17px] leading-relaxed max-w-[66ch]"
            >
              {currentListItems}
            </ol>
          );
        } else {
          elements.push(
            <ul
              key={`ul-${keyIdx++}`}
              className="list-disc pl-6 mb-6 space-y-2.5 text-[#41595f] text-[15.5px] sm:text-[17px] leading-relaxed max-w-[66ch]"
            >
              {currentListItems}
            </ul>
          );
        }
        currentListItems = [];
        isOrderedList = false;
      }
    };

    const flushParagraph = () => {
      flushList();
      if (currentParagraph.length > 0) {
        const text = currentParagraph.join(" ").trim();
        if (text) {
          elements.push(
            <p
              key={`p-${keyIdx++}`}
              className="text-[15.5px] sm:text-[17px] leading-[1.75] text-[#41595f] mb-6 max-w-[66ch]"
            >
              {renderInlineMarkdown(text)}
            </p>
          );
        }
        currentParagraph = [];
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      if (!line) {
        flushParagraph();
        continue;
      }

      if (line.startsWith("## ")) {
        flushParagraph();
        const text = line.replace("## ", "").trim();
        const id = text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
        elements.push(
          <div
            key={`h2-wrap-${keyIdx++}`}
            className="pt-9 mb-4 border-t border-[#1d3840]/12 first:border-t-0 first:pt-2"
          >
            <h2
              id={id}
              className="scroll-mt-32 font-editorial text-2xl sm:text-3xl font-semibold text-[#162d34] tracking-[-0.02em] leading-[1.18]"
            >
              {renderInlineMarkdown(text)}
            </h2>
          </div>
        );
      } else if (line.startsWith("### ")) {
        flushParagraph();
        const text = line.replace("### ", "").trim();
        const id = text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
        elements.push(
          <h3
            key={`h3-${keyIdx++}`}
            id={id}
            className="scroll-mt-32 font-editorial text-xl sm:text-2xl font-semibold text-[#285b63] mt-7 mb-3 tracking-[-0.015em]"
          >
            {renderInlineMarkdown(text)}
          </h3>
        );
      } else if (line.startsWith("> [!NOTE]")) {
        flushParagraph();
        let alertBody = "";
        i++;
        while (i < lines.length && lines[i].trim().startsWith(">")) {
          alertBody += " " + lines[i].replace(/^>\s*/, "").trim();
          i++;
        }
        elements.push(
          <div
            key={`note-${keyIdx++}`}
            className="my-6 p-5 rounded-xl bg-[#edf5f2] border border-[#285b63]/18 flex items-start gap-3.5 max-w-[66ch]"
          >
            <Info className="w-5 h-5 text-[#285b63] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-sm text-[#2c444a] leading-relaxed">
              <strong className="block font-semibold text-[#162d34] mb-0.5">Clinical Note</strong>
              {renderInlineMarkdown(alertBody.trim())}
            </div>
          </div>
        );
      } else if (line.startsWith("> [!IMPORTANT]") || line.startsWith("> [!WARNING]")) {
        flushParagraph();
        let alertBody = "";
        i++;
        while (i < lines.length && lines[i].trim().startsWith(">")) {
          alertBody += " " + lines[i].replace(/^>\s*/, "").trim();
          i++;
        }
        elements.push(
          <div
            key={`important-${keyIdx++}`}
            className="my-6 p-5 rounded-xl bg-amber-50 border border-amber-200/80 flex items-start gap-3.5 max-w-[66ch]"
          >
            <AlertTriangle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-sm text-amber-950 leading-relaxed">
              <strong className="block font-semibold text-amber-950 mb-0.5">
                Statutory Requirement (ART Act 2021)
              </strong>
              {renderInlineMarkdown(alertBody.trim())}
            </div>
          </div>
        );
      } else if (line.startsWith("> [!TIP]")) {
        flushParagraph();
        let alertBody = "";
        i++;
        while (i < lines.length && lines[i].trim().startsWith(">")) {
          alertBody += " " + lines[i].replace(/^>\s*/, "").trim();
          i++;
        }
        elements.push(
          <div
            key={`tip-${keyIdx++}`}
            className="my-6 p-5 rounded-xl bg-[#faf7f0] border border-[#1d3840]/12 flex items-start gap-3.5 max-w-[66ch]"
          >
            <Lightbulb className="w-5 h-5 text-[#285b63] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-sm text-[#2c444a] leading-relaxed">
              <strong className="block font-semibold text-[#162d34] mb-0.5">
                Specialist Recommendation
              </strong>
              {renderInlineMarkdown(alertBody.trim())}
            </div>
          </div>
        );
      } else if (line.startsWith("> ")) {
        flushParagraph();
        elements.push(
          <blockquote
            key={`bq-${keyIdx++}`}
            className="p-5 my-6 bg-[#faf7f0] border border-[#1d3840]/10 rounded-xl italic text-sm sm:text-base text-[#162d34] leading-relaxed max-w-[66ch]"
          >
            {renderInlineMarkdown(line.replace(/^>\s+/, ""))}
          </blockquote>
        );
      } else if (line.startsWith("- ") || line.startsWith("* ")) {
        if (currentParagraph.length > 0) flushParagraph();
        if (isOrderedList && currentListItems.length > 0) flushList();
        isOrderedList = false;
        currentListItems.push(
          <li key={`li-${keyIdx++}`} className="leading-relaxed">
            {renderInlineMarkdown(line.replace(/^[-*]\s+/, ""))}
          </li>
        );
      } else if (/^\d+\.\s+/.test(line)) {
        if (currentParagraph.length > 0) flushParagraph();
        if (!isOrderedList && currentListItems.length > 0) flushList();
        isOrderedList = true;
        currentListItems.push(
          <li key={`num-li-${keyIdx++}`} className="leading-relaxed">
            {renderInlineMarkdown(line.replace(/^\d+\.\s+/, ""))}
          </li>
        );
      } else if (line === "---") {
        flushParagraph();
        elements.push(<hr key={`hr-${keyIdx++}`} className="my-8 border-t border-[#1d3840]/12" />);
      } else {
        flushList();
        currentParagraph.push(line);
      }
    }
    flushParagraph();

    return elements;
  };

  const isHtmlContent = /<(h[1-6]|p|blockquote|ul|ol|div)[^>]*>/i.test(blog.content);

  return (
    <MotionConfig reducedMotion="user">
      <div className="font-body min-h-screen bg-[#faf7f0]/45 text-[#162d34] pb-24 lg:pb-16">
        <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12 pt-6 sm:pt-8">
          {/* Breadcrumbs & Share Bar */}
          <div className="flex items-center justify-between py-3.5 mb-6 border-b border-[#1d3840]/12 text-xs flex-wrap gap-3">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#536c72]">
                <li>
                  <Link
                    href="/"
                    className="focus-ring hover:text-[#162d34] transition-colors rounded-sm"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="w-3.5 h-3.5" />
                </li>
                <li>
                  <Link
                    href="/blogs"
                    className="focus-ring hover:text-[#162d34] transition-colors rounded-sm"
                  >
                    Clinical Blog
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="w-3.5 h-3.5" />
                </li>
                <li aria-current="page" className="text-[#162d34] font-semibold truncate max-w-[200px] sm:max-w-xs">
                  {blog.category}
                </li>
              </ol>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="focus-ring min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#1d3840]/15 bg-white text-[#162d34] hover:border-[#285b63] transition-colors font-semibold cursor-pointer"
                title="Copy Article Link"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                ) : (
                  <Share2 className="w-3.5 h-3.5 text-[#285b63]" aria-hidden="true" />
                )}
                <span>{copied ? "Copied" : "Copy Link"}</span>
              </button>
              <button
                type="button"
                onClick={handleShareWhatsApp}
                className="focus-ring min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#edf5f2] text-[#162d34] border border-[#285b63]/20 hover:bg-[#dcebe5] transition-colors font-semibold cursor-pointer"
                title="Share on WhatsApp"
              >
                <span>WhatsApp</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Main Article Content (8 cols) */}
            <article className="lg:col-span-8 bg-white rounded-2xl border border-[#1d3840]/12 p-5 sm:p-9 lg:p-12">
              {/* Category & Meta */}
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                <span className="rounded-full bg-[#edf5f2] px-3.5 py-1 text-xs font-semibold text-[#1d3840]">
                  {blog.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#536c72] font-medium">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{blog.readTime}</span>
                </span>
                <span aria-hidden="true" className="text-[#1d3840]/25">
                  &middot;
                </span>
                <time
                  dateTime={blog.publishedAt}
                  className="inline-flex items-center gap-1.5 text-xs text-[#536c72] font-medium"
                >
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{formatDate(blog.publishedAt)}</span>
                </time>
              </div>

              {/* Title */}
              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-[-0.025em] text-[#162d34] mb-6 text-balance">
                {blog.title}
              </h1>

              {/* Lead Summary */}
              <p className="text-base sm:text-lg text-[#2c444a] leading-relaxed border border-[#1d3840]/10 p-5 mb-7 bg-[#faf7f0] rounded-xl max-w-[66ch]">
                {renderInlineMarkdown(blog.excerpt)}
              </p>

              {/* Author Attribution */}
              <div className="flex items-center justify-between p-4 mb-8 rounded-xl bg-[#edf5f2]/60 border border-[#1d3840]/10 flex-wrap gap-4">
                <div className="flex items-center gap-3.5">
                  <Image
                    src="/img/logo.webp"
                    alt="Mediyaz ART Bank"
                    width={140}
                    height={42}
                    className="h-7 w-auto object-contain"
                  />
                  <div className="h-5 w-px bg-[#1d3840]/15 hidden sm:block" />
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-[#162d34]">
                      Published by Mediyaz ART Bank
                    </p>
                    <p className="text-xs text-[#536c72]">
                      {blog.author?.role || "Clinical Editorial & ART Compliance Board"}
                    </p>
                  </div>
                </div>

                {blog.tags && blog.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {blog.tags.map((tag: string) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium text-[#41595f] bg-white border border-[#1d3840]/12 px-2.5 py-0.5 rounded-md"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Collapsible Table of Contents */}
              {headings.length > 0 && (
                <div className="lg:hidden mb-8 rounded-xl border border-[#1d3840]/12 bg-[#faf7f0]/70 overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={mobileTocOpen}
                    onClick={() => setMobileTocOpen(!mobileTocOpen)}
                    className="focus-ring w-full min-h-[48px] px-4 py-3 flex items-center justify-between text-sm font-semibold text-[#162d34] cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <List className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
                      <span>In This Article ({headings.length} sections)</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#536c72] transition-transform duration-200 ${
                        mobileTocOpen ? "rotate-180 text-[#c53b2c]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileTocOpen && (
                      <motion.nav
                        aria-label="Article sections"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden border-t border-[#1d3840]/10"
                      >
                        <div className="p-3 space-y-1">
                          {headings.map((h) => (
                            <a
                              key={h.id}
                              href={`#${h.id}`}
                              onClick={() => setMobileTocOpen(false)}
                              className="focus-ring block py-2 px-3 rounded-lg text-xs font-medium text-[#41595f] hover:bg-white hover:text-[#162d34] transition-colors"
                            >
                              {h.text}
                            </a>
                          ))}
                        </div>
                      </motion.nav>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Cover Image */}
              {blog.coverImage && (
                <figure className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-9 bg-[#edf5f2]">
                  <Image
                    src={blog.coverImage}
                    alt={blog.title}
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 800px"
                  />
                </figure>
              )}

              {/* Formatted Article Body */}
              <div className="article-body">
                {isHtmlContent ? (
                  <div
                    className="prose prose-slate max-w-[66ch] text-[#41595f] leading-[1.75] [&>p]:text-[15.5px] [&>p]:sm:text-[17px] [&>p]:leading-[1.75] [&>p]:text-[#41595f] [&>p]:mb-6 [&>ul]:space-y-2.5 [&>ul]:mb-6 [&>ul]:pl-5 [&>ul]:list-disc [&>ol]:space-y-2.5 [&>ol]:mb-6 [&>ol]:pl-5 [&>ol]:list-decimal [&>li]:leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: formatHtmlContent(blog.content) }}
                  />
                ) : (
                  renderRichContent(blog.content)
                )}
              </div>

              {/* Clinical Advisory */}
              <div className="mt-12 p-5 sm:p-6 rounded-xl bg-[#edf5f2] border border-[#285b63]/20 flex items-start gap-3.5">
                <ShieldCheck className="w-5 h-5 text-[#285b63] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#162d34] text-sm mb-1">
                    Mediyaz ART Bank Clinical &amp; Statutory Advisory
                  </p>
                  <p className="text-xs sm:text-sm text-[#41595f] leading-relaxed">
                    This publication is prepared by registered medical embryologists and legal
                    counsels in accordance with the Assisted Reproductive Technology (Regulation)
                    Act, 2021. Information presented herein is for clinical education and regulatory
                    transparency. For personalized consultations or donor allocations, contact our
                    clinical operations desk.
                  </p>
                </div>
              </div>

              {/* Bottom Quick Navigation */}
              <div className="mt-8 pt-6 border-t border-[#1d3840]/12 flex items-center justify-between flex-wrap gap-3">
                <Link
                  href="/blogs"
                  className="focus-ring min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#1d3840] hover:bg-[#162d34] text-white text-xs sm:text-sm font-semibold py-2.5 px-5 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Back to Articles</span>
                </Link>

                <Link
                  href="/inquiry"
                  className="focus-ring min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#c53b2c] hover:bg-[#a82f22] text-white text-xs sm:text-sm font-semibold py-2.5 px-5 transition-colors"
                >
                  <span>Pre-Screening Inquiry</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Desktop Sticky Sidebar (4 cols) */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-[124px]">
              {headings.length > 0 && (
                <div className="hidden lg:block bg-white rounded-2xl border border-[#1d3840]/12 p-6">
                  <div className="flex items-center gap-2 pb-3.5 mb-3.5 border-b border-[#1d3840]/10 text-[#162d34] font-editorial font-semibold text-lg">
                    <List className="w-4 h-4 text-[#285b63]" aria-hidden="true" />
                    <span>Table of Contents</span>
                  </div>
                  <nav aria-label="Table of Contents" className="space-y-1">
                    {headings.map((h) => {
                      const isCurrent = activeHeading === h.id;
                      return (
                        <a
                          key={h.id}
                          href={`#${h.id}`}
                          className={`focus-ring block text-xs leading-snug py-2 px-3 rounded-lg transition-colors ${
                            isCurrent
                              ? "bg-[#1d3840] text-white font-semibold"
                              : "text-[#41595f] hover:text-[#162d34] hover:bg-[#edf5f2]"
                          }`}
                        >
                          {h.text}
                        </a>
                      );
                    })}
                  </nav>
                </div>
              )}

              {/* Contextual Action Card */}
              <div className="p-6 rounded-2xl bg-[#162d34] text-[#f8f6f1]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#e3c582] mb-2.5">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>ART Act 2021 Clinical Desk</span>
                </div>
                <h2 className="font-editorial text-xl font-semibold leading-snug mb-2">
                  {blog.category?.toLowerCase().includes("donor") ||
                  blog.category?.toLowerCase().includes("egg")
                    ? "Considering Becoming an Altruistic Donor?"
                    : "Looking for Screened Donor Gametes?"}
                </h2>
                <p className="text-xs sm:text-sm text-[#cbe0e3] leading-relaxed mb-5">
                  {blog.category?.toLowerCase().includes("donor") ||
                  blog.category?.toLowerCase().includes("egg")
                    ? "Experience a safe, confidential, and legally protected donation process under Indian ART Act 2021 guidelines."
                    : "Explore anonymous, genetically screened donor profiles or connect with our clinical coordinator for your ART clinic."}
                </p>
                <Link
                  href={
                    blog.category?.toLowerCase().includes("donor") ||
                    blog.category?.toLowerCase().includes("egg")
                      ? "/register"
                      : "/donors"
                  }
                  className="min-h-[44px] inline-flex w-full items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#e3c582] hover:bg-[#d6b66f] text-[#162d34] text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>
                    {blog.category?.toLowerCase().includes("donor") ||
                    blog.category?.toLowerCase().includes("egg")
                      ? "Start Donor Registration"
                      : "Browse Screened Donors"}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>

          {/* Related Publications */}
          {related && related.length > 0 && (
            <section className="mt-14 pt-10 border-t border-[#1d3840]/12">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#162d34]">
                  Related Clinical Publications
                </h2>
                <Link
                  href="/blogs"
                  className="focus-ring text-sm font-semibold text-[#c53b2c] hover:text-[#a82f22] inline-flex items-center gap-1.5 rounded-sm"
                >
                  <span>View All Topics</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blogs/${item.slug}`}
                    className="focus-ring group flex flex-col justify-between rounded-2xl border border-[#1d3840]/12 bg-white overflow-hidden transition-colors hover:border-[#285b63]/45"
                  >
                    <div>
                      <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#faf7f0]">
                        <Image
                          src={item.coverImage || "/img/home.webp"}
                          alt={item.title}
                          fill
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 768px) 100vw, 380px"
                        />
                        <div className="absolute top-3 left-3 z-10">
                          <span className="rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#162d34]">
                            {item.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-5">
                        <span className="text-xs text-[#536c72] font-medium">{item.readTime}</span>
                        <h3 className="font-editorial text-lg font-semibold text-[#162d34] group-hover:text-[#c53b2c] transition-colors mt-1.5 mb-2 line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#41595f] line-clamp-2 leading-relaxed">
                          {item.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3.5 flex items-center justify-end text-xs sm:text-sm text-[#c53b2c] font-semibold border-t border-[#1d3840]/10">
                      <span className="inline-flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform">
                        <span>Read Article</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <MobileStickyCta primaryLabel="Pre-Screening Inquiry" primaryHref="/inquiry" />
      </div>
    </MotionConfig>
  );
}
