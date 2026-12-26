"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/posts";
import { DemstaLogoMark, ChevronRightIcon } from "./Icons";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="mt-[100px] md:mt-[150px] bg-black text-white pt-[72px] md:pt-[80px] pb-[28px]">
      <div className="demsta-container">
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-10 pb-[60px] border-b border-white/15">
          {/* Left Brand + Newsletter */}
          <div className="max-w-[390px] shrink-0">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <DemstaLogoMark className="w-7 h-7" invert />
              <span className="text-[26px] leading-none font-bold tracking-[-0.03em] text-white">
                Demsta
              </span>
            </Link>

            <p className="text-[14px] leading-[22px] text-[#b3b3b3] mb-8">
              We connect readers with latest inspiring stories, meaningful ideas,
              and fresh perspectives.
            </p>

            <p className="text-[14px] font-semibold text-white mb-1.5">
              Stay updated with us:
            </p>
            <p className="text-[13px] leading-[20px] text-[#999999] mb-4">
              Join our growing community and receive the latest articles,
              insights
            </p>

            {subscribed ? (
              <div className="bg-[#202020] border border-white/15 rounded-[6px] px-4 py-3 text-[13px] text-white mb-3">
                Thank you for subscribing! Check your inbox for new stories.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="relative flex items-center bg-[#202020] rounded-[6px] p-1.5 mb-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address"
                  className="flex-1 bg-transparent text-white placeholder:text-[#808080] text-[13px] px-3 py-2 focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 bg-white text-black text-[12px] font-medium px-3.5 py-2 rounded-[4px] hover:bg-[#e5e5e5] transition-colors shrink-0 cursor-pointer"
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

          {/* Right 4 Link Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 lg:gap-12 flex-1 lg:max-w-[740px]">
            {/* Col 1 */}
            <div>
              <h3 className="text-[14px] font-semibold text-white mb-5">
                Main Pages
              </h3>
              <ul className="space-y-3 text-[14px] text-[#b3b3b3]">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home V1
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home V2
                  </Link>
                </li>
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home V3
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    About V1
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    About V2
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    About V3
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 2 */}
            <div>
              <h3 className="text-[14px] font-semibold text-white mb-5">
                Main Pages
              </h3>
              <ul className="space-y-3 text-[14px] text-[#b3b3b3]">
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact V1
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact V2
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact V3
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Become a Partner
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3 */}
            <div>
              <h3 className="text-[14px] font-semibold text-white mb-5">
                Categories
              </h3>
              <ul className="space-y-3 text-[14px] text-[#b3b3b3]">
                {CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/blog-categories/${cat.slug}`}
                      className="hover:text-white transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4 */}
            <div>
              <h3 className="text-[14px] font-semibold text-white mb-5">
                Utility pages
              </h3>
              <ul className="space-y-3 text-[14px] text-[#b3b3b3]">
                <li>
                  <Link
                    href="/privacy-policy"
                    className="hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/404"
                    className="hover:text-white transition-colors"
                  >
                    Protected page
                  </Link>
                </li>
                <li>
                  <Link
                    href="/404"
                    className="hover:text-white transition-colors"
                  >
                    404 page
                  </Link>
                </li>
                <li>
                  <Link
                    href="/style-guide"
                    className="hover:text-white transition-colors"
                  >
                    Style Guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="hover:text-white transition-colors"
                  >
                    Licenses
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blogs"
                    className="hover:text-white transition-colors"
                  >
                    Changelog
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#999999]">
          <p>
            Design by{" "}
            <span className="text-white font-medium">Metaflow</span>
          </p>
          <p>Copyright @Demsta. All Rights Reserved</p>
          <p>
            Powered by{" "}
            <span className="text-white font-medium">Next.js</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
