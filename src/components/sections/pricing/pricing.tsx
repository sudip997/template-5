"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from "motion/react";
import { IconCheck, IconChevronDown } from "@tabler/icons-react";
import { Container } from "@/components/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "../hero/motion";
import { ComparisonTable } from "./comparison-table";
import {
  comparisonHideLabel,
  comparisonShowLabel,
  plans,
  pricingFootnote,
  pricingHeading,
  pricingIntro,
  yearlyDiscountLabel,
  type Plan,
} from "./pricing-content";

type Billing = "monthly" | "yearly";

const billingOptions: readonly { id: Billing; label: string }[] = [
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly" },
];

function BillingSwitch({
  billing,
  onChange,
}: {
  billing: Billing;
  onChange: (next: Billing) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Billing period"
      className="relative inline-flex items-center rounded-full border bg-card p-1"
    >
      {billingOptions.map((option) => {
        const selected = option.id === billing;

        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.id)}
            className={cn(
              "relative flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-5",
              selected
                ? "text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {selected && (
              <motion.span
                layoutId="billing-pill"
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-primary"
                transition={{ type: "spring", stiffness: 420, damping: 38 }}
              />
            )}
            <span className="relative">{option.label}</span>
            {option.id === "yearly" && (
              <span
                className={cn(
                  "relative rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors",
                  selected
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-accent text-accent-foreground",
                )}
              >
                {yearlyDiscountLabel}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function Price({ plan, billing }: { plan: Plan; billing: Billing }) {
  const amount = billing === "yearly" ? plan.yearly : plan.monthly;

  if (amount === null) {
    return (
      <p className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
        Custom
      </p>
    );
  }

  return (
    <p className="flex items-baseline gap-1.5">
      <span className="relative inline-flex h-12 items-center overflow-hidden font-heading text-4xl font-bold tracking-tight tabular-nums sm:h-14 sm:text-5xl">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={`${plan.id}-${billing}`}
            initial={{ y: "60%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-60%", opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
          >
            ${amount}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="text-sm text-muted-foreground">per month</span>
    </p>
  );
}

function PlanCard({ plan, billing }: { plan: Plan; billing: Billing }) {
  const billingNote =
    plan.monthly === null
      ? "Tailored to your team"
      : billing === "yearly"
        ? "Billed yearly"
        : "Billed monthly";

  return (
    <article
      aria-labelledby={`plan-${plan.id}-name`}
      className={cn(
        "relative flex min-w-0 flex-col p-6 sm:p-8",
        plan.featured && "bg-accent/40 dark:bg-accent/30",
      )}
    >
      {plan.featured && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-0.5 bg-primary"
        />
      )}

      <div className="flex items-center justify-between gap-3">
        <h3
          id={`plan-${plan.id}-name`}
          className="font-heading text-xl font-bold tracking-tight"
        >
          {plan.name}
        </h3>
        {plan.featured && (
          <span className="rounded-full border border-primary/30 bg-card px-2.5 py-0.5 text-[11px] font-medium text-accent-foreground">
            Most popular
          </span>
        )}
      </div>
      <p className="mt-2 min-h-12 text-sm leading-relaxed text-pretty text-muted-foreground">
        {plan.description}
      </p>

      <div className="mt-6">
        <Price plan={plan} billing={billing} />
        <p className="mt-1 text-xs text-muted-foreground">{billingNote}</p>
      </div>

      <a
        href={plan.href}
        className={cn(
          buttonVariants({
            variant: plan.featured ? "default" : "outline",
            size: "lg",
          }),
          "mt-6 h-11 w-full text-sm rounded-xl",
        )}
      >
        {plan.cta}
      </a>

      <p className="mt-8 text-xs font-medium text-muted-foreground">
        {plan.featuresLead}
      </p>
      <ul className="mt-2 divide-y">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3 py-3 text-sm">
            <IconCheck
              className="size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}

/**
 * Three plans in one joined panel, each with a short feature list, and a
 * "Compare all features" row that opens the full table underneath. Prices roll
 * when the billing period changes; nothing else moves on its own.
 */
export function Pricing() {
  const reduceMotion = useReducedMotion();
  const [billing, setBilling] = useState<Billing>("monthly");
  const [expanded, setExpanded] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="pricing"
        aria-labelledby="pricing-heading"
        className="scroll-mt-20 py-20 sm:py-28"
      >
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="pricing-heading"
              className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl"
            >
              {pricingHeading}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
              {pricingIntro}
            </p>
            <div className="mt-8 flex justify-center">
              <BillingSwitch billing={billing} onChange={setBilling} />
            </div>
          </div>

          <motion.div
            className="mx-auto mt-12 grid max-w-6xl divide-y overflow-hidden rounded-3xl border bg-card lg:grid-cols-3 lg:divide-x lg:divide-y-0"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            {plans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} billing={billing} />
            ))}
          </motion.div>

          <div className="mx-auto mt-8 max-w-6xl">
            <div className="flex justify-center">
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls="pricing-comparison"
                onClick={() => setExpanded((value) => !value)}
                className="flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {expanded ? comparisonHideLabel : comparisonShowLabel}
                <IconChevronDown
                  className={cn(
                    "size-4 transition-transform duration-300",
                    expanded && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>
            </div>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  id="pricing-comparison"
                  key="comparison"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    ease: EASE_OUT,
                  }}
                  className="overflow-hidden"
                >
                  <div className="pt-6">
                    <ComparisonTable />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="mt-6 text-center text-xs text-muted-foreground">
              {pricingFootnote}
            </p>
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}
