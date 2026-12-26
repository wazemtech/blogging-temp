import React from "react";

export const metadata = {
  title: "Privacy Policy — Demsta",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="demsta-container mt-[56px] md:mt-[84px]">
      <div className="max-w-[720px] mx-auto demsta-richtext">
        <h1 className="text-[34px] sm:text-[42px] leading-[1.18] font-bold tracking-[-0.03em] text-black mb-6">
          Privacy Policy
        </h1>
        <p>Last updated: August 23, 2026</p>
        <h3>1. Information We Collect</h3>
        <p>
          When you subscribe to our newsletter or reach out through our contact
          form, we may collect your name and email address to deliver requested
          updates and responses.
        </p>
        <h3>2. How We Use Information</h3>
        <p>
          We use collected information solely to share new articles, improve our
          editorial content, and respond to reader inquiries. We never sell or
          rent your personal data to third parties.
        </p>
        <h3>3. Cookies & Analytics</h3>
        <p>
          Demsta uses minimal essential preferences to keep browsing fast and
          consistent across devices.
        </p>
      </div>
    </section>
  );
}
