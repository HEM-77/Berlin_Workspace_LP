/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TOOL_SUSTAINABILITY_INSIGHTS_URL: string
  readonly VITE_TOOL_CAPABILITIES_INSIGHTS_URL: string
  readonly VITE_TOOL_ESG_URL: string
  readonly VITE_TOOL_MARKETPLACE_URL: string
  readonly VITE_TOOL_FEEDBACK_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
