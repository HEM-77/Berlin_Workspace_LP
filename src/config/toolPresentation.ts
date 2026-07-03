import {
  Leaf,
  Factory,
  ShieldCheck,
  Package,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";

export interface ToolPresentation {
  icon: LucideIcon;
  category: string;
  /** Accent palette key — gives each application its own colour identity. */
  accent: "emerald" | "blue" | "red" | "amber" | "violet";
}

/**
 * Visual identity per tool (icon + category + accent colour), keyed by Tool.id.
 * Kept separate from config/tools.ts so that file stays pure data.
 * Accents are semantic: environment=emerald, analytics=blue, governance=red
 * (also the Berlin brand anchor), commerce=amber, communication=violet.
 */
export const toolPresentation: Record<string, ToolPresentation> = {
  "sustainability-insights": { icon: Leaf, category: "AI Insights", accent: "emerald" },
  "capabilities-insights": { icon: Factory, category: "Analytics", accent: "blue" },
  "esg-tool": { icon: ShieldCheck, category: "Governance", accent: "red" },
  marketplace: { icon: Package, category: "Marketplace", accent: "amber" },
  feedback: { icon: MessageSquare, category: "Feedback", accent: "violet" },
};
