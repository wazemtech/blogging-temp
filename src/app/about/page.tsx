import React from "react";
import Link from "next/link";
import { ChevronRightIcon } from "@/components/Icons";

export const metadata = {
  title: "About — Demsta",
  description:
    "We connect readers with latest inspiring stories, meaningful ideas, and fresh perspectives.",
};

export default function AboutPage() {
  return (
    <section className="demsta-container mt-[56px] md:mt-[84px]">
      <div className="max-w-[780px] mx-auto text-center mb-16">
        <span className="inline-block text-[12px] font-semibold uppercase tracking-wider text-[#666666] mb-3">
          About Demsta
        </span>
        <h1 className="text-[34px] sm:text-[44px] leading-[1.15] font-bold tracking-[-0.03em] text-black mb-5">
          Stories built for curious modern readers
        </h1>
        <p className="text-[16px] leading-[26px] text-[#666666]">
          We connect readers with inspiring stories, meaningful ideas, and fresh
          perspectives across technology, travel, culture, food, environment,
          and everyday lifestyle.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {[
          { number: "49+", label: "Published editorial stories" },
          { number: "6", label: "Core curated categories" },
          { number: "120K+", label: "Monthly engaged readers" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="border border-[#ececec] rounded-[12px] p-8 text-center"
          >
            <p className="text-[36px] font-bold tracking-[-0.03em] text-black mb-1">
              {stat.number}
            </p>
            <p className="text-[14px] text-[#666666]">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="max-w-[720px] mx-auto demsta-richtext">
        <h2>Our Editorial Mission</h2>
        <p>
          In a world overflowing with noise, Demsta is designed as a calm,
          minimal reading space where ideas have room to breathe. Every story is
          crafted to be clear, thoughtful, and worth your time.
        </p>
        <p>
          Whether you are here to discover emerging technology trends, explore
          new cities through local cuisine, or build simple habits that improve
          everyday life, you will always find something worth thinking about.
        </p>
        <div className="pt-6">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 bg-black text-white text-[14px] font-semibold px-6 py-3 rounded-[6px] hover:bg-[#222222] transition-colors"
          >
            <span>Explore all articles</span>
            <ChevronRightIcon className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
