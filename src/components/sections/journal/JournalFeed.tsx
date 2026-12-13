"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLenis } from "lenis/react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

export interface JournalPost {
  id: string;
  author: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  views: number;
  comments: number;
}

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: "tea-adornments-are-a-thing",
    author: "jenweytea",
    date: "Oct 18",
    readTime: "2 min read",
    title: "Tea Adornments Are a Thing",
    excerpt:
      "We take luxury, beauty, and tea very seriously! And in doing so, I have designed a line of Tea Adornments I cannot wait for you to experience at our favorite hotels.",
    image: "/images/journal/tea-adornments.webp",
    imageAlt: "Tea Adornments on a luxury gold tray by Jenwey Tea Co.",
    views: 42,
    comments: 0,
  },
  {
    id: "now-offered-at-gurneys-montauk",
    author: "jenweytea",
    date: "Sep 29",
    readTime: "3 min read",
    title: "Now Offered at Gurney's Montauk",
    excerpt:
      "Where luxury meets seaside beaches and New England's most memorable evenings. We are beyond excited to share our bespoke resort and spa tea program.",
    image: "/images/journal/gurneys-montauk.webp",
    imageAlt: "Gurney's Montauk luxury tea program presentation",
    views: 58,
    comments: 2,
  },
  {
    id: "blessed-pure-and-direct",
    author: "jenweytea",
    date: "Sep 14",
    readTime: "2 min read",
    title: "Blessed Pure & Direct",
    excerpt:
      "Have you ever ordered tea that was blessed with your life in mind? One of our favorite monks visits our production facility to bless our tea inventory with wishes for love and prosperity.",
    image: "/images/journal/blessed-pure-direct.webp",
    imageAlt: "Blessed Pure and Direct tea in a luxury setting",
    views: 64,
    comments: 1,
  },
  {
    id: "the-art-of-hotel-tea-service",
    author: "jenweytea",
    date: "Aug 26",
    readTime: "4 min read",
    title: "The Art of Five-Star Tea Service",
    excerpt:
      "From in-room ritual trays to poolside botanical infusions, discover how leading luxury resorts transform tea service into a signature guest memory.",
    image: "/images/tea-lifestyle.webp",
    imageAlt: "Jenwey Tea Co. hotel tea table presentation",
    views: 39,
    comments: 0,
  },
  {
    id: "botanical-cocktails-and-tea-cakes",
    author: "jenweytea",
    date: "Aug 09",
    readTime: "3 min read",
    title: "Steeped Cocktails & Hand-Made Tea Cakes",
    excerpt:
      "Our farmers craft pressed tea cakes designed to preserve vibrant aromatics—whether brewed in porcelain teapots or infused behind the bar.",
    image: "/images/tea-cakes-lifestyle.webp",
    imageAlt: "Hand-made tea cakes and botanical cocktails",
    views: 51,
    comments: 0,
  },
  {
    id: "autumn-reserve-spices",
    author: "jenweytea",
    date: "Jul 22",
    readTime: "2 min read",
    title: "Cloves, Cinnamon & Luxe Fall Blends",
    excerpt:
      "A look inside our seasonal blending table as warm ginger, Ceylon cinnamon, and whole cloves come together for crisp autumn afternoons.",
    image: "/images/luxe-fall-tea.webp",
    imageAlt: "Jenwey Luxe Fall Teas loose leaf blend",
    views: 47,
    comments: 0,
  },
  {
    id: "botanical-orchids-and-couture-blending",
    author: "jenweytea",
    date: "Jul 04",
    readTime: "3 min read",
    title: "Steeped Opulence: Inside the Atelier",
    excerpt:
      "Every Jenwey blend begins with whole-leaf harvests and real botanicals—expertly layered for clarity, aroma, and unhurried elegance.",
    image: "/images/luxury-orchid-tea.webp",
    imageAlt: "Luxury loose leaf tea with orchids",
    views: 73,
    comments: 3,
  },
];

