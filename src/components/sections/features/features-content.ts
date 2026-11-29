/**
 * Features copy. Everything here is fictional placeholder content for the
 * template. Card 4 is waiting for its final content and visual.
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

export type FeatureId = "signals" | "access" | "agent" | "fourth";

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
    id: "agent",
    title: "Agents that do the work",
    description: "Give Nexora a task and watch it plan, act and report back.",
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

export type AgentTask = {
  prompt: string;
  summary: string;
  steps: readonly {
    todo: string;
    doing: string;
    done: string;
    result: string;
    /** Text the agent writes out while this step runs. */
    draft?: { label: string; text: string };
  }[];
};

export const agentName = "Nexora Agent";

/** Run one after another, then from the top again. */
export const agentTasks: readonly AgentTask[] = [
  {
    prompt: "Follow up with accounts going quiet",
    summary: "3 follow-ups ready for review",
    steps: [
      {
        todo: "Search CRM records",
        doing: "Searching CRM records",
        done: "Searched CRM records",
        result: "3 accounts",
      },
      {
        todo: "Read support tickets",
        doing: "Reading support tickets",
        done: "Read support tickets",
        result: "5 tickets",
      },
      {
        todo: "Draft follow-ups",
        doing: "Drafting follow-ups",
        done: "Drafted follow-ups",
        result: "3 drafts",
        draft: {
          label: "To: account owner",
          text: "Hi team, we noticed activity has slowed over the last two weeks.",
        },
      },
      {
        todo: "Notify the owners",
        doing: "Notifying the owners",
        done: "Notified the owners",
        result: "Slack",
      },
      {
        todo: "Schedule a check-in",
        doing: "Scheduling a check-in",
        done: "Scheduled a check-in",
        result: "Booked",
      },
    ],
  },
  {
    prompt: "Summarize this week's support tickets",
    summary: "Summary shared with the support team",
    steps: [
      {
        todo: "Collect new tickets",
        doing: "Collecting new tickets",
        done: "Collected new tickets",
        result: "24 tickets",
      },
      {
        todo: "Group them by topic",
        doing: "Grouping them by topic",
        done: "Grouped them by topic",
        result: "4 topics",
      },
      {
        todo: "Write the summary",
        doing: "Writing the summary",
        done: "Wrote the summary",
        result: "1 page",
        draft: {
          label: "Weekly summary",
          text: "Export requests came up most, largely from mid-market accounts.",
        },
      },
      {
        todo: "Share with the team",
        doing: "Sharing with the team",
        done: "Shared with the team",
        result: "Slack",
      },
      {
        todo: "Flag urgent items",
        doing: "Flagging urgent items",
        done: "Flagged urgent items",
        result: "2 flagged",
      },
    ],
  },
  {
    prompt: "Prepare a renewal brief",
    summary: "Renewal brief added to the account",
    steps: [
      {
        todo: "Pull contract details",
        doing: "Pulling contract details",
        done: "Pulled contract details",
        result: "1 account",
      },
      {
        todo: "Check product usage",
        doing: "Checking product usage",
        done: "Checked product usage",
        result: "30 days",
      },
      {
        todo: "Draft the brief",
        doing: "Drafting the brief",
        done: "Drafted the brief",
        result: "1 page",
        draft: {
          label: "Renewal brief",
          text: "Usage is steady. Open questions are about exports and seat limits.",
        },
      },
      {
        todo: "Save to the CRM",
        doing: "Saving to the CRM",
        done: "Saved to the CRM",
        result: "Saved",
      },
      {
        todo: "Remind the owner",
        doing: "Reminding the owner",
        done: "Reminded the owner",
        result: "Monday",
      },
    ],
  },
];
