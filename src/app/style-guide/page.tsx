import React from "react";

export const metadata = {
  title: "Style Guide — Demsta",
};

export default function StyleGuidePage() {
  const swatches = [
    { name: "Primary Black", hex: "#000000", bg: "bg-black", text: "text-white" },
    { name: "Dark 800", hex: "#333333", bg: "bg-[#333333]", text: "text-white" },
    { name: "Dark 600", hex: "#666666", bg: "bg-[#666666]", text: "text-white" },
    { name: "Dark Input", hex: "#202020", bg: "bg-[#202020]", text: "text-white" },
    { name: "Surface BG", hex: "#f8f8f8", bg: "bg-[#f8f8f8]", text: "text-black" },
    { name: "Border Color", hex: "#ececec", bg: "bg-[#ececec]", text: "text-black" },
  ];

  return (
    <section className="demsta-container mt-[56px] md:mt-[84px] space-y-14">
      <div>
        <h1 className="text-[36px] md:text-[48px] font-bold tracking-[-0.025em] text-black mb-3">
          Style Guide
        </h1>
        <p className="text-[15px] text-[#666666]">
          Core colors, typography scale, and UI tokens used across Demsta.
        </p>
      </div>

      <div>
        <h2 className="text-[20px] font-bold tracking-[-0.03em] mb-5">Colors</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {swatches.map((s) => (
            <div
              key={s.hex}
              className="border border-[#ececec] rounded-[12px] overflow-hidden"
            >
              <div className={`h-24 ${s.bg} flex items-end p-3 ${s.text}`}>
                <span className="text-[12px] font-mono">{s.hex}</span>
              </div>
              <div className="p-3 bg-white">
                <p className="text-[13px] font-semibold text-black">{s.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-[20px] font-bold tracking-[-0.03em] mb-5">
          Typography (Inter)
        </h2>
        <p className="text-[48px] leading-[56px] font-bold tracking-[-0.025em]">
          Heading 1 — 48px Bold
        </p>
        <p className="text-[36px] leading-[43px] font-semibold tracking-[-0.03em]">
          Newsletter Title — 36px Semibold
        </p>
        <p className="text-[32px] leading-[44px] font-semibold tracking-[-0.03em]">
          Single Post H1 — 32px Semibold
        </p>
        <p className="text-[20px] leading-[28px] font-bold tracking-[-0.03em]">
          Section Heading — 20px Bold
        </p>
        <p className="text-[16px] leading-[24px] font-semibold tracking-[-0.02em]">
          Card Title — 16px Semibold
        </p>
        <p className="text-[14px] leading-[20px] text-[#666666]">
          Body Base — 14px Regular
        </p>
      </div>
    </section>
  );
}