const INITIAL_COUNT = 3;

export function JournalFeed() {
  const lenis = useLenis();
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [bookmarkedIds, setBookmarkedIds] = useState<Record<string, boolean>>(
    {}
  );

  const visiblePosts = JOURNAL_POSTS.slice(0, visibleCount);
  const hasMore = visibleCount < JOURNAL_POSTS.length;

  const handleLoadMore = () => {
    setVisibleCount(JOURNAL_POSTS.length);
    requestAnimationFrame(() => {
      lenis?.resize();
    });
  };

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="relative z-30 w-full bg-white text-neutral-900 pt-12 pb-20 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-12 xl:px-16">
      <div className="w-full max-w-[1180px] mx-auto flex flex-col gap-7 sm:gap-9 lg:gap-10">
        {visiblePosts.map((post, index) => {
          const isLiked = Boolean(likedIds[post.id]);
          const isBookmarked = Boolean(bookmarkedIds[post.id]);

          return (
            <article
              key={post.id}
              className="grid grid-cols-1 md:grid-cols-[46%_54%] border border-neutral-200/90 hover:border-neutral-300 bg-white overflow-hidden transition-colors duration-200"
            >
              {/* Left Image */}
              <div className="relative w-full aspect-[4/3] md:aspect-auto md:min-h-[380px] lg:min-h-[410px] bg-neutral-100 overflow-hidden group">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  loading={index === 0 ? "eager" : undefined}
                  sizes="(min-width: 1024px) 550px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              {/* Right Content */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:px-12 lg:py-10">
                <div>
                  {/* Author Meta Row */}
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
                      <div className="flex flex-col leading-tight">
                        <span className="font-mulish text-[11.5px] font-normal text-neutral-700">
                          {post.author}
                        </span>
                        <span className="font-mulish text-[11px] text-neutral-500 mt-0.5">
                          {post.date} &middot; {post.readTime}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-neutral-700">
                      <button
                        type="button"
                        onClick={() => toggleBookmark(post.id)}
                        aria-label={
                          isBookmarked ? "Remove bookmark" : "Bookmark article"
                        }
                        className="p-0.5 hover:text-neutral-950 transition-colors cursor-pointer"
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
                      <span
                        aria-hidden="true"
                        className="text-neutral-700 text-base leading-none select-none px-0.5"
                      >
                        &#8942;
                      </span>
                    </div>
                  </div>

                  {/* Headline & Excerpt */}
                  <h2 className="font-serif text-[21px] sm:text-[24px] lg:text-[27px] font-normal text-neutral-900 leading-[1.26] mb-3.5">
                    {post.title}
                  </h2>
                  <p className="font-mulish text-[13.5px] sm:text-[14.5px] lg:text-[15px] text-neutral-700 font-normal leading-[1.65] max-w-[540px]">
                    {post.excerpt}
                  </p>
                </div>

                {/* Card Footer: Views & Like Heart */}
                <div className="mt-8 pt-4 border-t border-neutral-300/90 flex items-center justify-between text-[11px] font-mulish text-neutral-600">
                  <span>{post.views} views</span>

                  <button
                    type="button"
                    onClick={() => toggleLike(post.id)}
                    aria-label={isLiked ? "Unlike article" : "Like article"}
                    className="p-0.5 text-[#e14b4b] hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                  >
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
          );
        })}

        {/* Load More Button */}
        {hasMore && (
          <div className="mt-6 sm:mt-10 flex items-center justify-center">
            <div className="transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]">
              <button
                type="button"
                onClick={handleLoadMore}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "rounded-full !border !border-neutral-900/75 !bg-transparent !text-neutral-900 hover:!bg-neutral-900 hover:!text-white text-xs sm:text-[13px] font-normal tracking-wide px-11 sm:px-14 h-10 transition-all duration-300 cursor-pointer shadow-none inline-flex items-center justify-center"
                )}
              >
                Load More
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
