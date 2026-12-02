/**
 * Integrations copy. Every app here is an invented placeholder for the
 * template, and none of the marks imitate a real brand. Swap the names and the
 * marks in `integration-marks.tsx` for your own connectors.
 */

import type { IntegrationMarkName } from "./integration-marks";

/** Chip styles, all built from theme tokens so they adapt to dark mode. */
export type IntegrationTone = "outline" | "solid" | "brand" | "soft" | "muted";

export type Integration = {
  name: string;
  mark: IntegrationMarkName;
  tone: IntegrationTone;
};

export const integrationsTitle = "Works with the tools your team already uses";

/** Scrolls left. Keep at least 10 items so one pass is wider than most screens. */
export const integrationsTopRow: readonly Integration[] = [
  { name: "Vantora", mark: "peak", tone: "outline" },
  { name: "Boltdesk", mark: "bolt", tone: "brand" },
  { name: "Quillbase", mark: "stack", tone: "outline" },
  { name: "Chatwell", mark: "chat", tone: "soft" },
  { name: "Heliogrid", mark: "grid", tone: "solid" },
  { name: "Mailroot", mark: "mail", tone: "outline" },
  { name: "Orbweave", mark: "orbit", tone: "outline" },
  { name: "Taskmint", mark: "check", tone: "brand" },
  { name: "Lumenfold", mark: "fold", tone: "solid" },
  { name: "Cloudpine", mark: "cloud", tone: "soft" },
  { name: "Stratavue", mark: "strata", tone: "outline" },
  { name: "Notely", mark: "page", tone: "muted" },
];

/** Scrolls right. */
export const integrationsBottomRow: readonly Integration[] = [
  { name: "Cobaltry", mark: "hexagon", tone: "outline" },
  { name: "Sparkloop", mark: "spark", tone: "soft" },
  { name: "Fernline", mark: "leaf", tone: "outline" },
  { name: "Barlight", mark: "bars", tone: "brand" },
  { name: "Tidemark", mark: "wave", tone: "outline" },
  { name: "Shieldly", mark: "shield", tone: "solid" },
  { name: "Driftwell", mark: "rings", tone: "outline" },
  { name: "Cubeflow", mark: "cube", tone: "muted" },
  { name: "Prismlane", mark: "prism", tone: "outline" },
  { name: "Pinbase", mark: "pin", tone: "soft" },
  { name: "Kestrova", mark: "wing", tone: "solid" },
  { name: "Linkwave", mark: "link", tone: "outline" },
];
