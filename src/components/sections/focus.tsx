import { Card } from "@/components/ui/card";
import { focusAreas } from "@/content/site";

export function Focus() {
  return (
    <section aria-label="What I do" className="mx-auto max-w-6xl px-6">
      <div className="grid gap-5 md:grid-cols-3">
        {focusAreas.map((area) => (
          <Card key={area.label} className="gap-2 p-6">
            <p className="font-mono text-[13px] font-medium text-primary">{area.label}</p>
            <h3 className="text-lg font-semibold">{area.title}</h3>
            <p className="text-[15px] leading-relaxed text-muted-foreground">{area.text}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
