import React from "react";
import Link from "next/link";
import { ChevronRightIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="demsta-container mt-[90px] md:mt-[120px] text-center max-w-[540px] mx-auto">
      <p className="text-[72px] leading-none font-bold tracking-[-0.04em] text-black mb-4">
        404
      </p>
      <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-black mb-3">
        Page not found
      </h1>
      <p className="text-[14px] leading-[22px] text-[#666666] mb-8">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 h-[42px] px-6 bg-black text-white text-[14px] font-semibold rounded-[6px] hover:bg-[#222222] transition-colors"
      >
        <span>Back to home</span>
        <ChevronRightIcon className="w-3.5 h-3.5" />
      </Link>
    </section>
  );
}
