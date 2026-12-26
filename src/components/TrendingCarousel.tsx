"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { BlogPost } from "@/data/posts";
import { ChevronLeftIcon, ChevronRightIcon, ClockIcon } from "./Icons";

export default function TrendingCarousel({ posts }: { posts: BlogPost[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const slide = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.6, 300);
    el.scrollBy({
      left: dir === "right" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section className="demsta-container mt-[40px] md:mt-[60px]">
      <div className="border border-[#ececec] rounded-[12px] px-[15px] pt-[25px] pb-[28px]">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-4 mb-6 px-1">
          <h1 className="text-[20px] leading-[28px] font-bold tracking-[-0.03em] text-black">
            Trending everywhere now
          </h1>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => slide("left")}
              aria-label="Previous trending stories"
              className="w-8 h-8 rounded-full border border-[#ececec] flex items-center justify-center text-black hover:bg-[#f8f8f8] transition-colors cursor-pointer"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => slide("right")}
              aria-label="Next trending stories"
              className="w-8 h-8 rounded-full border border-[#ececec] flex items-center justify-center text-black hover:bg-[#f8f8f8] transition-colors cursor-pointer"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal 5-visible-card Track */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory px-1"
        >
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog-posts/${post.slug}`}
              className="group shrink-0 w-[236px] sm:w-[228px] lg:w-[calc((100%-80px)/5)] snap-start block"
            >
              <div className="overflow-hidden rounded-[8px] aspect-[1.51/1] bg-[#f8f8f8] mb-3">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-[12px] leading-[16px] text-[#666666] mb-1.5">
                <span className="font-medium text-[#333333]">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 whitespace-nowrap">
                  <ClockIcon className="w-3.5 h-3.5 text-[#666666]" />
                  {post.readTime}
                </span>
              </div>

              <h2 className="text-[15px] sm:text-[16px] leading-[22px] sm:leading-[24px] font-semibold tracking-[-0.02em] text-black group-hover:text-[#4c4c4c] transition-colors line-clamp-2">
                {post.title}
              </h2>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
