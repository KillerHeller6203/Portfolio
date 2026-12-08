import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ruxip } from "@/content/site";

function Box({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <div
      className={
        accent
          ? "rounded-lg border border-primary/30 bg-primary/10 px-3.5 py-3"
          : "rounded-lg border bg-muted/50 px-3.5 py-3"
      }
    >
      {children}
    </div>
  );
}

export function Ruxip() {
  const { architecture: a } = ruxip;

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-6 pt-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading index="01" label="Featured" title={ruxip.title} />
        <div className="flex items-center gap-6 text-[15px] font-medium">
          <a
            href={ruxip.site}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
          >
            ruxip.site <ArrowUpRight className="size-4" />
          </a>
          <Link href={ruxip.caseStudy} className="inline-flex items-center gap-1.5 hover:text-primary">
            Read the case study <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>

      <div className="mt-9 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <Card className="justify-between gap-6 p-8">
          <p className="text-[17px] leading-relaxed text-foreground/85">{ruxip.summary}</p>
          <div>
            <p className="mb-3 font-mono text-xs tracking-wider text-muted-foreground">
              HOW IT FITS TOGETHER
            </p>
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[13px]">
              <Box>
                {a.app.name}
                <br />
                <span className="text-muted-foreground">{a.app.note}</span>
              </Box>
              <ArrowRight className="size-4 text-muted-foreground" />
              <Box accent>
                {a.server.name}
                <br />
                <span className="text-muted-foreground">{a.server.note}</span>
              </Box>
              <ArrowRight className="size-4 text-muted-foreground" />
              <div className="flex flex-col gap-2">
                {a.services.map((s) => (
                  <div key={s} className="rounded-md border bg-muted/50 px-3 py-1.5">
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {ruxip.stack.map((t) => (
              <Badge key={t} variant="outline">
                {t}
              </Badge>
            ))}
          </div>
        </Card>

        <div className="flex flex-col gap-6">
          {ruxip.points.map((p) => (
            <Card key={p.title} className="gap-1.5 p-6">
              <h3 className="text-[15px] font-semibold">{p.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
