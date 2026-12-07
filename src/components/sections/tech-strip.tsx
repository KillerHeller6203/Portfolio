import { tech } from "@/content/site";

export function TechStrip() {
  // The list is drawn twice so the scroll loops without a gap.
  const items = [...tech, ...tech];

  return (
    <section
      aria-label="Technologies I use"
      className="mt-24 overflow-hidden border-y bg-muted/30 py-5"
    >
      <div className="flex w-max animate-marquee gap-9 font-mono text-base text-muted-foreground">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-9" aria-hidden={i >= tech.length}>
            {t}
            <span className="text-border">/</span>
          </span>
        ))}
      </div>
    </section>
  );
}
