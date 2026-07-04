import { useEffect, useRef, useState } from "react";
import { tools } from "../config/tools";

const CYCLE_MS = 4000; // dwell time per label
const COUNT_MS = 1300; // count-up duration
const ENTRANCE_MS = 700; // matches the pill's blur-rise delay in the hero cascade

/**
 * The hero status pill. Dynamic in two ways, both derived from the live tool
 * list so they never drift from reality:
 *  - the count animates up from 0 to tools.length once the pill has entered, and
 *  - the label crossfades between the summary and each live application's name.
 * Fully static (final count, summary label) under prefers-reduced-motion.
 */
export default function LivePill() {
  const total = tools.length;
  const titles = tools.map((t) => t.title);
  const frameCount = total + 1; // frame 0 = summary, 1..N = each tool

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [frame, setFrame] = useState(0);
  const [count, setCount] = useState(prefersReduced ? total : 0);
  const [armed, setArmed] = useState(prefersReduced); // count-up waits for the entrance
  const rafRef = useRef<number | null>(null);

  // Hold the count-up until the pill has entered, so the whole 0→N is on screen.
  useEffect(() => {
    if (prefersReduced) return;
    const t = setTimeout(() => setArmed(true), ENTRANCE_MS);
    return () => clearTimeout(t);
  }, [prefersReduced]);

  // Count-up — runs once armed, and again each time we return to the summary frame.
  useEffect(() => {
    if (prefersReduced || !armed || frame !== 0) return;
    let start: number | null = null;
    const tick = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min(1, (ts - start) / COUNT_MS);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      setCount(Math.round(eased * total));
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [armed, frame, prefersReduced, total]);

  // Advance through the frames.
  useEffect(() => {
    if (prefersReduced) return;
    const id = setInterval(
      () => setFrame((f) => (f + 1) % frameCount),
      CYCLE_MS,
    );
    return () => clearInterval(id);
  }, [prefersReduced, frameCount]);

  const label =
    frame === 0 ? `${count} Live AI Applications` : titles[frame - 1];

  return (
    <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-neutral-200/70 bg-white/80 px-4 py-1.5 text-xs font-medium tracking-[0.02em] text-neutral-600 shadow-[0_1px_2px_rgba(15,15,15,0.04),0_8px_24px_-12px_rgba(228,0,43,0.18)] backdrop-blur-sm motion-safe:animate-blur-rise [animation-delay:700ms]">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full rounded-full bg-berlin-red opacity-60 motion-safe:animate-live-ping" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-berlin-red" />
      </span>
      <span key={frame} className="whitespace-nowrap motion-safe:animate-fade-in">
        {label}
      </span>
    </span>
  );
}