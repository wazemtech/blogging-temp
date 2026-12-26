import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CATEGORIES,
  getCategoryBySlug,
  getPostsByCategory,
} from "@/data/posts";
import BlogCard from "@/components/BlogCard";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found — Demsta" };
  return {
    title: `${category.name} — Demsta`,
    description: category.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const posts = getPostsByCategory(category.slug);

  return (
    <section className="demsta-container mt-[56px] md:mt-[76px]">
      <div className="text-center max-w-[680px] mx-auto mb-10">
        <span className="inline-block text-[12px] font-semibold uppercase tracking-wider text-[#666666] mb-3">
          Category
        </span>
        <h1 className="text-[36px] md:text-[48px] leading-[1.16] font-bold tracking-[-0.025em] text-black mb-4">
          {category.name}
        </h1>
        <p className="text-[15px] leading-[24px] text-[#666666]">
          {category.description}
        </p>
      </div>

      {/* Category Switcher Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12 pb-8 border-b border-[#ececec]">
        <Link
          href="/blogs"
          className="px-3.5 py-1.5 rounded-[6px] text-[13px] font-medium border border-[#ececec] text-[#4c4c4c] hover:border-black hover:text-black transition-colors"
        >
          All Articles
        </Link>
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/blog-categories/${cat.slug}`}
            className={`px-3.5 py-1.5 rounded-[6px] text-[13px] font-medium border transition-colors ${
              cat.slug === category.slug
                ? "bg-black text-white border-black"
                : "border-[#ececec] text-[#4c4c4c] hover:border-black hover:text-black"
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-[20px] gap-y-[40px]">
        {posts.map((post) => (
          <BlogCard
            key={post.slug}
            post={post}
            aspectClass="aspect-[1.37/1]"
            radiusClass="rounded-[8px]"
          />
        ))}
      </div>
    </section>
  );
}
