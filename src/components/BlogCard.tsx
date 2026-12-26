import React from "react";
import Link from "next/link";
import { BlogPost } from "@/data/posts";
import { CalendarIcon, ClockIcon } from "./Icons";

interface BlogCardProps {
  post: BlogPost;
  aspectClass?: string;
  radiusClass?: string;
  showDate?: boolean;
  titleClassName?: string;
}

export default function BlogCard({
  post,
  aspectClass = "aspect-[1.37/1]",
  radiusClass = "rounded-[8px]",
  showDate = true,
  titleClassName = "text-[16px] leading-[24px] tracking-[-0.02em]",
}: BlogCardProps) {
  return (
    <Link href={`/blog-posts/${post.slug}`} className="group block">
      <div
        className={`relative w-full overflow-hidden bg-[#f8f8f8] mb-3.5 ${aspectClass} ${radiusClass}`}
      >
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 bg-white text-black text-[12px] leading-[16px] font-semibold tracking-[-0.01em] px-2 py-1 rounded-[4px]">
          {post.category}
        </span>
      </div>

      <div className="flex items-center gap-2.5 text-[12px] leading-[16px] text-[#666666] mb-2">
        {showDate && (
          <>
            <span className="inline-flex items-center gap-1.5">
              <CalendarIcon className="w-3.5 h-3.5 text-[#666666]" />
              {post.date}
            </span>
            <span className="w-[1px] h-3 bg-[#d9d9d9]" aria-hidden="true" />
          </>
        )}
        <span className="inline-flex items-center gap-1.5">
          <ClockIcon className="w-3.5 h-3.5 text-[#666666]" />
          {post.readTime}
        </span>
      </div>

      <h3
        className={`font-semibold text-black group-hover:text-[#4c4c4c] transition-colors ${titleClassName}`}
      >
        {post.title}
      </h3>
    </Link>
  );
}
