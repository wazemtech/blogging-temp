"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BlogPost } from "@/data/posts";
import { CalendarIcon, ChevronRightIcon, ClockIcon } from "./Icons";

export default function NewsletterBanner({ posts }: { posts: BlogPost[] }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  // Duplicate list for seamless infinite vertical marquee
  const marqueePosts = [...posts, ...posts];

  return (
    <section
      id="newsletter"
      className="demsta-container mt-[100px] md:mt-[150px]"
    >
      <div className="bg-black text-white rounded-[12px] overflow-hidden md:h-[408px] px-6 py-12 md:py-0 md:pl-[40px] md:pr-[24px]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 h-full">
          {/* Left Copy & Form */}
          <div className="w-full md:max-w-[520px] shrink-0">
            <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] leading-[1.2] font-semibold tracking-[-0.03em] text-white mb-4">
              Subscribe our newsletter and never miss a new story
            </h2>
            <p className="text-[14px] leading-[22px] text-[#b3b3b3] mb-7 max-w-[440px]">
              Join our growing community and receive the latest articles,
              insights
            </p>

            {submitted ? (
              <div className="bg-[#202020] border border-white/15 rounded-[6px] px-4 py-3.5 text-[14px] text-white max-w-[430px] mb-3">
                You&apos;re subscribed! Welcome to Demsta.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="relative flex items-center bg-[#202020] rounded-[6px] p-1.5 max-w-[430px] mb-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Enter your email"
                  className="flex-1 bg-transparent text-white placeholder:text-[#808080] text-[13px] px-3.5 py-2.5 focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 bg-white text-black text-[12px] font-medium px-4 py-2.5 rounded-[4px] hover:bg-[#e5e5e5] transition-colors shrink-0 cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ChevronRightIcon className="w-3 h-3" />
                </button>
              </form>
            )}

            <p className="text-[12px] text-[#808080]">
              No spam ever. Read our{" "}
              <Link
                href="/privacy-policy"
                className="text-white underline underline-offset-2 hover:text-[#cccccc]"
              >
                Privacy Policy
              </Link>
            </p>
          </div>

          {/* Right Clipped Vertically Scrolling Card Marquee */}
          <div className="relative w-full md:w-[419px] h-[340px] md:h-full overflow-hidden shrink-0">
            {/* Subtle top/bottom fade masks */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black to-transparent z-10" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black to-transparent z-10" />

            <div className="animate-marquee-up flex flex-col gap-4 py-4">
              {marqueePosts.map((post, idx) => (
                <Link
                  key={`${post.slug}-${idx}`}
                  href={`/blog-posts/${post.slug}`}
                  className="group relative block rounded-[10px] overflow-hidden bg-[#141414] aspect-[16/9] shrink-0"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                  <span className="absolute top-3 left-3 bg-white text-black text-[11px] font-semibold px-2 py-0.5 rounded-[4px]">
                    {post.category}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <div className="flex items-center gap-2 text-[11px] text-white/80 mb-1.5">
                      <span className="inline-flex items-center gap-1">
                        <CalendarIcon className="w-3 h-3" />
                        {post.date}
                      </span>
                      <span className="text-white/40">|</span>
                      <span className="inline-flex items-center gap-1">
                        <ClockIcon className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-[14px] leading-[20px] font-semibold text-white line-clamp-2">
                      {post.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
