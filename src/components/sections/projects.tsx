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

function ProjectLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary"
    >
      {children}
      <ArrowUpRight className="size-3.5" />
    </a>
  );
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-6 pt-28">
      <SectionHeading index="02" label="Projects" title="More things I've built." />
      <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Card
            key={p.name}
            className="overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-muted-foreground/40 hover:shadow-lg"
          >
            <div className="relative flex h-36 items-center justify-center border-b bg-muted/40">
              <Visual visual={p.visual} />
              <Badge variant="outline" className="absolute left-4 top-4">
                {p.category}
              </Badge>
            </div>
            <div className="flex flex-1 flex-col gap-2.5 p-6">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {p.tags.map((t) => (
                  <Badge key={t} variant="secondary">
                    {t}
                  </Badge>
                ))}
              </div>
              <div className="mt-auto flex gap-5 pt-4">
                {p.live && <ProjectLink href={p.live}>Live demo</ProjectLink>}
                {p.code && <ProjectLink href={p.code}>Code</ProjectLink>}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
