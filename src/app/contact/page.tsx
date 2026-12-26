"use client";

import React, { useState } from "react";
import { ChevronRightIcon } from "@/components/Icons";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="demsta-container mt-[56px] md:mt-[84px]">
      <div className="max-w-[680px] mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-[12px] font-semibold uppercase tracking-wider text-[#666666] mb-3">
            Contact
          </span>
          <h1 className="text-[34px] sm:text-[44px] leading-[1.15] font-bold tracking-[-0.03em] text-black mb-4">
            Get in touch with us
          </h1>
          <p className="text-[15px] leading-[24px] text-[#666666]">
            Have a story idea, feedback, or partnership inquiry? Drop us a note
            and our editorial team will respond soon.
          </p>
        </div>

        <div className="border border-[#ececec] rounded-[12px] p-6 sm:p-10 bg-white">
          {sent ? (
            <div className="text-center py-8">
              <h2 className="text-[20px] font-semibold text-black mb-2">
                Message received!
              </h2>
              <p className="text-[14px] text-[#666666] mb-6">
                Thank you for reaching out. We&apos;ll get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="text-[13px] font-semibold text-black underline underline-offset-4 cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[13px] font-medium text-black mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full h-[44px] bg-[#f8f8f8] rounded-[6px] px-3.5 text-[14px] text-black placeholder:text-[#808080] focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-black mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full h-[44px] bg-[#f8f8f8] rounded-[6px] px-3.5 text-[14px] text-black placeholder:text-[#808080] focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-black mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  placeholder="How can we help?"
                  className="w-full h-[44px] bg-[#f8f8f8] rounded-[6px] px-3.5 text-[14px] text-black placeholder:text-[#808080] focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>

              <div>
                <label className="block text-[13px] font-medium text-black mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  placeholder="Write your message here..."
                  className="w-full bg-[#f8f8f8] rounded-[6px] p-3.5 text-[14px] text-black placeholder:text-[#808080] focus:outline-none focus:ring-1 focus:ring-black resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto h-[44px] px-7 bg-black text-white text-[14px] font-semibold rounded-[6px] hover:bg-[#222222] transition-colors cursor-pointer"
              >
                <span>Send Message</span>
                <ChevronRightIcon className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
