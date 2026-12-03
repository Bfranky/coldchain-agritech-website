import Link from "next/link";
import { buildWhatsAppUrl, COMPANY_CONFIG } from "@/lib/config";

export function FloatingActions() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${COMPANY_CONFIG.name}, I would like to ask about solar cold storage or cooling logistics.`
  );

  return (
    <>
      {/* Floating WhatsApp button (desktop & tablet) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-20 right-4 z-30 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-leaf px-4 py-2.5 text-sm font-semibold text-ink shadow-md ring-1 ring-ink/15 transition-transform hover:scale-[1.02] sm:bottom-6 sm:right-6"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        <span>WhatsApp</span>
      </a>

      {/* Sticky mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/15 bg-warm/95 px-4 py-2.5 backdrop-blur sm:hidden">
        <Link
          href="/#quote"
          className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-leaf text-base font-semibold text-ink"
        >
          Get a Quote
        </Link>
      </div>
    </>
  );
}
