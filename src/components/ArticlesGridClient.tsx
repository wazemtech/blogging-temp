"use client";

import React, { useState, useMemo } from "react";
import { BlogPost, CATEGORIES } from "@/data/posts";
import BlogCard from "./BlogCard";
import { SearchIcon } from "./Icons";

export default function ArticlesGridClient({
  posts,
  initialQuery = "",
}: {
  posts: BlogPost[];
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchesCat =
        selectedCategory === "all" || p.categorySlug === selectedCategory;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [posts, query, selectedCategory]);

  return (
    <div>
      {/* Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#ececec]">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-3.5 py-1.5 rounded-[6px] text-[13px] font-medium border transition-colors cursor-pointer ${
              selectedCategory === "all"
                ? "bg-black text-white border-black"
                : "bg-white text-[#4c4c4c] border-[#ececec] hover:border-black hover:text-black"
            }`}
          >
            All ({posts.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-3.5 py-1.5 rounded-[6px] text-[13px] font-medium border transition-colors cursor-pointer ${
                selectedCategory === cat.slug
                  ? "bg-black text-white border-black"
                  : "bg-white text-[#4c4c4c] border-[#ececec] hover:border-black hover:text-black"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-[260px]">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="w-full h-[40px] bg-[#f8f8f8] rounded-[6px] pl-3.5 pr-9 text-[13px] text-black placeholder:text-[#808080] focus:outline-none focus:ring-1 focus:ring-black"
          />
          <SearchIcon className="w-4 h-4 text-[#666666] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* 4-column Articles Grid */}
      {filtered.length === 0 ? (
        <div className="border border-[#ececec] rounded-[12px] p-14 text-center">
          <p className="text-[16px] font-semibold text-black mb-1">
            No matching articles found
          </p>
          <p className="text-[14px] text-[#666666]">
            Try clearing your search or selecting another category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[20px] gap-y-[40px]">
          {filtered.map((post) => (
            <BlogCard
              key={post.slug}
              post={post}
              aspectClass="aspect-[1.37/1]"
              radiusClass="rounded-[8px]"
            />
          ))}
        </div>
      )}
    </div>
  );
}
