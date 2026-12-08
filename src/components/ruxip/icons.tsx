// Small line icons, 1.6px stroke, matching the desktop app's icon style.
type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
export const Check = ({ className }: P) => (<svg viewBox="0 0 16 16" className={className} {...base} aria-hidden><path d="m3 8.5 3.2 3L13 4.5" /></svg>);
export const Undo = ({ className }: P) => (<svg viewBox="0 0 16 16" className={className} {...base} aria-hidden><path d="M5 3 2 6l3 3" /><path d="M2 6h7.5a4 4 0 0 1 0 8H7" /></svg>);
export const Folder = ({ className }: P) => (<svg viewBox="0 0 24 24" className={className} {...base} aria-hidden><path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" /></svg>);
