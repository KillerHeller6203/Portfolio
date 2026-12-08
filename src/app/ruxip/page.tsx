import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { RuxipDemo } from "@/components/ruxip/ruxip-demo";
import { Contact, Footer } from "@/components/sections/contact";
import { Navbar } from "@/components/sections/navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { caseStudy, ruxip, site } from "@/content/site";

export const metadata: Metadata = {
  title: `Ruxip case study — ${site.name}`,
  description: caseStudy.intro,
};

export default function RuxipCaseStudy() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden">
          <div aria-hidden className="bg-grid absolute inset-x-0 top-0 h-[700px]" />
          <div className="relative mx-auto max-w-6xl px-6 pt-14">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" /> Back to portfolio
            </Link>

            <p className="mt-10 font-mono text-sm font-medium text-primary">Case study</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{ruxip.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              {caseStudy.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {caseStudy.links.map((l) => (
                <Button key={l.href} asChild size="lg">
                  <a href={l.href} target="_blank" rel="noreferrer">
                    {l.label} <ArrowUpRight />
                  </a>
                </Button>
              ))}
            </div>

            <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-3">
              <div className="bg-card p-5">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Role
                </dt>
                <dd className="mt-1 font-medium">{caseStudy.role}</dd>
              </div>
              <div className="bg-card p-5">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Status
                </dt>
                <dd className="mt-1 font-medium">Live, taking real payments</dd>
              </div>
              <div className="bg-card p-5">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Tests
                </dt>
                <dd className="mt-1 font-medium">860+ automated tests</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Demo: a real video if you add one, otherwise the animated agent demo */}
        <section aria-label="Demo" className="mx-auto max-w-6xl px-6 pt-14">
          <Card className="items-center overflow-hidden bg-muted/40 px-6 py-12">
            {ruxip.video ? (
              <video
                src={ruxip.video}
                controls
                autoPlay
                muted
                loop
                playsInline
                className="w-full max-w-4xl rounded-lg border"
              />
            ) : (
              <div className="w-full max-w-[760px]">
                <RuxipDemo />
              </div>
            )}
            <p className="mt-6 text-center text-sm text-muted-foreground">
              The same demo that plays on ruxip.site: ask in plain English → review the plan → approve → it runs, with undo.
            </p>
          </Card>
        </section>

        <div className="mx-auto flex max-w-6xl flex-col px-6 pt-8">
          {caseStudy.sections.map((s, i) => (
            <section
              key={s.title}
              className="grid gap-4 border-b py-12 last:border-b-0 lg:grid-cols-[320px_1fr] lg:gap-16"
            >
              <h2 className="text-2xl font-semibold tracking-tight">
                <span className="mr-3 font-mono text-sm text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.title}
              </h2>
              <div className="flex max-w-3xl flex-col gap-4 text-[17px] leading-relaxed text-muted-foreground">
                {s.body.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </section>
          ))}

          <section className="grid gap-4 py-12 lg:grid-cols-[320px_1fr] lg:gap-16">
            <h2 className="text-2xl font-semibold tracking-tight">
              <span className="mr-3 font-mono text-sm text-primary">
                {String(caseStudy.sections.length + 1).padStart(2, "0")}
              </span>
              Tech stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                ...ruxip.stack,
                "Inno Setup",
                "Render",
                "Vercel",
                "Cloudflare",
                "GitHub Actions",
                "Vitest",
              ].map((t) => (
                <Badge key={t} variant="outline" className="text-[13px]">
                  {t}
                </Badge>
              ))}
            </div>
          </section>
        </div>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
