import { DemoWindow } from "./demo-window";
import { Tilt } from "./tilt";

// The Ruxip demo exactly as it plays on ruxip.site (always in Ruxip's own dark colours).
export function RuxipDemo({ className = "" }: { className?: string }) {
  return (
    <div className={`text-fg ${className}`}>
      <Tilt max={4}>
        <DemoWindow />
      </Tilt>
    </div>
  );
}
