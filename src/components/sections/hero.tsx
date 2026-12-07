import { ArrowUpRight, Check, Circle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { site } from "@/content/site";

const plan = [
  { done: true, action: "list_files", detail: "Downloads/*.pdf", note: "→ 14 found" },
  { done: true, action: "create_folder", detail: "Documents\\PDFs" },
  { done: false, action: "move_files", detail: "14 → Documents\\PDFs" },
];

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
            {site.headline.main}{" "}
            <span className="text-primary">{site.headline.accent}</span>
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
            {site.summary}
          </p>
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

        {/* Ruxip agent window — shows what the product does at a glance */}
        <Card className="overflow-hidden shadow-2xl shadow-black/20" aria-label="Ruxip agent preview">
          <div className="flex items-center gap-2 border-b bg-muted/50 px-4 py-3">
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="ml-2 font-mono text-xs text-muted-foreground">ruxip — agent</span>
          </div>
          <div className="flex flex-col gap-3.5 p-5 text-sm">
            <div className="max-w-[340px] self-end rounded-xl rounded-br-sm bg-foreground px-4 py-2.5 text-background">
              Move all PDFs from Downloads into Documents\PDFs
            </div>
            <div className="flex flex-col gap-2.5 rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold">Plan · 3 actions</span>
                <Badge variant="accent">Needs approval</Badge>
              </div>
              <ul className="space-y-1.5 font-mono text-[13px] text-muted-foreground">
                {plan.map((step) => (
                  <li key={step.action} className="flex items-center gap-2">
                    {step.done ? (
                      <Check className="size-3.5 text-primary" />
                    ) : (
                      <Circle className="size-3.5" />
                    )}
                    <span className="text-foreground">{step.action}</span>
                    <span className="truncate">{step.detail}</span>
                    {step.note && <span className="hidden opacity-70 sm:inline">{step.note}</span>}
                  </li>
                ))}
              </ul>
              <div className="mt-1 flex gap-2">
                <Button size="sm" variant="accent" tabIndex={-1}>
                  Approve &amp; run
                </Button>
                <Button size="sm" variant="outline" tabIndex={-1}>
                  Edit plan
                </Button>
              </div>
            </div>
            <p className="font-mono text-[13px] text-muted-foreground">
              ruxip&gt;{" "}
              <span className="inline-block h-[15px] w-[7px] animate-blink bg-primary align-[-3px]" />
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
