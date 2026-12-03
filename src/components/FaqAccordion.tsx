"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "How does pay-as-you-store work?",
    a: "You bring your produce in crates or packages to our solar-powered cold room and pay only for the space or quota you use. There is no need to buy or maintain your own equipment.",
  },
  {
    q: "What happens if there is no grid electricity or it rains?",
    a: "Our cold rooms are powered by solar panels paired with energy storage and thick insulated walls, so temperatures stay steady day and night without relying on NEPA or diesel generators.",
  },
  {
    q: "Can you build a cold room at my farm or business, or build a cold van?",
    a: "Yes. Alongside shared storage and our delivery fleet, we design and build custom solar-powered cold rooms on your site and convert or build refrigerated vans for your business.",
  },
  {
    q: "How is pricing calculated?",
    a: "Pricing depends on what you are storing or moving, quantity, temperature range, and distance or duration. Send an enquiry and our team will share a clear quote before you commit.",
  },
  {
    q: "Do you handle medicines, vaccines, and health products?",
    a: "Yes, we provide temperature-controlled storage and transport for health products. Our team confirms exact temperature requirements and handling details with you directly on WhatsApp.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className="rounded-2xl border border-ink/15 bg-warm"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-ink"
            >
              <span>{item.q}</span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mint text-base font-semibold text-ink"
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-ink/10 px-5 py-4 text-sm leading-relaxed text-muted sm:text-base">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
