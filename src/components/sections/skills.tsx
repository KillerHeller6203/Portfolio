import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { skills } from "@/content/site";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-6 pt-28">
      <SectionHeading index="03" label="Skills" title="What I work with." />
      <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s) => (
          <Card key={s.group} className="gap-3.5 p-5">
            <h3 className="font-mono text-[13px] font-medium text-primary">{s.group}</h3>
            <div className="flex flex-wrap gap-1.5">
              {s.items.map((item) => (
                <Badge key={item} variant="outline" className="text-[13px]">
                  {item}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
