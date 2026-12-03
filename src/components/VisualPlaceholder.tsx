export function VisualPlaceholder({
  kind,
  caption,
}: {
  kind: "hero" | "cold-room" | "van" | "solar" | "produce";
  caption: string;
}) {
  return (
    <figure className="overflow-hidden rounded-3xl border border-ink/10 bg-mint">
      <div className="relative flex aspect-[16/10] w-full items-center justify-center bg-gradient-to-br from-mint via-warm to-frost/60 p-6">
        {kind === "hero" && (
          <svg
            viewBox="0 0 320 200"
            className="h-full w-full max-w-[300px]"
            role="img"
            aria-label={caption}
          >
            {/* Solar panel roof + cold room + fresh produce crates */}
            <rect x="40" y="68" width="160" height="96" rx="12" fill="#E6F4EA" stroke="#12281C" strokeWidth="2.5" />
            <polygon points="34,68 120,30 206,68" fill="#6DB57F" stroke="#12281C" strokeWidth="2.5" />
            <line x1="78" y1="49" x2="162" y2="49" stroke="#12281C" strokeWidth="1.5" opacity="0.5" />
            <rect x="64" y="92" width="44" height="72" rx="6" fill="#DCEFF5" stroke="#12281C" strokeWidth="2" />
            <circle cx="152" cy="112" r="22" fill="#6DB57F" opacity="0.35" />
            <rect x="218" y="114" width="66" height="50" rx="8" fill="#FCFBF7" stroke="#12281C" strokeWidth="2" />
            <circle cx="236" cy="108" r="10" fill="#6DB57F" stroke="#12281C" strokeWidth="2" />
            <circle cx="256" cy="105" r="11" fill="#6DB57F" stroke="#12281C" strokeWidth="2" />
            <circle cx="268" cy="112" r="9" fill="#6DB57F" stroke="#12281C" strokeWidth="2" />
          </svg>
        )}

        {kind === "cold-room" && (
          <svg
            viewBox="0 0 280 170"
            className="h-full w-full max-w-[260px]"
            role="img"
            aria-label={caption}
          >
            <rect x="30" y="25" width="220" height="120" rx="14" fill="#FCFBF7" stroke="#12281C" strokeWidth="2.5" />
            <rect x="52" y="48" width="54" height="74" rx="6" fill="#DCEFF5" stroke="#12281C" strokeWidth="2" />
            <rect x="122" y="54" width="104" height="22" rx="5" fill="#E6F4EA" stroke="#12281C" strokeWidth="1.5" />
            <rect x="122" y="84" width="104" height="22" rx="5" fill="#E6F4EA" stroke="#12281C" strokeWidth="1.5" />
            <rect x="122" y="114" width="104" height="22" rx="5" fill="#6DB57F" stroke="#12281C" strokeWidth="1.5" />
          </svg>
        )}

        {kind === "van" && (
          <svg
            viewBox="0 0 280 170"
            className="h-full w-full max-w-[260px]"
            role="img"
            aria-label={caption}
          >
            <rect x="32" y="45" width="142" height="78" rx="10" fill="#DCEFF5" stroke="#12281C" strokeWidth="2.5" />
            <path d="M174 68 H222 L242 94 V123 H174 Z" fill="#E6F4EA" stroke="#12281C" strokeWidth="2.5" />
            <circle cx="80" cy="128" r="16" fill="#6DB57F" stroke="#12281C" strokeWidth="2.5" />
            <circle cx="210" cy="128" r="16" fill="#6DB57F" stroke="#12281C" strokeWidth="2.5" />
          </svg>
        )}

        {kind === "solar" && (
          <svg
            viewBox="0 0 280 170"
            className="h-full w-full max-w-[260px]"
            role="img"
            aria-label={caption}
          >
            <circle cx="216" cy="44" r="22" fill="#6DB57F" opacity="0.45" />
            <polygon points="48,125 94,58 214,58 176,125" fill="#E6F4EA" stroke="#12281C" strokeWidth="2.5" />
            <line x1="112" y1="58" x2="80" y2="125" stroke="#12281C" strokeWidth="1.5" />
            <line x1="154" y1="58" x2="122" y2="125" stroke="#12281C" strokeWidth="1.5" />
            <line x1="72" y1="90" x2="196" y2="90" stroke="#12281C" strokeWidth="1.5" />
          </svg>
        )}

        {kind === "produce" && (
          <svg
            viewBox="0 0 280 170"
            className="h-full w-full max-w-[260px]"
            role="img"
            aria-label={caption}
          >
            <rect x="65" y="78" width="150" height="62" rx="10" fill="#FCFBF7" stroke="#12281C" strokeWidth="2.5" />
            <circle cx="105" cy="68" r="20" fill="#6DB57F" stroke="#12281C" strokeWidth="2" />
            <circle cx="142" cy="60" r="22" fill="#E6F4EA" stroke="#12281C" strokeWidth="2" />
            <circle cx="176" cy="68" r="19" fill="#6DB57F" stroke="#12281C" strokeWidth="2" />
          </svg>
        )}
      </div>
      <figcaption className="border-t border-ink/10 bg-warm px-4 py-2.5 text-xs text-muted">
        Demo placeholder visual — {caption}
      </figcaption>
    </figure>
  );
}
