import { Check, Circle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const plan = [
  { done: true, action: "list_files", detail: "Downloads/*.pdf", note: "→ 14 found" },
  { done: true, action: "create_folder", detail: "Documents\\PDFs" },
  { done: false, action: "move_files", detail: "14 → Documents\\PDFs" },
];

// A still preview of the Ruxip agent: request → plan → approval.
export function AgentPreview() {
  return (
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
  );
}
