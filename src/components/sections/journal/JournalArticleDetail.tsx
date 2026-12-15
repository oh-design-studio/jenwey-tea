"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { JournalPost } from "@/data/journal-posts";
import { SHOP_PRODUCTS } from "@/data/shop-products";

interface JournalArticleDetailProps {
  post: JournalPost;
  recentPosts: JournalPost[];
}

interface ArticleComment {
  id: string;
  author: string;
  text: string;
}

const FEATURED_TABLE_ITEMS = [
  {
    title: SHOP_PRODUCTS[0].title,
    price: SHOP_PRODUCTS[0].priceFormatted,
    image: SHOP_PRODUCTS[0].images[0].src,
    href: `/shop/${SHOP_PRODUCTS[0].slug}`,
    cta: "View Product",
  },
  {
    title: "The Jenwey Gift Card",
    price: "₹500",
    image: "/images/tea-box.webp",
    href: "/gift-card",
    cta: "Select Gift Card",
  },
  {
    title: "Luxe Fall Collection",
    price: "₹799.00",
    image: "/images/luxe-fall-tea.webp",
    href: "/shop",
    cta: "Explore Shop",
  },
  {
    title: "Boutique Orchid Reserve",
    price: "₹799.00",
    image: "/images/luxury-orchid-tea.webp",
    href: "/shop",
    cta: "Explore Shop",
  },
];

