/**
 * Pricing copy. Everything here is fictional placeholder content for the
 * template: replace the plans, prices, limits and features with your own.
 * Yearly prices are the per-month price when billed yearly.
 */

export type PlanId = "starter" | "growth" | "scale";

export type Plan = {
  id: PlanId;
  name: string;
  description: string;
  /** Price per month, billed monthly. `null` shows "Custom". */
  monthly: number | null;
  /** Price per month, billed yearly. `null` shows "Custom". */
  yearly: number | null;
  cta: string;
  href: string;
  featured: boolean;
  /** Line above the basic feature list, such as "Everything in Starter". */
  featuresLead: string;
  /** A short list on the card. The full list is in the comparison table. */
  features: readonly string[];
};

export const pricingHeading = "Pricing that grows with your work";
export const pricingIntro =
  "Start free for 14 days. Pick the plan that fits how much you want Nexora to do, and change it any time.";

export const yearlyDiscountLabel = "Save 20%";

export const plans: readonly Plan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For small teams getting started with automation.",
    monthly: 29,
    yearly: 23,
    cta: "Start free trial",
    href: "#sign-up",
    featured: false,
    featuresLead: "Includes",
    features: [
      "500 agent tasks a month",
      "3 connected tools",
      "Ask in plain language",
      "Weekly scheduled reports",
      "Email support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    description: "For teams that automate their weekly work.",
    monthly: 99,
    yearly: 79,
    cta: "Start free trial",
    href: "#sign-up",
    featured: true,
    featuresLead: "Everything in Starter, plus",
    features: [
      "5,000 agent tasks a month",
      "Unlimited connected tools",
      "Agent workflows with approvals",
      "Saved questions and reports",
      "Priority support",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    description: "For larger teams that need control and support.",
    monthly: null,
    yearly: null,
    cta: "Talk to sales",
    href: "#contact",
    featured: false,
    featuresLead: "Everything in Growth, plus",
    features: [
      "Custom task volume",
      "Role-based access",
      "Single sign-on",
      "Audit log",
      "Dedicated success manager",
    ],
  },
];

export const pricingFootnote =
  "Sample pricing for the template. 14-day free trial, no card needed, cancel any time.";

/** `true` is included, `false` is not, and text is shown as written. */
export type ComparisonValue = boolean | string;

export type ComparisonRow = {
  label: string;
  values: Record<PlanId, ComparisonValue>;
};

export type ComparisonGroup = {
  name: string;
  rows: readonly ComparisonRow[];
};

export const comparisonShowLabel = "Compare all features";
export const comparisonHideLabel = "Hide comparison";

export const comparisonGroups: readonly ComparisonGroup[] = [
  {
    name: "Usage",
    rows: [
      {
        label: "Agent tasks a month",
        values: { starter: "500", growth: "5,000", scale: "Custom" },
      },
      {
        label: "Team members",
        values: { starter: "5", growth: "25", scale: "Unlimited" },
      },
      {
        label: "Data history",
        values: { starter: "3 months", growth: "12 months", scale: "Unlimited" },
      },
    ],
  },
  {
    name: "Data sources",
    rows: [
      {
        label: "Connected tools",
        values: { starter: "3", growth: "Unlimited", scale: "Unlimited" },
      },
      {
        label: "CRM, tickets and Slack",
        values: { starter: true, growth: true, scale: true },
      },
      {
        label: "Custom API sources",
        values: { starter: false, growth: true, scale: true },
      },
      {
        label: "Data warehouse sync",
        values: { starter: false, growth: false, scale: true },
      },
    ],
  },
  {
    name: "Ask and insights",
    rows: [
      {
        label: "Plain-language questions",
        values: { starter: true, growth: true, scale: true },
      },
      {
        label: "Answers with sources",
        values: { starter: true, growth: true, scale: true },
      },
      {
        label: "Saved questions and reports",
        values: { starter: false, growth: true, scale: true },
      },
    ],
  },
  {
    name: "Agents and workflows",
    rows: [
      {
        label: "Scheduled reports",
        values: { starter: true, growth: true, scale: true },
      },
      {
        label: "Agent workflows",
        values: { starter: false, growth: true, scale: true },
      },
      {
        label: "Approval steps",
        values: { starter: false, growth: true, scale: true },
      },
      {
        label: "Parallel agent runs",
        values: { starter: "1", growth: "5", scale: "Custom" },
      },
    ],
  },
  {
    name: "Security and access",
    rows: [
      {
        label: "Role-based access",
        values: { starter: false, growth: false, scale: true },
      },
      {
        label: "Single sign-on",
        values: { starter: false, growth: false, scale: true },
      },
      {
        label: "Audit log",
        values: { starter: false, growth: false, scale: true },
      },
      {
        label: "Data residency options",
        values: { starter: false, growth: false, scale: true },
      },
    ],
  },
  {
    name: "Support",
    rows: [
      {
        label: "Help centre and email",
        values: { starter: true, growth: true, scale: true },
      },
      {
        label: "Priority support",
        values: { starter: false, growth: true, scale: true },
      },
      {
        label: "Dedicated success manager",
        values: { starter: false, growth: false, scale: true },
      },
      {
        label: "Uptime commitment",
        values: { starter: false, growth: false, scale: "99.9%" },
      },
    ],
  },
];
