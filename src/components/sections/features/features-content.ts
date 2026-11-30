/**
 * Features copy. Everything here is fictional placeholder content for the
 * template.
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

export type FeatureId = "signals" | "access" | "agent" | "schedule";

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

export const featuresHeading = "Features";
export const featuresIntro =
  "Spot what changes, control who sees it and let Nexora handle the follow-through, right on schedule.";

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
    id: "schedule",
    title: "Always on schedule",
    description:
      "Set it once. Nexora runs your reports, checks and follow-ups on time.",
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
    /** Two short lines shown under the step; a draft replaces them while running. */
    subtasks: readonly [string, string];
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
        subtasks: ["Filtering by last activity", "Ranking by account size"],
      },
      {
        todo: "Read support tickets",
        doing: "Reading support tickets",
        done: "Read support tickets",
        result: "5 tickets",
        subtasks: ["Opening recent conversations", "Noting unresolved issues"],
      },
      {
        todo: "Draft follow-ups",
        doing: "Drafting follow-ups",
        done: "Drafted follow-ups",
        result: "3 drafts",
        subtasks: ["Matching tone to each account", "Adding ticket context"],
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
        subtasks: ["Finding each account owner", "Attaching the drafts"],
      },
      {
        todo: "Schedule a check-in",
        doing: "Scheduling a check-in",
        done: "Scheduled a check-in",
        result: "Booked",
        subtasks: ["Checking owner calendars", "Setting a reminder"],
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
        subtasks: ["Reading this week's queue", "Removing duplicates"],
      },
      {
        todo: "Group them by topic",
        doing: "Grouping them by topic",
        done: "Grouped them by topic",
        result: "4 topics",
        subtasks: ["Tagging recurring themes", "Counting tickets per topic"],
      },
      {
        todo: "Write the summary",
        doing: "Writing the summary",
        done: "Wrote the summary",
        result: "1 page",
        subtasks: ["Picking the main themes", "Linking example tickets"],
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
        subtasks: ["Posting to the support channel", "Pinning the summary"],
      },
      {
        todo: "Flag urgent items",
        doing: "Flagging urgent items",
        done: "Flagged urgent items",
        result: "2 flagged",
        subtasks: ["Checking response times", "Assigning an owner"],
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
        subtasks: ["Reading renewal terms", "Noting the renewal date"],
      },
      {
        todo: "Check product usage",
        doing: "Checking product usage",
        done: "Checked product usage",
        result: "30 days",
        subtasks: ["Reviewing active seats", "Comparing with last month"],
      },
      {
        todo: "Draft the brief",
        doing: "Drafting the brief",
        done: "Drafted the brief",
        result: "1 page",
        subtasks: ["Summarizing open questions", "Adding usage highlights"],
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
        subtasks: ["Finding the account record", "Attaching the brief"],
      },
      {
        todo: "Remind the owner",
        doing: "Reminding the owner",
        done: "Reminded the owner",
        result: "Monday",
        subtasks: ["Choosing a time", "Sending a calendar note"],
      },
    ],
  },
];

export const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const;

/** Where "Now" comes to rest, in days from Monday morning: midday Thursday. */
export const scheduleNow = 3.5;

/**
 * Recurring tasks across the week. `start` and `end` are in days from Monday
 * morning (0 to 5); keep bars at least 1.1 days wide so their names fit.
 */
export const scheduledTasks: readonly {
  name: string;
  day: (typeof weekDays)[number];
  start: number;
  end: number;
  /** Shown once the task has finished. */
  result?: string;
}[] = [
  {
    name: "Monday briefing",
    day: "Mon",
    start: 0.05,
    end: 1.4,
    result: "Sent to #sales",
  },
  {
    name: "Account health check",
    day: "Tue",
    start: 0.7,
    end: 2.3,
    result: "4 accounts flagged",
  },
  { name: "Ticket digest", day: "Wed", start: 2.3, end: 4.1 },
  { name: "Renewal reminders", day: "Thu", start: 3.6, end: 4.95 },
  { name: "Weekly report", day: "Fri", start: 3.85, end: 4.98 },
];
