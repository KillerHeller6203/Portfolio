"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Check, Folder, Undo2 } from "lucide-react";

import { cn } from "@/lib/utils";

// The same demo that plays on ruxip.site, in this site's colours.
// Real requests Ruxip handles today, played in a loop.

type Step = { risk: "LOW" | "MEDIUM"; text: string };
type Scene = { ask: string; plan: Step[]; done: string; extra: "tidy" | "battery" | "schedule" };

const scenes: Scene[] = [
  {
    ask: "Dark mode on, and tidy my Downloads",
    plan: [
      { risk: "LOW", text: "Turn on dark mode" },
      { risk: "MEDIUM", text: "Sort 47 files in Downloads into folders" },
    ],
    done: "Done. Dark mode is on and Downloads has 6 tidy folders.",
    extra: "tidy",
  },
  {
    ask: "Why is my battery draining so fast?",
    plan: [{ risk: "LOW", text: "Check what's using the battery" }],
    done: "Chrome (31%) and Teams (18%) used the most today. Want battery saver at 30%?",
    extra: "battery",
  },
  {
    ask: "Remind me to stretch every hour, 10 to 6",
    plan: [{ risk: "LOW", text: "Schedule a reminder: every hour, 10:00 to 18:00" }],
    done: "Scheduled. It runs even when Ruxip is closed.",
    extra: "schedule",
  },
];

type Phase = "typing" | "thinking" | "plan" | "approving" | "running" | "done";

const ease = [0.16, 1, 0.3, 1] as const;

