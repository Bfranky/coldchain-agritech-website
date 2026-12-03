import Image from "next/image";

const IMAGE_MAP: Record<
  "hero" | "cold-room" | "van" | "solar" | "produce",
  string
> = {
  hero: "/images/hero-solar-hub.jpg",
  produce: "/images/farmers-produce.jpg",
  van: "/images/cooling-van.jpg",
  "cold-room": "/images/health-pharma.jpg",
  solar: "/images/solar-panels.jpg",
};

export function VisualPlaceholder({
  kind,
  caption,
}: {
  kind: "hero" | "cold-room" | "van" | "solar" | "produce";
  caption: string;
}) {
  const src = IMAGE_MAP[kind];

  return (
    <figure className="group overflow-hidden rounded-3xl border border-ink/10 bg-mint shadow-sm transition-shadow duration-300 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-mint">
        <Image
          src={src}
          alt={caption}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <figcaption className="border-t border-ink/10 bg-warm px-4 py-2.5 text-xs font-medium text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
