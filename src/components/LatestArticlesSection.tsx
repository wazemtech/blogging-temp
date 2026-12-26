"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { BlogPost, CATEGORIES } from "@/data/posts";
import BlogCard from "./BlogCard";
import {
  ArrowUpRightIcon,
  SearchIcon,
  FacebookIcon,
  InstagramIcon,
  TwitterXIcon,
  YoutubeIcon,
  LinkedinIcon,
} from "./Icons";

export default function LatestArticlesSection({
  posts,
}: {
  posts: BlogPost[];
}) {
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [posts, query]);

  return (
    <section className="demsta-container mt-[100px] md:mt-[150px]">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-[40px] items-start">
        {/* Left Sticky Sidebar */}
        <aside className="w-full lg:w-[281px] shrink-0 lg:sticky lg:top-[40px]">
          <h2 className="text-[20px] leading-[28px] font-bold tracking-[-0.03em] text-black mb-2">
            Latest all articles
          </h2>
          <p className="text-[14px] leading-[22px] text-[#666666] mb-6">
            We share all latest ideas, inspiring stories, and more perspectives.
          </p>

          {/* Sidebar Search Input */}
          <div className="relative mb-8">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search latest articles...."
              aria-label="Search latest articles"
              className="w-full h-[44px] bg-[#f8f8f8] rounded-[6px] pl-4 pr-10 text-[13px] text-black placeholder:text-[#808080] focus:outline-none focus:ring-1 focus:ring-black transition-all"
            />
            <SearchIcon className="w-4 h-4 text-[#666666] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Categories List */}
          <div className="mb-8">
            <p className="text-[13px] font-semibold text-black mb-3">
              Categories :
            </p>
            <ul className="divide-y divide-[#ececec] border-t border-b border-[#ececec]">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/blog-categories/${cat.slug}`}
                    className="group flex items-center justify-between py-3 text-[14px] font-medium text-black hover:text-[#4c4c4c] transition-colors"
                  >
                    <span>{cat.name}</span>
                    <ArrowUpRightIcon className="w-4 h-4 text-[#808080] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-black" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us On */}
          <div>
            <p className="text-[13px] font-semibold text-black mb-3">
              Follow us on:
            </p>
            <div className="flex items-center gap-3">
              {[
                { label: "Facebook", icon: <FacebookIcon className="w-4 h-4" /> },
                { label: "Instagram", icon: <InstagramIcon className="w-4 h-4" /> },
                { label: "Twitter/X", icon: <TwitterXIcon className="w-3.5 h-3.5" /> },
                { label: "YouTube", icon: <YoutubeIcon className="w-4 h-4" /> },
                { label: "LinkedIn", icon: <LinkedinIcon className="w-4 h-4" /> },
              ].map((social) => (
                <a
                  key={social.label}
                  href={`#${social.label.toLowerCase()}`}
                  aria-label={social.label}
                  className="w-8 h-8 rounded-[6px] border border-[#ececec] flex items-center justify-center text-black hover:bg-black hover:text-white hover:border-black transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </aside>

        {/* Middle Vertical Divider */}
        <div
          className="hidden lg:block w-[1px] self-stretch bg-[#ececec] shrink-0"
          aria-hidden="true"
        />

        {/* Right 3-Column Article Grid */}
        <div className="flex-1 min-w-0 w-full">
          {filteredPosts.length === 0 ? (
            <div className="border border-[#ececec] rounded-[12px] p-12 text-center">
              <p className="text-[16px] font-semibold text-black mb-1">
                No articles found
              </p>
              <p className="text-[14px] text-[#666666] mb-4">
                Try a different keyword or browse all categories.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-[13px] font-semibold text-black underline underline-offset-4 cursor-pointer"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-[20px] gap-y-[40px]">
              {filteredPosts.map((post) => (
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
      </div>
    </section>
  );
}