export function AgentDemo() {
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState<Phase>("typing");
  const [ticks, setTicks] = useState(0);
  const timers = useRef<number[]>([]);
  const scene = scenes[i];

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const at = (ms: number, f: () => void) => timers.current.push(window.setTimeout(f, ms));
    timers.current.forEach(clearTimeout);
    timers.current = [];
    at(0, () => {
      setTyped("");
      setPhase("typing");
      setTicks(0);
    });

    if (reduce) {
      at(0, () => {
        setTyped(scene.ask);
        setPhase("done");
        setTicks(scene.plan.length);
      });
      return () => timers.current.forEach(clearTimeout);
    }

    let ms = 500;
    for (let c = 1; c <= scene.ask.length; c++) {
      const n = c;
      at(ms, () => setTyped(scene.ask.slice(0, n)));
      ms += 38 + Math.random() * 40;
    }
    at((ms += 350), () => setPhase("thinking"));
    at((ms += 1100), () => setPhase("plan"));
    at((ms += 1700), () => setPhase("approving"));
    at((ms += 700), () => setPhase("running"));
    scene.plan.forEach((_, k) => at((ms += 650), () => setTicks(k + 1)));
    at((ms += 450), () => setPhase("done"));
    at((ms += 4200), () => setI((v) => (v + 1) % scenes.length));
    return () => timers.current.forEach(clearTimeout);
  }, [i, scene]);

  const showPlan = phase !== "typing" && phase !== "thinking";

  return (
    <div
      className="overflow-hidden rounded-xl border bg-card text-left shadow-2xl shadow-black/20"
      role="img"
      aria-label="Animated Ruxip demo: a request is typed, Ruxip shows a plan, it is approved and run"
    >
      <div className="flex h-11 items-center gap-2 border-b bg-muted/50 px-4">
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="ml-2 font-mono text-xs text-muted-foreground">ruxip — agent</span>
      </div>

      <div className="flex h-[400px] flex-col gap-4 overflow-hidden p-5" aria-hidden>
        <div className="flex justify-end">
          <div className="max-w-[85%] rounded-xl rounded-br-sm bg-foreground px-4 py-2.5 text-[14px] leading-snug text-background">
            {typed}
            {phase === "typing" && (
              <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-blink bg-primary" />
            )}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          {phase === "thinking" && (
            <motion.p
              key="think"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-[13px] text-muted-foreground"
            >
              <span className="size-3.5 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
              Planning…
            </motion.p>
          )}

          {showPlan && (
            <motion.div
              key={`plan-${i}`}
              layout
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.55, ease }}
              className="rounded-lg border border-primary/30 bg-primary/5 p-4"
            >
              <p className="text-[13px] font-semibold">
                {phase === "plan" || phase === "approving" ? "Review before running" : "Running"}
              </p>
              <ul className="mt-3 space-y-2.5">
                {scene.plan.map((s, k) => (
                  <li key={s.text} className="flex items-center gap-2.5 text-[13px]">
                    <span className="relative flex size-4 shrink-0 items-center justify-center">
                      {ticks > k ? (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="flex size-4 items-center justify-center rounded-full bg-primary text-primary-foreground"
                        >
                          <Check className="size-2.5" strokeWidth={3} />
                        </motion.span>
                      ) : phase === "running" && ticks === k ? (
                        <span className="size-3.5 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
                      ) : (
                        <span className="font-mono text-[11px] text-muted-foreground">{k + 1}</span>
                      )}
                    </span>
                    <span
                      className={cn(
                        "rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold",
                        s.risk === "LOW"
                          ? "bg-muted text-muted-foreground"
                          : "bg-primary/15 text-primary"
                      )}
                    >
                      {s.risk}
                    </span>
                    <span className="text-foreground/80">{s.text}</span>
                  </li>
                ))}
              </ul>

              <AnimatePresence>
                {(phase === "plan" || phase === "approving") && (
                  <motion.div
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    className="relative mt-4 flex justify-end gap-2"
                  >
                    <span className="inline-flex h-8 items-center rounded-md border px-3 text-[12.5px] font-medium">
                      Reject
                    </span>
                    <span
                      className={cn(
                        "inline-flex h-8 items-center rounded-md bg-primary px-3 text-[12.5px] font-medium text-primary-foreground transition-transform",
                        phase === "approving" && "scale-95"
                      )}
                    >
                      Approve and run
                    </span>
                    {/* the pointer gliding to Approve */}
                    <motion.svg
                      viewBox="0 0 16 16"
                      className="absolute size-5 drop-shadow-lg"
                      initial={{ x: -140, y: 50, opacity: 0 }}
                      animate={
                        phase === "approving"
                          ? { x: -36, y: 14, opacity: 1 }
                          : { x: -120, y: 46, opacity: 1 }
                      }
                      transition={{ duration: 0.6, ease }}
                      style={{ right: 0, top: 0 }}
                    >
                      <path d="M2 1l11 6-5 1.3L6 13z" fill="#fff" stroke="#09090b" strokeWidth="1" />
                    </motion.svg>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {(phase === "running" || phase === "done") && (
            <motion.div
              key={`extra-${i}`}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Extra kind={scene.extra} active={phase === "done" || ticks >= scene.plan.length} />
            </motion.div>
          )}

          {phase === "done" && (
            <motion.div
              key={`done-${i}`}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2.5"
            >
              <span className="mt-1 size-2.5 shrink-0 rounded-full bg-primary" />
              <div>
                <p className="text-[13.5px] leading-snug">{scene.done}</p>
                <span className="mt-2 inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[12px] text-muted-foreground">
                  <Undo2 className="size-3" /> Undo
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Extra({ kind, active }: { kind: Scene["extra"]; active: boolean }) {
  if (kind === "battery") {
    const rows = [
      ["Chrome", 31],
      ["Teams", 18],
      ["Spotify", 9],
      ["Explorer", 4],
    ] as const;
    return (
      <div className="space-y-2 rounded-lg border bg-muted/30 p-3">
        {rows.map(([name, pct], k) => (
          <div key={name} className="flex items-center gap-3 text-[12.5px]">
            <span className="w-16 text-muted-foreground">{name}</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
              <motion.div
                className="h-full rounded-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: active ? `${pct * 2.6}%` : 0 }}
                transition={{ delay: k * 0.08, duration: 0.8, ease }}
              />
            </div>
            <span className="w-8 text-right font-mono text-muted-foreground">{pct}%</span>
          </div>
        ))}
      </div>
    );
  }

  if (kind === "schedule") {
    const hours = ["10", "11", "12", "13", "14", "15", "16", "17", "18"];
    return (
      <div className="flex gap-1.5 rounded-lg border bg-muted/30 p-3">
        {hours.map((hr, k) => (
          <motion.div
            key={hr}
            className="flex flex-1 flex-col items-center gap-1.5"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: active ? 1 : 0.3, y: 0 }}
            transition={{ delay: k * 0.05 }}
          >
            <span className="size-2 rounded-full bg-primary" />
            <span className="font-mono text-[10.5px] text-muted-foreground">{hr}</span>
          </motion.div>
        ))}
      </div>
    );
  }

  // tidy: loose files fly into folders
  const files = [
    ["pdf", 0],
    ["jpg", 1],
    ["zip", 2],
    ["png", 1],
    ["docx", 0],
    ["exe", 2],
    ["mp4", 1],
    ["xlsx", 0],
  ] as const;
  const folders = ["Documents", "Pictures", "Archives"];
  return (
    <div className="rounded-lg border bg-muted/30 p-3">
      {!active ? (
        <motion.div layout className="flex flex-wrap gap-1.5">
          {files.map(([ext], k) => (
            <motion.span
              layoutId={`f-${k}`}
              key={k}
              className="rounded-md bg-muted px-2 py-1 font-mono text-[11px] text-muted-foreground"
            >
              .{ext}
            </motion.span>
          ))}
        </motion.div>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {folders.map((f, fi) => (
            <div key={f} className="rounded-md border bg-card p-2">
              <p className="mb-1.5 flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
                <Folder className="size-3.5 text-primary" /> {f}
              </p>
              <div className="flex flex-wrap gap-1">
                {files.map(
                  ([ext, to], k) =>
                    to === fi && (
                      <motion.span
                        layoutId={`f-${k}`}
                        key={k}
                        transition={{ type: "spring", bounce: 0.25, duration: 0.7 }}
                        className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-[10.5px] text-primary"
                      >
                        .{ext}
                      </motion.span>
                    )
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
