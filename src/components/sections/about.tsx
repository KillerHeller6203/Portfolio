import Image from "next/image";

import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { about, site } from "@/content/site";

export function About() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-6xl scroll-mt-20 gap-10 px-6 pt-28 lg:grid-cols-[320px_1fr] lg:gap-16"
    >
      <div className="flex flex-col gap-8">
        <SectionHeading index="05" label="About" title="A bit about me." />
        <Image
          src={about.photo}
          alt={site.name}
          width={447}
          height={447}
          className="size-40 rounded-full border-4 border-card object-cover shadow-lg lg:size-56"
        />
      </div>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4 text-[17px] leading-relaxed text-muted-foreground">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <Card className="grid gap-0 overflow-hidden sm:grid-cols-2">
          {about.facts.map((f, i) => (
            <div
              key={f.label}
              className={`p-5 ${i % 2 === 0 ? "sm:border-r" : ""} ${i < 2 ? "border-b" : i === 2 ? "border-b sm:border-b-0" : ""}`}
            >
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {f.label}
              </p>
              <p className="mt-1 font-medium">{f.value}</p>
            </div>
          ))}
        </Card>
      </div>
    </section>
  );
}
