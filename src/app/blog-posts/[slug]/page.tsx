import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BLOG_POSTS,
  TRENDING_TAGS,
  getPostBySlug,
  getPostsByCategory,
} from "@/data/posts";
import { CalendarIcon, ClockIcon, UserIcon } from "@/components/Icons";
import SidebarNewsletter from "@/components/SidebarNewsletter";
import BlogCard from "@/components/BlogCard";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article Not Found — Demsta" };
  return {
    title: `${post.title} — Demsta`,
    description: post.excerpt,
  };
}

export default async function SingleBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = getPostsByCategory(post.categorySlug)
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <article className="demsta-container mt-[48px] md:mt-[64px]">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-[48px] items-start">
        {/* Left Main Article Column */}
        <div className="flex-1 min-w-0 w-full">
          {/* Category + Meta Row */}
          <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#666666] mb-5">
            <Link
              href={`/blog-categories/${post.categorySlug}`}
              className="inline-flex items-center bg-[#f8f8f8] border border-[#ececec] text-black text-[12px] font-semibold px-2.5 py-1 rounded-[4px] hover:bg-black hover:text-white hover:border-black transition-colors"
            >
              {post.category}
            </Link>
            <span className="inline-flex items-center gap-1.5">
              <UserIcon className="w-3.5 h-3.5 text-[#666666]" />
              {post.author}
            </span>
            <span className="w-[1px] h-3 bg-[#d9d9d9]" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <CalendarIcon className="w-3.5 h-3.5 text-[#666666]" />
              {post.date}
            </span>
            <span className="w-[1px] h-3 bg-[#d9d9d9]" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon className="w-3.5 h-3.5 text-[#666666]" />
              {post.readTime}
            </span>
          </div>

          {/* Post H1 */}
          <h1 className="text-[28px] sm:text-[32px] leading-[1.4] font-semibold tracking-[-0.03em] text-black mb-7">
            {post.title}
          </h1>

          {/* Featured Image */}
          <div className="overflow-hidden rounded-[12px] aspect-[16/10] bg-[#f8f8f8] mb-9">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Editorial Rich Text Body */}
          <div className="demsta-richtext max-w-[780px]">
            <h3>How thoughtful perspective is shaping the modern world</h3>
            <p>
              Stories today have moved far beyond quick headlines and fleeting
              updates. They play an essential role in how people discover fresh
              ideas, make decisions, interact with communities, and experience
              everyday life. As information flows faster than ever, thoughtful
              writing helps create clarity, meaning, and lasting value.
            </p>
            <p>
              Whether exploring {post.category.toLowerCase()}, culture, or daily
              routines, stepping back to understand the bigger picture opens the
              door to better conversations and deeper curiosity.
            </p>

            <h3>Understanding what truly matters</h3>
            <p>
              Meaningful progress begins with paying attention to the details
              that shape our habits and surroundings. Across industries and
              neighborhoods, small intentional shifts often produce the most
              enduring outcomes.
            </p>
            <blockquote>
              &ldquo;Curiosity is not just about finding answers — it is about
              asking better questions that connect people, ideas, and new
              possibilities.&rdquo;
            </blockquote>
            <ul>
              <li>
                Focus on long-term value instead of short-term noise and quick
                trends.
              </li>
              <li>
                Stay open to diverse voices, local traditions, and fresh
                perspectives.
              </li>
              <li>
                Turn inspiration into small, consistent actions that improve
                everyday life.
              </li>
            </ul>

            <h3>Looking ahead</h3>
            <p>
              As we continue moving through a rapidly changing landscape, the
              stories we choose to share will shape the future we build. Keep
              exploring, keep questioning, and stay connected to the ideas that
              move the world forward.
            </p>
          </div>
        </div>

        {/* Right Sidebar */}
        <aside className="w-full lg:w-[300px] shrink-0 lg:sticky lg:top-[40px] space-y-8">
          {/* Trending Tags */}
          <div className="border border-[#ececec] rounded-[12px] p-5 bg-white">
            <h3 className="text-[16px] font-semibold text-black mb-4">
              Trending tags:
            </h3>
            <div className="flex flex-wrap gap-2">
              {TRENDING_TAGS.map((tag) => (
                <Link
                  key={tag}
                  href={`/blogs?q=${encodeURIComponent(tag)}`}
                  className="text-[12px] font-medium text-[#4c4c4c] border border-[#ececec] rounded-[6px] px-3 py-1.5 hover:bg-black hover:text-white hover:border-black transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter Signup Box */}
          <SidebarNewsletter />
        </aside>
      </div>

      {/* Related Stories */}
      {related.length > 0 && (
        <section className="mt-[100px] md:mt-[120px] pt-[56px] border-t border-[#ececec]">
          <h2 className="text-[20px] leading-[28px] font-bold tracking-[-0.03em] text-black mb-7">
            More in {post.category}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
            {related.map((item) => (
              <BlogCard
                key={item.slug}
                post={item}
                aspectClass="aspect-[1.37/1]"
                radiusClass="rounded-[8px]"
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
