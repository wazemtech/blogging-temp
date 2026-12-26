"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRightIcon } from "./Icons";

export default function SidebarNewsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
  };

  return (
    <div className="border border-[#ececec] rounded-[12px] p-5 bg-white">
      <h3 className="text-[16px] font-semibold text-black mb-1.5">
        Newsletter:
      </h3>
      <p className="text-[13px] leading-[20px] text-[#666666] mb-4">
        Join our growing community and receive the latest articles, insights.
      </p>

      {done ? (
        <div className="bg-[#f8f8f8] border border-[#ececec] rounded-[6px] px-3.5 py-3 text-[13px] text-black">
          Subscribed! Thank you for joining.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2.5">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full h-[42px] bg-[#f8f8f8] rounded-[6px] px-3.5 text-[13px] text-black placeholder:text-[#808080] focus:outline-none focus:ring-1 focus:ring-black"
          />
          <button
            type="submit"
            className="w-full h-[42px] bg-black text-white rounded-[6px] text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#222222] transition-colors cursor-pointer"
          >
            <span>Subscribe</span>
            <ChevronRightIcon className="w-3.5 h-3.5" />
          </button>
        </form>
      )}

      <p className="text-[11px] text-[#808080] mt-3">
        No spam ever. Read our{" "}
        <Link href="/privacy-policy" className="underline text-black">
          Privacy Policy
        </Link>
      </p>
    </div>
  );
}
