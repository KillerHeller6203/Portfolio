import { SectionHeading } from "@/components/section-heading";
import { education, experience } from "@/content/site";
import { cn } from "@/lib/utils";

function Dot({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute -left-[42px] top-1.5 size-[11px] rounded-full ring-4",
        active ? "bg-primary ring-primary/15" : "bg-border ring-muted"
      )}
    />
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto mt-24 grid max-w-6xl gap-10 px-6 lg:grid-cols-[320px_1fr] lg:gap-16"
    >
      <SectionHeading index="04" label="Experience" title="Where I've shipped." />

      <ol className="flex flex-col gap-12 border-l pl-9">
        {experience.map((job) => (
          <li key={job.company} className="relative">
            <Dot active={job.current} />
            <p className="font-mono text-[13px] text-muted-foreground">{job.period}</p>
            <h3 className="mt-1.5 text-xl font-semibold">
              {job.role} · {job.company}
            </h3>

            {job.highlights && (
              <div className="mt-5 grid max-w-2xl gap-3 sm:grid-cols-3">
                {job.highlights.map((h) => (
                  <div key={h.label} className="rounded-lg border bg-card px-4 py-3">
                    <p className="text-2xl font-bold tracking-tight text-primary">{h.value}</p>
                    <p className="mt-0.5 text-[13px] leading-snug text-muted-foreground">
                      {h.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <ul className="mt-5 flex max-w-2xl flex-col gap-3">
              {job.bullets.map((b) => (
                <li key={b.slice(0, 32)} className="flex gap-3 leading-relaxed text-muted-foreground">
                  <span aria-hidden className="mt-[11px] size-1 shrink-0 rounded-full bg-primary" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
        <li className="relative">
          <Dot active={false} />
          <p className="font-mono text-[13px] text-muted-foreground">{education.period}</p>
          <h3 className="mt-1.5 text-xl font-semibold">
            {education.degree} · {education.school}
          </h3>
          <p className="mt-2 text-muted-foreground">{education.detail}</p>
        </li>
      </ol>
    </section>
  );
}