/** Full journal article view with share controls, recent posts, comments, and product shelf. */
export function JournalArticleDetail({
  post,
  recentPosts,
}: JournalArticleDetailProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<ArticleComment[]>([]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleCommentSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;

    setComments((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        author: "Guest Reader",
        text: trimmed,
      },
    ]);
    setCommentText("");
  };

  return (
    <section className="relative z-20 w-full flex-1 bg-white text-neutral-900 pt-6 sm:pt-10 pb-24 sm:pb-32 px-4 sm:px-6 lg:px-12 xl:px-16">
      <div className="w-full max-w-[1100px] mx-auto">
        {/* Top Journal Sub-Navigation */}
        <div className="max-w-[760px] mx-auto mb-8 sm:mb-10 pb-4 border-b border-neutral-200/80 flex items-center justify-between text-xs font-mulish text-neutral-600">
          <Link
            href="/journal"
            className="hover:text-neutral-950 transition-colors inline-flex items-center gap-1.5"
          >
            <span aria-hidden="true">&lsaquo;</span>
            <span>All Posts</span>
          </Link>
          <span className="text-neutral-400 truncate max-w-[220px] sm:max-w-sm">
            {post.title}
          </span>
        </div>

        {/* Main Centered Article */}
        <article className="max-w-[760px] mx-auto">
          {/* Author & Actions Row */}
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#cccccc] flex items-center justify-center text-white shrink-0 overflow-hidden">
                <svg
                  className="w-5 h-5 translate-y-0.5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8.5" r="4" />
                  <path d="M4 20c0-3.8 3.6-6.5 8-6.5s8 2.7 8 6.5" />
                </svg>
              </div>
              <div className="font-mulish text-xs text-neutral-600">
                <span className="text-neutral-800">{post.author}</span>{" "}
                <span className="mx-1">&middot;</span>
                <span>{post.date}</span>
                <span className="mx-1">&middot;</span>
                <span>{post.readTime}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsBookmarked((prev) => !prev)}
              aria-label={isBookmarked ? "Remove bookmark" : "Bookmark article"}
              className="p-1 text-neutral-700 hover:text-neutral-950 transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill={isBookmarked ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
            </button>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-neutral-900 leading-[1.18] mb-2">
            {post.title}
          </h1>
          <p className="font-mulish text-xs text-neutral-500 mb-7">
            {post.updatedLabel}
          </p>

          {/* Featured Hero Image */}
          <div className="relative w-full aspect-[16/10] bg-neutral-100 overflow-hidden mb-8">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              loading="eager"
              sizes="(min-width: 768px) 760px, 100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Lead Copy & Sub-Sections */}
          <div className="font-mulish text-[14.5px] sm:text-[15.5px] text-neutral-700 leading-[1.8] space-y-5">
            {post.leadParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            {post.sections.map((section) => (
              <div key={section.heading} className="pt-4 space-y-3">
                <h2 className="font-serif text-2xl sm:text-[26px] font-normal text-neutral-900 leading-[1.25]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
          </div>

          {/* Share & Meta Footer */}
          <div className="mt-10 pt-4 pb-3 border-y border-neutral-200 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-neutral-600">
              <button
                type="button"
                onClick={handleCopyLink}
                aria-label="Copy article link"
                className="inline-flex items-center gap-1.5 text-xs font-mulish hover:text-neutral-950 transition-colors cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
                <span>{copiedLink ? "Link copied" : "Share"}</span>
              </button>
            </div>

            <div className="flex items-center gap-4 text-xs font-mulish text-neutral-600">
              <span>{post.views} views</span>
              <span>{post.comments + comments.length} comments</span>
              <button
                type="button"
                onClick={() => setIsLiked((prev) => !prev)}
                aria-label={isLiked ? "Unlike article" : "Like article"}
                className="inline-flex items-center gap-1 text-[#e14b4b] hover:scale-110 active:scale-95 transition-transform cursor-pointer"
              >
                <span>{isLiked ? 1 : 0}</span>
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill={isLiked ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>
          </div>
        </article>

        {/* Recent Posts Grid */}
        <div className="max-w-[920px] mx-auto mt-14 sm:mt-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-lg sm:text-xl font-normal text-neutral-900">
              Recent Posts
            </h2>
            <Link
              href="/journal"
              className="font-mulish text-xs text-neutral-600 hover:text-neutral-950 transition-colors"
            >
              See All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {recentPosts.map((recent) => (
              <Link
                key={recent.id}
                href={`/journal/${recent.id}`}
                className="group border border-neutral-200 hover:border-neutral-300 bg-white flex flex-col overflow-hidden transition-colors"
              >
                <div className="relative w-full aspect-[4/3] bg-neutral-100 overflow-hidden">
                  <Image
                    src={recent.image}
                    alt={recent.imageAlt}
                    fill
                    sizes="(min-width: 640px) 300px, 100vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                  <h3 className="font-serif text-[17px] leading-snug text-neutral-900 group-hover:text-neutral-600 transition-colors">
                    {recent.title}
                  </h3>
                  <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] font-mulish text-neutral-500">
                    <span>{recent.views} views</span>
                    <span className="text-[#e14b4b]" aria-hidden="true">
                      &#9825;
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Comments Box */}
        <div className="max-w-[760px] mx-auto mt-14 sm:mt-16">
          <h2 className="font-serif text-lg font-normal text-neutral-900 pb-3 border-b border-neutral-200 mb-5">
            Comments
          </h2>

          <form onSubmit={handleCommentSubmit} className="space-y-3">
            <textarea
              rows={3}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              className="w-full border border-neutral-200 p-3.5 font-mulish text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-neutral-900 transition-colors resize-y"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-5 h-9 bg-[#181818] hover:bg-black text-white font-mulish text-xs tracking-wide transition-colors cursor-pointer"
              >
                Post Comment
              </button>
            </div>
          </form>

          {comments.length > 0 && (
            <div className="mt-6 divide-y divide-neutral-200 border-t border-neutral-200">
              {comments.map((comment) => (
                <div key={comment.id} className="py-4 space-y-1">
                  <p className="font-mulish text-xs font-semibold text-neutral-900">
                    {comment.author}
                  </p>
                  <p className="font-mulish text-sm text-neutral-700">
                    {comment.text}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* From the Journal, to Your Table */}
        <div className="max-w-[1060px] mx-auto mt-16 sm:mt-20 pt-10 border-t border-neutral-200">
          <h2 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900 text-center mb-8">
            From the Journal, to Your Table
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURED_TABLE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between bg-white"
              >
                <div>
                  <Link
                    href={item.href}
                    className="group relative block w-full aspect-square bg-[#f7f7f7] overflow-hidden mb-3 border border-neutral-100"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 250px, (min-width: 640px) 45vw, 100vw"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </Link>
                  <p className="font-serif text-[15px] text-neutral-900">
                    {item.title}
                  </p>
                  <p className="font-mulish text-xs text-neutral-600 mt-0.5 mb-3">
                    {item.price}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="w-full h-9 border border-neutral-400 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white font-mulish text-xs text-neutral-900 flex items-center justify-center transition-colors"
                >
                  {item.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
