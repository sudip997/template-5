/**
 * Features copy. Everything here is fictional placeholder content for the
 * template. Cards 3 and 4 are waiting for their final content and visuals.
 */

import {
  IconAlertTriangle,
  IconBrandSlack,
  IconCircleCheck,
  IconCreditCard,
  IconDatabase,
  IconHeadset,
  IconMessage,
  IconRoute,
  IconTrendingUp,
} from "@tabler/icons-react";

export type FeatureId = "signals" | "access" | "third" | "fourth";

export type Feature = {
  id: FeatureId;
  title: string;
  description: string;
};

export type LiveSignal = {
  title: string;
  source: string;
  time: string;
  icon: typeof IconRoute;
};

/** Read by screen readers only; the grid itself has no visible heading. */
export const featuresHeading = "Features";

export const features: readonly Feature[] = [
  {
    id: "signals",
    title: "Live signal detection",
    description:
      "Nexora watches your tools and surfaces what changes, as it happens.",
  },
  {
    id: "access",
    title: "Access you control",
    description:
      "Nexora answers using only the data each role is allowed to see.",
  },
  {
    id: "third",
    title: "Third feature",
    description: "Add a short line describing what this feature does.",
  },
  {
    id: "fourth",
    title: "Fourth feature",
    description: "Add a short line describing what this feature does.",
  },
];

/** Keep at least six, so a row is always out of sight when it loops round. */
export const liveSignals: readonly LiveSignal[] = [
  {
    title: "Account going quiet",
    source: "CRM",
    time: "2m ago",
    icon: IconAlertTriangle,
  },
  {
    title: "Ticket volume spiking",
    source: "Support",
    time: "8m ago",
    icon: IconTrendingUp,
  },
  {
    title: "Renewal intent rising",
    source: "CRM",
    time: "15m ago",
    icon: IconCircleCheck,
  },
  {
    title: "Repeat export requests",
    source: "Slack",
    time: "1h ago",
    icon: IconMessage,
  },
  {
    title: "Trial drop-off detected",
    source: "Product",
    time: "2h ago",
    icon: IconRoute,
  },
  {
    title: "Failed payments rising",
    source: "Billing",
    time: "3h ago",
    icon: IconCreditCard,
  },
];

export type SourceId = "crm" | "tickets" | "billing" | "slack";

export const accessPanelTitle = "Data access";

export const dataSources: readonly {
  id: SourceId;
  name: string;
  icon: typeof IconRoute;
}[] = [
  { id: "crm", name: "CRM records", icon: IconDatabase },
  { id: "tickets", name: "Support tickets", icon: IconHeadset },
  { id: "billing", name: "Billing data", icon: IconCreditCard },
  { id: "slack", name: "Slack channels", icon: IconBrandSlack },
];

/** Roles in the order the panel cycles through them, with what each can see. */
export const accessRoles: readonly {
  name: string;
  allowed: readonly SourceId[];
}[] = [
  { name: "Admin", allowed: ["crm", "tickets", "billing", "slack"] },
  { name: "Sales", allowed: ["crm", "tickets", "slack"] },
  { name: "Support", allowed: ["tickets", "slack"] },
];

/** How long each role stays on screen. */
export const accessRoleIntervalMs = 3200;
