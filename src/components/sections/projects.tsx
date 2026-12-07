import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { projects, type Project } from "@/content/site";

function Visual({ visual }: { visual: Project["visual"] }) {
  if (visual.kind === "bars") {
    const bars = [
      { label: "vector", h: "h-10", cls: "bg-border" },
      { label: "rerank", h: "h-16", cls: "bg-primary" },
      { label: "HyDE", h: "h-13", cls: "bg-muted-foreground/40" },
    ];
    return (
      <div className="flex items-end gap-4 pb-7 font-mono text-[11px] text-muted-foreground">
        {bars.map((b) => (
          <div key={b.label} className="flex flex-col items-center gap-1.5">
            <div className={`w-9 rounded ${b.h} ${b.cls}`} />
            {b.label}
          </div>
        ))}
      </div>
    );
  }
  const [a, b, c] = visual.steps;
  return (
    <div className="flex items-center gap-2.5 font-mono text-[13px]">
      <span className="rounded-md border bg-card px-2.5 py-1.5">{a}</span>→
      <span className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1.5">{b}</span>→
      <span className="rounded-md border bg-card px-2.5 py-1.5">{c}</span>
    </div>
  );
}

export function Projects() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-28">
      <SectionHeading index="02" label="More work" title="AI systems, measured." />
      <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <a key={p.name} href={p.href} target="_blank" rel="noreferrer" className="group">
            <Card className="h-full overflow-hidden transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-muted-foreground/40 group-hover:shadow-lg">
              <div className="flex h-36 items-center justify-center border-b bg-muted/40">
                <Visual visual={p.visual} />
              </div>
              <div className="flex flex-1 flex-col gap-2.5 p-6">
                <h3 className="flex items-center justify-between text-lg font-semibold">
                  {p.name}
                  <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-primary" />
                </h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="outline">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </a>
        ))}
      </div>
    </section>
  );
}
