import React from "react";
import Link from "next/link";
import {
  getPostBySlug,
  getPostsBySlugs,
  TRENDING_SLUGS,
  RECENT_LEFT_TOP_SLUG,
  RECENT_LEFT_BOTTOM_SLUGS,
  RECENT_MIDDLE_SLUG,
  RECENT_RIGHT_SLUGS,
  STORIES_WORTH_READING_SLUGS,
  NEWSLETTER_MARQUEE_SLUGS,
  LATEST_ARTICLE_SLUGS,
} from "@/data/posts";
import TrendingCarousel from "@/components/TrendingCarousel";
import BlogCard from "@/components/BlogCard";
import NewsletterBanner from "@/components/NewsletterBanner";
import LatestArticlesSection from "@/components/LatestArticlesSection";
import {
  CalendarIcon,
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  TwitterXIcon,
  YoutubeIcon,
  LinkedinIcon,
  PinterestIcon,
} from "@/components/Icons";

export default function HomePage() {
  const trendingPosts = getPostsBySlugs(TRENDING_SLUGS);
  const recentLeftTop = getPostBySlug(RECENT_LEFT_TOP_SLUG);
  const recentLeftBottom = getPostsBySlugs(RECENT_LEFT_BOTTOM_SLUGS);
  const recentMiddle = getPostBySlug(RECENT_MIDDLE_SLUG);
  const recentRight = getPostsBySlugs(RECENT_RIGHT_SLUGS);
  const storiesPosts = getPostsBySlugs(STORIES_WORTH_READING_SLUGS);
  const newsletterPosts = getPostsBySlugs(NEWSLETTER_MARQUEE_SLUGS);
  const latestPosts = getPostsBySlugs(LATEST_ARTICLE_SLUGS);

  const socialItems = [
    { name: "Facebook", icon: <FacebookIcon className="w-[18px] h-[18px]" /> },
    { name: "Instagram", icon: <InstagramIcon className="w-[18px] h-[18px]" /> },
    { name: "Twitter/X", icon: <TwitterXIcon className="w-[16px] h-[16px]" /> },
    { name: "Youtube", icon: <YoutubeIcon className="w-[18px] h-[18px]" /> },
    { name: "Linkedin", icon: <LinkedinIcon className="w-[18px] h-[18px]" /> },
    { name: "Pinterest", icon: <PinterestIcon className="w-[18px] h-[18px]" /> },
  ];

  return (
    <>
      {/* Section 1: Trending Everywhere Now */}
      <TrendingCarousel posts={trendingPosts} />

      {/* Section 2: Recent Blog Posts (3-column asymmetric editorial layout) */}
      <section className="demsta-container mt-[100px] md:mt-[150px]">
        <h2 className="text-[20px] leading-[28px] font-bold tracking-[-0.03em] text-black mb-7">
          Recent blog posts
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px] items-stretch">
          {/* Left Column: 1 Wide Top Card + 2 Bottom Portrait Cards */}
          <div className="flex flex-col gap-[24px]">
            {recentLeftTop && (
              <Link
                href={`/blog-posts/${recentLeftTop.slug}`}
                className="group block"
              >
                <div className="relative overflow-hidden rounded-[12px] aspect-[1.65/1] bg-[#f8f8f8] mb-3.5">
                  <img
                    src={recentLeftTop.image}
                    alt={recentLeftTop.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-white text-black text-[12px] font-semibold px-2 py-1 rounded-[4px]">
                    {recentLeftTop.category}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[12px] text-[#666666] mb-1.5">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarIcon className="w-3.5 h-3.5" />
                    {recentLeftTop.date}
                  </span>
                  <span className="w-[1px] h-3 bg-[#d9d9d9]" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1.5">
                    <ClockIcon className="w-3.5 h-3.5" />
                    {recentLeftTop.readTime}
                  </span>
                </div>
                <h3 className="text-[16px] leading-[24px] font-semibold tracking-[-0.02em] text-black group-hover:text-[#4c4c4c] transition-colors">
                  {recentLeftTop.title}
                </h3>
              </Link>
            )}

            <div className="grid grid-cols-2 gap-[16px] flex-1">
              {recentLeftBottom.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog-posts/${post.slug}`}
                  className="group relative block overflow-hidden rounded-[12px] min-h-[247px] bg-[#1a1a1a]"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <span className="absolute top-3 left-3 bg-white text-black text-[11px] font-semibold px-2 py-0.5 rounded-[4px]">
                    {post.category}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-3.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-white/85 mb-1.5">
                      <span>{post.date}</span>
                      <span className="text-white/40">|</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-[14px] leading-[19px] font-semibold text-white tracking-[-0.015em] line-clamp-3">
                      {post.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Middle Column: Single Tall Featured Card */}
          {recentMiddle && (
            <Link
              href={`/blog-posts/${recentMiddle.slug}`}
              className="group relative block overflow-hidden rounded-[16px] min-h-[420px] lg:min-h-[589px] bg-[#1a1a1a]"
            >
              <img
                src={recentMiddle.image}
                alt={recentMiddle.title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <span className="absolute top-4 left-4 bg-white text-black text-[12px] font-semibold px-2.5 py-1 rounded-[4px]">
                {recentMiddle.category}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex items-center gap-2.5 text-[12px] text-white/85 mb-2">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarIcon className="w-3.5 h-3.5" />
                    {recentMiddle.date}
                  </span>
                  <span className="w-[1px] h-3 bg-white/40" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1.5">
                    <ClockIcon className="w-3.5 h-3.5" />
                    {recentMiddle.readTime}
                  </span>
                </div>
                <h3 className="text-[20px] leading-[28px] font-semibold tracking-[-0.02em] text-white">
                  {recentMiddle.title}
                </h3>
              </div>
            </Link>
          )}

          {/* Right Column: 5 Stacked Horizontal Mini Cards */}
          <div className="flex flex-col justify-between gap-[20px]">
            {recentRight.map((post) => (
              <Link
                key={post.slug}
                href={`/blog-posts/${post.slug}`}
                className="group flex items-center justify-between gap-4 pb-[18px] border-b border-[#ececec] last:border-b-0 last:pb-0"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-[11px] sm:text-[12px] text-[#666666] mb-1.5">
                    <span className="inline-flex items-center gap-1">
                      <CalendarIcon className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span className="w-[1px] h-2.5 bg-[#d9d9d9]" aria-hidden="true" />
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <ClockIcon className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-[15px] leading-[22px] font-semibold tracking-[-0.02em] text-black group-hover:text-[#4c4c4c] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                </div>

                <div className="relative w-[132px] sm:w-[149px] h-[98px] sm:h-[104px] shrink-0 overflow-hidden rounded-[4px] bg-[#f8f8f8]">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-2 right-2 bg-white text-black text-[10px] leading-none font-semibold px-1.5 py-1 rounded-[3px]">
                    {post.category}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Stories Worth Reading */}
      <section className="demsta-container mt-[100px] md:mt-[150px]">
        <h2 className="text-[20px] leading-[28px] font-bold tracking-[-0.03em] text-black mb-7">
          Stories worth reading
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
          {storiesPosts.map((post) => (
            <BlogCard
              key={post.slug}
              post={post}
              aspectClass="aspect-[1.37/1]"
              radiusClass="rounded-[8px]"
            />
          ))}
        </div>
      </section>

      {/* Section 4: Black Newsletter Banner with Scrolling Marquee */}
      <NewsletterBanner posts={newsletterPosts} />

      {/* Section 5: Latest All Articles (Sticky Sidebar + Vertical Divider + 3-col Grid) */}
      <LatestArticlesSection posts={latestPosts} />

      {/* Section 6: Social Media Row */}
      <section className="demsta-container mt-[100px] md:mt-[150px]">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[10px]">
          {socialItems.map((item) => (
            <a
              key={item.name}
              href={`#${item.name.toLowerCase()}`}
              className="group flex items-center justify-center gap-2.5 h-[74px] rounded-[12px] border border-[rgba(0,0,0,0.12)] text-[14px] font-medium text-black hover:bg-black hover:text-white hover:border-black transition-colors"
            >
              {item.icon}
              <span>{item.name}</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
