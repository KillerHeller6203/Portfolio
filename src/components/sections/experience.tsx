import { SectionHeading } from "@/components/section-heading";
import { education, experience } from "@/content/site";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto grid max-w-6xl scroll-mt-20 gap-10 px-6 pt-24 lg:grid-cols-[320px_1fr] lg:gap-16"
    >
      <SectionHeading index="03" label="Experience" title="Where I've shipped." />

      <ol className="flex flex-col gap-9 border-l pl-9">
        {experience.map((job) => (
          <li key={job.company} className="relative">
            <span
              aria-hidden
              className={cn(
                "absolute -left-[42px] top-1.5 size-[11px] rounded-full ring-4",
                job.current ? "bg-primary ring-primary/15" : "bg-border ring-muted"
              )}
            />
            <p className="font-mono text-[13px] text-muted-foreground">{job.period}</p>
            <h3 className="mt-1.5 text-xl font-semibold">
              {job.role} · {job.company}
            </h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">{job.text}</p>
          </li>
        ))}
        <li className="relative">
          <span
            aria-hidden
            className="absolute -left-[42px] top-1.5 size-[11px] rounded-full bg-border ring-4 ring-muted"
          />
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
