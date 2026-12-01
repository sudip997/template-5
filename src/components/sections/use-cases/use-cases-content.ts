/**
 * Use cases copy. Everything here is fictional placeholder content for the
 * template. To change the audiences, edit `useCases` and the matching view data.
 */

import {
  IconBriefcase,
  IconBulb,
  IconHeadset,
  IconSettings,
  type Icon,
} from "@tabler/icons-react";

export type UseCaseId = "sales" | "support" | "product" | "operations";

export type UseCase = {
  id: UseCaseId;
  team: string;
  icon: Icon;
  title: string;
  problem: string;
  question: string;
  handles: readonly string[];
  viewTitle: string;
};

export const useCasesHeading = "Built for every team";
export const useCasesIntro =
  "Each team has its own questions. See what they ask Nexora and what they get back.";

export const useCases: readonly UseCase[] = [
  {
    id: "sales",
    team: "Sales",
    icon: IconBriefcase,
    title: "Know which accounts need you first",
    problem:
      "Warning signs sit across the CRM, tickets and Slack, and are easy to miss until renewal.",
    question: "Which accounts are going quiet?",
    handles: [
      "Flags accounts as activity falls",
      "Drafts a follow-up with ticket context",
      "Notifies the account owner in Slack",
    ],
    viewTitle: "Accounts to watch",
  },
  {
    id: "support",
    team: "Support",
    icon: IconHeadset,
    title: "See what is behind the queue",
    problem:
      "Tickets arrive one at a time, so the pattern behind them takes hours to piece together.",
    question: "What are this week's tickets about?",
    handles: [
      "Groups new tickets by topic",
      "Writes a weekly summary with examples",
      "Flags the ones that have waited too long",
    ],
    viewTitle: "Ticket topics",
  },
  {
    id: "product",
    team: "Product",
    icon: IconBulb,
    title: "Hear what customers keep asking for",
    problem:
      "Requests are scattered through calls, tickets and chat, and the loudest one tends to win.",
    question: "What are customers asking for most?",
    handles: [
      "Collects requests from every source",
      "Ranks them by how often they come up",
      "Links each one to the original messages",
    ],
    viewTitle: "Feature requests",
  },
  {
    id: "operations",
    team: "Operations",
    icon: IconSettings,
    title: "Get the weekly report without building it",
    problem:
      "Pulling numbers from several tools takes up time every week, and they are soon out of date.",
    question: "Prepare this week's report.",
    handles: [
      "Gathers the numbers on schedule",
      "Writes a short summary of what changed",
      "Sends it to the right channel",
    ],
    viewTitle: "Weekly report",
  },
];

export const salesAccounts: readonly {
  name: string;
  lastActive: string;
  status: "At risk" | "Watch" | "Healthy";
  /** Relative weekly activity from 0 to 100, oldest week first. */
  activity: readonly number[];
}[] = [
  {
    name: "Halcyon Foods",
    lastActive: "18 days ago",
    status: "At risk",
    activity: [88, 80, 72, 54, 36, 18],
  },
  {
    name: "Brightpath",
    lastActive: "15 days ago",
    status: "At risk",
    activity: [70, 76, 62, 50, 34, 24],
  },
  {
    name: "Orbit Supply",
    lastActive: "14 days ago",
    status: "Watch",
    activity: [64, 58, 66, 52, 44, 36],
  },
  {
    name: "Fernway Labs",
    lastActive: "Yesterday",
    status: "Healthy",
    activity: [52, 60, 58, 72, 78, 86],
  },
];

export const salesNextStep = "Send Halcyon Foods a check-in";

/** Largest first: the first topic is the one highlighted. */
export const supportTopics: readonly { name: string; tickets: number }[] = [
  { name: "Bulk export", tickets: 9 },
  { name: "Sign-in issues", tickets: 6 },
  { name: "Billing questions", tickets: 5 },
  { name: "Slow reports", tickets: 4 },
];

export const supportFootnote = "2 tickets flagged for a reply today";

/** Ranked: the first request is the one highlighted. */
export const productRequests: readonly {
  name: string;
  mentions: number;
  sources: readonly string[];
}[] = [
  { name: "Bulk export", mentions: 31, sources: ["Tickets", "Calls"] },
  { name: "Role-based alerts", mentions: 19, sources: ["Slack", "Calls"] },
  { name: "Custom dashboards", mentions: 14, sources: ["CRM", "Tickets"] },
  { name: "Mobile approvals", mentions: 8, sources: ["Slack"] },
];

export const productFootnote = "Counted across the last 30 days";

export const operationsReport = {
  period: "Week in review",
  stats: [
    { label: "Tickets", value: "24" },
    { label: "Accounts flagged", value: "4" },
    { label: "Tasks run", value: "18" },
  ],
  highlights: [
    "Export requests came up most, largely from mid-market accounts.",
    "Three accounts have gone quiet and have follow-ups drafted.",
    "Scheduled checks ran on time all week.",
  ],
  channel: "#sales",
  schedule: "Every Friday, 4:00 PM",
} as const;
