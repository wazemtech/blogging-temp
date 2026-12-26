"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CATEGORIES, getPostsByCategory, CategorySlug } from "@/data/posts";
import {
  DemstaLogoMark,
  ChevronDownIcon,
  ChevronRightIcon,
  SearchIcon,
  MenuIcon,
  CloseIcon,
  CalendarIcon,
  ClockIcon,
} from "./Icons";

export default function Navbar() {
  const router = useRouter();
  const [openMenu, setOpenMenu] = useState<"categories" | "pages" | null>(null);
  const [activeCat, setActiveCat] = useState<CategorySlug>("travel");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      router.push(`/blogs?q=${encodeURIComponent(q)}`);
      setMobileOpen(false);
    } else {
      router.push("/blogs");
    }
  };

  const previewPosts = getPostsByCategory(activeCat).slice(0, 3);

  return (
    <header
      ref={navRef}
      className="relative z-50 w-full bg-white border-b border-transparent"
    >
      <div className="demsta-container">
        <div className="flex items-center justify-between h-[74px] py-4 gap-4">
          {/* Left: Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0 group"
            onClick={() => setOpenMenu(null)}
          >
            <DemstaLogoMark className="w-7 h-7" />
            <span className="text-[26px] leading-none font-bold tracking-[-0.03em] text-[#333333]">
              Demsta
            </span>
          </Link>

          {/* Center: Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            <Link
              href="/blogs"
              className="text-[14px] font-medium text-black hover:text-[#666666] transition-colors"
              onClick={() => setOpenMenu(null)}
            >
              Articles
            </Link>

            {/* Categories Mega Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenMenu(openMenu === "categories" ? null : "categories")
                }
                className="flex items-center gap-1 text-[14px] font-medium text-black hover:text-[#666666] transition-colors cursor-pointer"
              >
                <span>Categories</span>
                <ChevronDownIcon
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === "categories" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "categories" && (
                <div className="fixed left-1/2 -translate-x-1/2 top-[72px] w-[min(1040px,calc(100vw-40px))] bg-white border border-[#ececec] rounded-[12px] p-5 z-50">
                  <div className="grid grid-cols-[200px_1fr] gap-6">
                    {/* Left category list */}
                    <div className="flex flex-col gap-1 border-r border-[#ececec] pr-4">
                      {CATEGORIES.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/blog-categories/${cat.slug}`}
                          onMouseEnter={() => setActiveCat(cat.slug)}
                          onClick={() => setOpenMenu(null)}
                          className={`flex items-center justify-between px-3 py-2 rounded-[6px] text-[14px] font-medium transition-colors ${
                            activeCat === cat.slug
                              ? "bg-[#f8f8f8] text-black"
                              : "text-[#4c4c4c] hover:bg-[#f8f8f8] hover:text-black"
                          }`}
                        >
                          <span>{cat.name}</span>
                          <ChevronRightIcon className="w-3.5 h-3.5 text-[#999999]" />
                        </Link>
                      ))}
                    </div>

                    {/* Right preview cards */}
                    <div className="grid grid-cols-3 gap-4">
                      {previewPosts.map((post) => (
                        <Link
                          key={post.slug}
                          href={`/blog-posts/${post.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className="group block"
                        >
                          <div className="relative overflow-hidden rounded-[8px] aspect-[1.45/1] bg-[#f8f8f8] mb-2.5">
                            <img
                              src={post.image}
                              alt={post.title}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <span className="absolute top-2.5 left-2.5 bg-white text-black text-[11px] font-semibold px-2 py-0.5 rounded-[4px]">
                              {post.category}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-[#666666] mb-1">
                            <span className="flex items-center gap-1">
                              <CalendarIcon className="w-3 h-3" />
                              {post.date}
                            </span>
                            <span className="text-[#d4d4d4]">|</span>
                            <span className="flex items-center gap-1">
                              <ClockIcon className="w-3 h-3" />
                              {post.readTime}
                            </span>
                          </div>
                          <h4 className="text-[14px] leading-[20px] font-semibold text-black group-hover:text-[#4c4c4c] transition-colors line-clamp-2">
                            {post.title}
                          </h4>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/about"
              className="text-[14px] font-medium text-black hover:text-[#666666] transition-colors"
              onClick={() => setOpenMenu(null)}
            >
              About
            </Link>

            <Link
              href="/contact"
              className="text-[14px] font-medium text-black hover:text-[#666666] transition-colors"
              onClick={() => setOpenMenu(null)}
            >
              Contact
            </Link>

            {/* All Pages Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenMenu(openMenu === "pages" ? null : "pages")
                }
                className="flex items-center gap-1 text-[14px] font-medium text-black hover:text-[#666666] transition-colors cursor-pointer"
              >
                <span>All Pages</span>
                <ChevronDownIcon
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === "pages" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "pages" && (
                <div className="absolute right-0 top-[42px] w-[540px] bg-white border border-[#ececec] rounded-[12px] p-6 z-50">
                  <div className="grid grid-cols-3 gap-6">
                    <div>
                      <p className="text-[12px] font-semibold text-[#999999] uppercase tracking-wider mb-3">
                        Main Pages
                      </p>
                      <ul className="space-y-2 text-[14px]">
                        {[
                          { label: "Home V1", href: "/" },
                          { label: "Articles", href: "/blogs" },
                          { label: "About", href: "/about" },
                          { label: "Contact", href: "/contact" },
                          { label: "Become a Partner", href: "/contact" },
                        ].map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="text-black hover:text-[#666666] transition-colors"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-[12px] font-semibold text-[#999999] uppercase tracking-wider mb-3">
                        Categories
                      </p>
                      <ul className="space-y-2 text-[14px]">
                        {CATEGORIES.map((cat) => (
                          <li key={cat.slug}>
                            <Link
                              href={`/blog-categories/${cat.slug}`}
                              onClick={() => setOpenMenu(null)}
                              className="text-black hover:text-[#666666] transition-colors"
                            >
                              {cat.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-[12px] font-semibold text-[#999999] uppercase tracking-wider mb-3">
                        Utility Pages
                      </p>
                      <ul className="space-y-2 text-[14px]">
                        {[
                          { label: "Privacy Policy", href: "/privacy-policy" },
                          { label: "404 Page", href: "/404" },
                          { label: "Style Guide", href: "/style-guide" },
                          { label: "Licenses", href: "/privacy-policy" },
                          { label: "Changelog", href: "/blogs" },
                        ].map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="text-black hover:text-[#666666] transition-colors"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right: Search + Subscribe */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                aria-label="Search articles"
                className="w-[210px] xl:w-[230px] h-[40px] bg-white border border-[#ececec] rounded-[6px] pl-3.5 pr-9 text-[13px] text-black placeholder:text-[#808080] focus:outline-none focus:border-black transition-colors"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#666666] hover:text-black cursor-pointer"
              >
                <SearchIcon className="w-4 h-4" />
              </button>
            </form>

            <a
              href="/#newsletter"
              className="inline-flex items-center gap-1.5 h-[40px] bg-black text-white text-[14px] font-semibold px-5 rounded-[6px] hover:bg-[#222222] transition-colors whitespace-nowrap"
            >
              <span>Subscribe</span>
              <ChevronRightIcon className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 -mr-2 text-black cursor-pointer"
          >
            {mobileOpen ? (
              <CloseIcon className="w-6 h-6" />
            ) : (
              <MenuIcon className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#ececec] bg-white px-5 py-5 space-y-5">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full h-[42px] bg-[#f8f8f8] border border-[#ececec] rounded-[6px] pl-3.5 pr-10 text-[14px] text-black placeholder:text-[#808080] focus:outline-none focus:border-black"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666666]"
            >
              <SearchIcon className="w-4 h-4" />
            </button>
          </form>

          <nav className="flex flex-col space-y-3 text-[15px] font-medium">
            <Link href="/blogs" onClick={() => setMobileOpen(false)}>
              Articles
            </Link>
            <Link href="/about" onClick={() => setMobileOpen(false)}>
              About
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)}>
              Contact
            </Link>
            <Link href="/privacy-policy" onClick={() => setMobileOpen(false)}>
              Privacy Policy
            </Link>
          </nav>

          <div className="border-t border-[#ececec] pt-4">
            <p className="text-[12px] font-semibold text-[#999999] uppercase tracking-wider mb-3">
              Categories
            </p>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/blog-categories/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="text-[14px] text-[#333333] hover:text-black py-1"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          <a
            href="/#newsletter"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-1.5 h-[44px] w-full bg-black text-white text-[14px] font-semibold rounded-[6px]"
          >
            <span>Subscribe</span>
            <ChevronRightIcon className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </header>
  );
}
