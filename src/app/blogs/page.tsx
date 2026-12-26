import React from "react";
import { BLOG_POSTS } from "@/data/posts";
import ArticlesGridClient from "@/components/ArticlesGridClient";

export const metadata = {
  title: "Articles — Demsta",
  description:
    "Where ideas are shared, stories are told, and knowledge grows quickly.",
};

export default async function BlogsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const initialQuery = params?.q ?? "";

  return (
    <section className="demsta-container mt-[56px] md:mt-[76px]">
      <div className="text-center max-w-[680px] mx-auto mb-[56px]">
        <h1 className="text-[34px] sm:text-[42px] md:text-[48px] leading-[1.16] font-bold tracking-[-0.025em] text-black mb-4">
          Discover our all latest article
        </h1>
        <p className="text-[15px] leading-[24px] text-[#666666]">
          Where ideas are shared, stories are told, and knowledge grows quickly.
        </p>
      </div>

      <ArticlesGridClient posts={BLOG_POSTS} initialQuery={initialQuery} />
    </section>
  );
}
