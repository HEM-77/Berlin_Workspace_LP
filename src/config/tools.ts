export interface Tool {
  id: string;
  title: string;
  description: string;
  envKey: keyof ImportMetaEnv;
  url: string;
}

/**
 * Single source of truth for every tool card rendered on the workspace.
 * Add a new tool by appending an entry here and defining its URL env var
 * in .env / .env.example — no other file needs to change.
 */
export const tools: Tool[] = [
  {
    id: "sustainability-insights",
    title: "Sustainability Insights",
    description:
      "Track packaging sustainability metrics and environmental impact across the product portfolio.",
    envKey: "VITE_TOOL_SUSTAINABILITY_INSIGHTS_URL",
    url: import.meta.env.VITE_TOOL_SUSTAINABILITY_INSIGHTS_URL,
  },
  {
    id: "capabilities-insights",
    title: "Capabilities Insights",
    description:
      "Explore manufacturing and supply chain capabilities to match the right solution to every project.",
    envKey: "VITE_TOOL_CAPABILITIES_INSIGHTS_URL",
    url: import.meta.env.VITE_TOOL_CAPABILITIES_INSIGHTS_URL,
  },
  {
    id: "esg-tool",
    title: "ESG Tool",
    description:
      "Monitor environmental, social, and governance performance against enterprise targets.",
    envKey: "VITE_TOOL_ESG_URL",
    url: import.meta.env.VITE_TOOL_ESG_URL,
  },
  {
    id: "marketplace",
    title: "Marketplace",
    description:
      "Browse and source packaging products and suppliers from a unified internal catalog.",
    envKey: "VITE_TOOL_MARKETPLACE_URL",
    url: import.meta.env.VITE_TOOL_MARKETPLACE_URL,
  },
  {
    id: "feedback",
    title: "Feedback",
    description:
      "Share input on internal AI tools and help shape the next iteration of the workspace.",
    envKey: "VITE_TOOL_FEEDBACK_URL",
    url: import.meta.env.VITE_TOOL_FEEDBACK_URL,
  },
];
