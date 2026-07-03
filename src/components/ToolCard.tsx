import type { Tool } from "../config/tools";
import { toolPresentation } from "../config/toolPresentation";

interface ToolCardProps {
  tool: Tool;
}

/**
 * Per-accent class bundles. Full class strings are kept literal so Tailwind's
 * JIT picks them up. Each application inherits one accent for its icon tile,
 * CTA, hover title, top accent bar, hover border and anchored hover glow.
 */
const ACCENTS: Record<
  string,
  { tile: string; cta: string; title: string; bar: string; border: string; glow: string }
> = {
  emerald: {
    tile: "bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-tile-emerald",
    cta: "text-emerald-600 group-hover:text-emerald-700",
    title: "group-hover:text-emerald-600",
    bar: "bg-emerald-500",
    border: "hover:border-emerald-500/30",
    glow: "rgba(16,185,129,0.14)",
  },
  blue: {
    tile: "bg-gradient-to-br from-blue-500 to-blue-600 shadow-tile-blue",
    cta: "text-blue-600 group-hover:text-blue-700",
    title: "group-hover:text-blue-600",
    bar: "bg-blue-500",
    border: "hover:border-blue-500/30",
    glow: "rgba(37,99,235,0.14)",
  },
  red: {
    tile: "bg-gradient-to-br from-berlin-red to-berlin-red-dark shadow-tile-red",
    cta: "text-berlin-red group-hover:text-berlin-red-dark",
    title: "group-hover:text-berlin-red",
    bar: "bg-berlin-red",
    border: "hover:border-berlin-red/30",
    glow: "rgba(228,0,43,0.13)",
  },
  amber: {
    tile: "bg-gradient-to-br from-amber-500 to-amber-600 shadow-tile-amber",
    cta: "text-amber-600 group-hover:text-amber-700",
    title: "group-hover:text-amber-600",
    bar: "bg-amber-500",
    border: "hover:border-amber-500/30",
    glow: "rgba(217,119,6,0.14)",
  },
  violet: {
    tile: "bg-gradient-to-br from-violet-500 to-violet-600 shadow-tile-violet",
    cta: "text-violet-600 group-hover:text-violet-700",
    title: "group-hover:text-violet-600",
    bar: "bg-violet-500",
    border: "hover:border-violet-500/30",
    glow: "rgba(124,58,237,0.14)",
  },
};

export default function ToolCard({ tool }: ToolCardProps) {
  const { icon: Icon, accent } = toolPresentation[tool.id];
  const a = ACCENTS[accent] ?? ACCENTS.red;

  return (
    <article
      className={`group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200/50 bg-gradient-to-b from-white to-[#FCFCFC] p-6 shadow-card transition-all duration-[250ms] ease-premium hover:-translate-y-1.5 hover:shadow-card-hover ${a.border}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-[350ms] ease-premium group-hover:opacity-100"
        style={{
          background: `radial-gradient(320px circle at 3.25rem 3.25rem, ${a.glow}, transparent 70%)`,
        }}
      />
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-[250ms] ease-premium group-hover:scale-x-100 ${a.bar}`}
      />

      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white transition-all duration-[250ms] ease-premium group-hover:-translate-y-0.5 group-hover:scale-105 ${a.tile}`}
      >
        <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.75} />
      </div>

      <h3
        className={`mt-4 text-lg font-semibold text-neutral-900 transition-colors duration-[250ms] ease-premium ${a.title}`}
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
        className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold outline-none transition-colors duration-[250ms] ease-premium focus-visible:underline focus-visible:ring-2 focus-visible:ring-berlin-red focus-visible:ring-offset-2 focus-visible:ring-offset-white ${a.cta}`}
      >
        Access Tool
        <span
          aria-hidden="true"
          className="transition-transform duration-[250ms] ease-premium group-hover:translate-x-1.5"
        >
          &rarr;
        </span>
      </a>
    </article>
  );
}