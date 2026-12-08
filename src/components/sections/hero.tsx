import { ArrowUpRight } from "lucide-react";

import { AgentPreview } from "@/components/agent-preview";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

const socials = [
  { label: "GitHub", href: site.links.github },
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "LeetCode", href: site.links.leetcode },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-x-0 top-0 h-[900px]" />
      <div
        aria-hidden
        className="absolute left-1/2 top-[-380px] h-[720px] w-[1040px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--primary)_14%,transparent),transparent)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-20 lg:grid-cols-[1fr_480px] lg:pt-28">
        <div className="flex flex-col gap-6">
          <Badge variant="outline" className="gap-2 px-3 py-1 text-[13px]">
            <span className="size-1.5 rounded-full bg-primary" />
            {site.availability}
          </Badge>
          <h1 className="text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-[54px]">
            {site.headline.intro}
            <br />
            {site.headline.main} <span className="text-primary">{site.headline.accent}</span>
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">{site.summary}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#work">See my work</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#contact">Contact me</a>
            </Button>
          </div>
          <div className="flex gap-6 font-mono text-[13px]">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
              >
                {s.label}
                <ArrowUpRight className="size-3.5" />
              </a>
            ))}
          </div>
        </div>

        <AgentPreview />
      </div>
    </section>
  );
}
