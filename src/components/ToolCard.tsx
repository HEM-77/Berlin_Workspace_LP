import type { Tool } from "../config/tools";
import { accentFor } from "../config/accents";

interface ToolCardProps {
  tool: Tool;
}

/**
 * Per-accent class bundles. Full class strings are kept literal so Tailwind's
 * JIT picks them up. Each application inherits one accent for its top edge,
 * CTA, hover title, hover border and anchored hover glow.
 */
const ACCENTS: Record<
  string,
  { cta: string; title: string; bar: string; border: string; glow: string }
> = {
  emerald: {
    cta: "text-emerald-600 group-hover:text-emerald-700",
    title: "group-hover:text-emerald-600",
    bar: "bg-emerald-500",
    border: "hover:border-emerald-500/30",
    glow: "rgba(16,185,129,0.14)",
  },
  blue: {
    cta: "text-blue-600 group-hover:text-blue-700",
    title: "group-hover:text-blue-600",
    bar: "bg-blue-500",
    border: "hover:border-blue-500/30",
    glow: "rgba(37,99,235,0.14)",
  },
  red: {
    cta: "text-berlin-red group-hover:text-berlin-red-dark",
    title: "group-hover:text-berlin-red",
    bar: "bg-berlin-red",
    border: "hover:border-berlin-red/30",
    glow: "rgba(228,0,43,0.13)",
  },
  amber: {
    cta: "text-amber-600 group-hover:text-amber-700",
    title: "group-hover:text-amber-600",
    bar: "bg-amber-500",
    border: "hover:border-amber-500/30",
    glow: "rgba(217,119,6,0.14)",
  },
  violet: {
    cta: "text-violet-600 group-hover:text-violet-700",
    title: "group-hover:text-violet-600",
    bar: "bg-violet-500",
    border: "hover:border-violet-500/30",
    glow: "rgba(124,58,237,0.14)",
  },
};

export default function ToolCard({ tool }: ToolCardProps) {
  const a = ACCENTS[accentFor(tool.id)] ?? ACCENTS.red;

  return (
    <article
      className={`group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200/50 bg-gradient-to-b from-white to-[#FCFCFC] p-6 shadow-card transition-all duration-[400ms] ease-premium hover:-translate-y-1.5 hover:shadow-card-hover ${a.border}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-[500ms] ease-premium group-hover:opacity-100"
        style={{
          background: `radial-gradient(440px circle at 50% 0%, ${a.glow}, transparent 72%)`,
        }}
      />
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] ${a.bar}`}
      />

      <h3
        className={`text-xl font-semibold text-neutral-900 transition-colors duration-[400ms] ease-premium ${a.title}`}
      >
        {tool.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-500">
        {tool.description}
      </p>

      <a
        href={tool.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${tool.title}`}
        className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold outline-none transition-colors duration-[400ms] ease-premium after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:underline focus-visible:ring-2 focus-visible:ring-berlin-red focus-visible:ring-offset-2 focus-visible:ring-offset-white ${a.cta}`}
      >
        Access Tool
        <span
          aria-hidden="true"
          className="transition-transform duration-[400ms] ease-premium group-hover:translate-x-1.5"
        >
          &rarr;
        </span>
      </a>
    </article>
  );
}